# Rencana Hardening dan Monitoring VPS-balangan

**Status:** DRAFT untuk direview. Tidak ada perubahan pada server sampai disetujui.
**Tanggal:** 30 November 2026
**Cakupan:** VPS-balangan (Ubuntu 24.04.5 LTS, 16 GB RAM, disk 33 GB bebas), host untuk sipandabmd.balangankab.go.id dan sicaper.balangankab.go.id
**Rujukan:** laporan-insiden-keamanan-sipandabmd-20261130.md

---

## 1. Ringkasan

Recon baca-saja pada 30 November 2026 menemukan 4 celah prioritas yang belum tertutup oleh pemulihan kemarin:

| No | Temuan | Bukti dari recon | Risiko |
|---|---|---|---|
| 1 | Login root SSH dengan kata sandi aktif | `PermitRootLogin yes`, `PasswordAuthentication yes` | Sumber 34.672 percobaan brute force |
| 2 | Firewall host mati | UFW `inactive` | Semua port host terbuka |
| 3 | Port container PHP terbit di semua antarmuka | `0.0.0.0:8080->80/tcp`, `0.0.0.0:8081->80/tcp` | Aplikasi bisa diakses langsung dari internet, mem-bypass reverse proxy Apache di 80/443. Podman menerbitkan port lewat iptables sehingga UFW saja tidak menutupnya; solusi andal: ikat ke 127.0.0.1 |
| 4 | Tidak ada fail2ban dan auditd | Recon: `none` | Tidak ada deteksi brute force maupun jejak penulisan file |

Kondisi yang sudah baik: unattended-upgrades aktif, rsyslog aktif, log akses Apache host ada dengan rotasi logrotate, sysstat terpasang, sumber daya longgar.

**Yang TIDAK diubah rencana ini:** kode aplikasi PHP, `security-fix.ini`, basis data dan konfigurasinya, sertifikat TLS/certbot, isi unit quadlet selain baris `PublishPort`.

---

## 2. Prasyarat, data yang saya butuhkan dari Anda

1. **Konfirmasi kunci SSH sah.** Sebelum menutup login kata sandi, saya tampilkan sidik jari (fingerprint) semua kunci di `/root/.ssh/authorized_keys` dan Anda cocokkan. Kunci yang tidak dikenal dihapus. Langkah ini wajib agar tidak ada admin yang terkunci.
2. **Bot Telegram untuk notifikasi.** Buat bot lewat @BotFather (2 menit), kirim token dan chat_id tujuan. Saya siapkan file kredensial dengan izin `600` hanya milik root, token tidak pernah masuk log.
3. (Opsional) **IP kantor** bila ingin port 22 dibatasi hanya dari kantor di UFW.
4. **Jadwal eksekusi.** Usulan: luar jam kerja. Gangguan layanan hanya pada langkah 3.2, sekitar 10 detik per aplikasi.

---

## 3. Tahap P0, hari eksekusi (total downtime di bawah 1 menit)

### 3.1 Titik pemulihan sebelum mulai

```
ts=$(date +%Y%m%d-%H%M)
mkdir -p /root/bak-hardening-$ts
cp -a /etc/ssh/sshd_config /etc/containers/systemd /etc/systemd/journald.conf \
      /etc/logrotate.d/apache2 /root/bak-hardening-$ts/
echo $ts > /root/bak-hardening-latest.txt
```

### 3.2 Ikat port container PHP ke localhost

Cek dulu bentuk barisnya:

```
grep -Hn PublishPort /etc/containers/systemd/*.container
```

Ubah lalu terapkan:

```
sed -i -E 's/^PublishPort=(0\.0\.0\.0:)?8080:80$/PublishPort=127.0.0.1:8080:80/' \
    /etc/containers/systemd/sipandabmd-app.container
sed -i -E 's/^PublishPort=(0\.0\.0\.0:)?8081:80$/PublishPort=127.0.0.1:8081:80/' \
    /etc/containers/systemd/sicaper-app.container
systemctl daemon-reload
systemctl restart sipandabmd-app.service sicaper-app.service
```

Verifikasi: `ss -tlnp | grep -E ':(8080|8081)'` harus menampilkan `127.0.0.1:8080` dan `127.0.0.1:8081`; kedua domain HTTPS tetap 200.
Rollback: kembalikan file dari backup, `daemon-reload`, restart. Downtime: sekitar 10 detik per unit.

### 3.3 SSH kunci kriptografi saja

Cek tidak ada override tersembunyi:

```
grep -RniE 'PasswordAuthentication|PermitRootLogin' /etc/ssh/sshd_config /etc/ssh/sshd_config.d/ 2>/dev/null
```

Setelah sidik jari kunci dikonfirmasi Anda:

```
sed -i -E 's/^#?[[:space:]]*PasswordAuthentication[[:space:]].*/PasswordAuthentication no/' /etc/ssh/sshd_config
sed -i -E 's/^#?[[:space:]]*PermitRootLogin[[:space:]].*/PermitRootLogin prohibit-password/' /etc/ssh/sshd_config
sshd -t && systemctl reload ssh
```

Aturan pengaman: sesi SSH yang sedang terbuka tidak saya tutup. Saya uji login dari sesi baru dengan kunci SEBELUM sesi lama ditutup. Bila kunci gagal, rollback file dan reload.
Hasil yang diharapkan: `sshd -T` menampilkan `passwordauthentication no`, `permitrootlogin prohibit-password`.

### 3.4 fail2ban

```
apt-get install -y fail2ban
cat > /etc/fail2ban/jail.local <<'EOF'
[sshd]
enabled  = true
maxretry = 5
findtime = 10m
bantime  = 1h
bantime.increment = true
bantime.maxtime   = 1w
EOF
systemctl enable --now fail2ban
```

Verifikasi: `fail2ban-client status sshd` menampilkan jumlah IP terblokir setelah beberapa jam.
Rollback: `systemctl stop fail2ban && systemctl disable fail2ban`.

### 3.5 UFW

```
ufw default deny incoming
ufw default allow outgoing
ufw allow 22/tcp
ufw allow 80/tcp
ufw allow 443/tcp
ufw --force enable
ufw status verbose
```

Catatan: aturan 22 dipasang sebelum `enable` agar sesi SSH tidak terputus. Bila langkah 3.2 sudah jalan, port 8080/8081 sudah tidak terlihat dari luar sehingga tidak perlu aturan tambahan. (Opsional bila Anda beri IP kantor: ganti `ufw allow 22/tcp` dengan `ufw allow dari-ip-kantor to any port 22`.)
Rollback: `ufw disable`.

### 3.6 Patch paket dan batas ukuran journald

```
apt-get update && DEBIAN_FRONTEND=noninteractive apt-get upgrade -y
mkdir -p /etc/systemd/journald.conf.d
printf '[Journal]\nSystemMaxUse=2G\n' > /etc/systemd/journald.conf.d/size.conf
systemctl restart systemd-journald
```

Alasan: journald kini memakai 3,9 GB tanpa batas eksplisit. Batas 2G cukup untuk audit 90 hari pada volume log server ini.

### 3.7 Verifikasi akhir P0 (semua harus lolos sebelum lanjut ke P1)

```
ss -tlnp | grep -E ':(22|80|443|8080|8081)\b'   # 8080/8081 harus 127.0.0.1
curl -fsS -o /dev/null -w '%{http_code}\n' https://sipandabmd.balangankab.go.id/
curl -fsS -o /dev/null -w '%{http_code}\n' https://sicaper.balangankab.go.id/
sshd -T | grep -Ei 'passwordauthentication|permitrootlogin'
fail2ban-client status sshd
ufw status verbose
```

---

## 4. Tahap P1, monitoring Lapis 1 (tanpa downtime, sekitar 1 sampai 1,5 jam)

### 4.0 Identifikasi kedua docroot

Quadlet memuat host folder berbeda untuk tiap aplikasi. Cek dulu supaya FIM mencakup keduanya:

```
grep -Hn 'Volume=' /etc/containers/systemd/*.container
```

Hasilnya diisi ke variabel `WEBROOTS` pada skrip 4.2.

### 4.1 auditd: jejak audit penulisan path sensitif

```
apt-get install -y auditd
cat > /etc/audit/rules.d/hardening.rules <<'EOF'
-w /var/www/html -p wa -k webroot-root
-w /root/.ssh/ -p wa -k ssh-keys
-w /etc/ssh/ -p wa -k ssh-config
-w /etc/containers/systemd/ -p wa -k quadlet
-w /etc/cron.d/ -p wa -k cron-cfg
-w /var/spool/cron/ -p wa -k cron-spool
-w /usr/local/bin/ -p wa -k local-bin
EOF
augenrules --load
auditctl -l
```

Catatan penting yang jujur: aturan `-w` auditd TIDAK rekursif, jadi `/var/www/html` hanya menangkap file baru atau hapus di tingkat atas (persis pola penyerang kemarin: `portal.php`, `source.php`, `robots.txt` ditempel di root webroot). Untuk seluruh kedalaman pohon file, itu tugas FIM harian di 4.2.

Cara baca jejak: `ausearch -k webroot-root -i | tail -50`. Lomba-lomba tulis sah (Anda mengedit file webroot langsung) akan tercatat juga; itu memang fungsi audit trail, bukan alarm palsu.

Rollback: hapus `/etc/audit/rules.d/hardening.rules`, `augenrules --load`.

### 4.2 FIM harian webroot (skrip lengkap)

Simpan sebagai `/usr/local/bin/fim-webroot.sh`. Prinsip: bandingkan hash seluruh berkas kedua webroot dengan baseline. Baseline hanya berubah lewat `--update` manual setelah manusia menyetujui perubahan, sehingga penyerang tidak bisa menyetujui perubahannya sendiri. Baseline dibuat SETELAH webroot dipastikan bersih (verifikasi signature 30 November 2026: bersih).

```bash
#!/usr/bin/env bash
# Pemakaian:
#   fim-webroot.sh --init     baseline pertama (hanya saat webroot bersih)
#   fim-webroot.sh            bandingkan, exit 0 bersih / 1 anomali
#   fim-webroot.sh --update   setujui kondisi kini sebagai baseline baru
set -u
WEBROOTS="/var/www/html /var/www/html-sicaper"   # SESUAIKAN dengan hasil 4.0
BASEDIR="/var/lib/fim-webroot"
ALLOWED_WWWDATA_RE='(phpqrcode/cache|tmp|uploads)/'
SIG_RE='paste\.ee|gzinflate[[:space:]]*\(|str_rot13[[:space:]]*\(|eval[[:space:]]*\([[:space:]]*base64_decode|alfacgiapi|solevisible'
WATCH_RE='^\./(robots\.txt|sitemap\.xml|index\.php)$'
install -d -m 700 "$BASEDIR"
ALERT=0; i=0
for ROOT in $WEBROOTS; do
  i=$((i+1)); CUR="$BASEDIR/current.$i"; BASE="$BASEDIR/baseline.$i"
  cd "$ROOT" || { echo "FATAL: $ROOT tidak ada"; exit 2; }
  find . -type f -print0 | LC_ALL=C sort -z | xargs -0 sha256sum > "$CUR"
  if [ "${1:-}" = "--init" ]; then cp "$CUR" "$BASE"; echo "Baseline $ROOT: $(wc -l < "$BASE") berkas"; continue; fi
  [ -f "$BASE" ] || { echo "Baseline $ROOT belum ada, jalankan --init"; exit 2; }
  ADDED=$(comm -13 <(awk '{print $2}' "$BASE"|sort) <(awk '{print $2}' "$CUR"|sort))
  REMOVED=$(comm -23 <(awk '{print $2}' "$BASE"|sort) <(awk '{print $2}' "$CUR"|sort))
  CHANGED=$(join -1 1 -2 1 <(awk '{print $2,$1}' "$BASE"|sort) <(awk '{print $2,$1}' "$CUR"|sort) | awk '$2!=$3{print $1}')
  [ -n "$ADDED$REMOVED$CHANGED" ] && { ALERT=1; echo "### $ROOT"; [ -n "$ADDED" ] && echo "BARU: $ADDED"; [ -n "$REMOVED" ] && echo "HILANG: $REMOVED"; [ -n "$CHANGED" ] && echo "BERUBAH: $CHANGED"; }
  for f in $ADDED $CHANGED; do grep -rlE "$SIG_RE" -- "$f" 2>/dev/null && { ALERT=2; echo "SIGNATURE MENCURIGAKAN: $f"; }; done
  echo "$ADDED$CHANGED" | grep -E "$WATCH_RE" && { ALERT=2; echo "FILE KRITIS BERUBAH (robots/sitemap/index)"; }
  find . -type f -user www-data 2>/dev/null | grep -Ev "$ALLOWED_WWWDATA_RE" && { ALERT=2; echo "FILE MILIK www-data DI LUAR FOLDER SAH (daftar di atas)"; }
done
if [ "${1:-}" = "--update" ]; then i=0; for ROOT in $WEBROOTS; do i=$((i+1)); cp "$BASEDIR/current.$i" "$BASEDIR/baseline.$i"; done; echo "Baseline diperbarui."; exit 0; fi
exit $ALERT
```

```
chmod 700 /usr/local/bin/fim-webroot.sh
```

Logika alert yang dipetakan langsung dari insiden kemarin: file PHP baru di webroot, `robots.txt`/`sitemap.xml`/`index.php` berubah, file milik `www-data` muncul di luar folder unggahan sah, dan signature penyerang (`paste.ee`, `gzinflate(`, `str_rot13(`, `alfacgiapi`, `solevisible`).

### 4.3 Notifikasi Telegram (pengganti email, server belum punya mail relay)

Kredensial terpisah, izin ketat, tidak pernah masuk log:

```
install -d -m 700 /usr/local/etc
cat > /usr/local/etc/tg.env <<'EOF'
TG_TOKEN=isi-token-dari-BotFather
TG_CHAT=isi-chat-id-tujuan
EOF
chmod 600 /usr/local/etc/tg.env
```

Helper kirim pesan, `/usr/local/bin/tg-notify.sh`:

```bash
#!/usr/bin/env bash
set -u
. /usr/local/etc/tg.env
[ $# -eq 1 ] || exit 2
curl -s -m 15 -o /dev/null -X POST \
  "https://api.telegram.org/bot${TG_TOKEN}/sendMessage" \
  --data-urlencode "chat_id=${TG_CHAT}" \
  --data-urlencode "text=$1" \
  || echo "$(date -Is) kirim gagal: $1" >> /var/log/tg-notify.err
```

```
chmod 700 /usr/local/bin/tg-notify.sh
```

### 4.4 Healthcheck tiap 10 menit (alert hanya saat status berubah, anti spam)

`/usr/local/bin/healthcheck.sh`:

```bash
#!/usr/bin/env bash
set -u
. /usr/local/etc/tg.env
STATE=/var/lib/fim-webroot/health.state
msg=""
systemctl is-active --quiet sipandabmd-app || msg="$msg unit sipandabmd-app MATI;"
systemctl is-active --quiet sicaper-app    || msg="$msg unit sicaper-app MATI;"
curl -fsS -m 10 -o /dev/null http://127.0.0.1:8080/ || msg="$msg sipandabmd 8080 tidak merespons;"
curl -fsS -m 10 -o /dev/null http://127.0.0.1:8081/ || msg="$msg sicaper 8081 tidak merespons;"
used=$(df --output=pcent / | tail -1 | tr -dc '0-9'); [ "$used" -gt 85 ] && msg="$msg disk ${used}%;"
prev=$(cat "$STATE" 2>/dev/null || true)
if [ -n "$msg" ]; then
  [ "$prev" = "$msg" ] || /usr/local/bin/tg-notify.sh "PERINGATAN VPS-balangan:$msg"
  printf '%s' "$msg" > "$STATE"
else
  echo ok > "$STATE"
fi
```

```
chmod 700 /usr/local/bin/healthcheck.sh
```

### 4.5 Laporan harian 06:10 lewat Telegram

`/usr/local/bin/laporan-harian.sh`:

```bash
#!/usr/bin/env bash
set -u
. /usr/local/etc/tg.env
R="== Laporan harian VPS-balangan $(date '+%F') =="
ok=$(journalctl -u ssh --since -24h | grep -c 'Accepted')
gagal=$(journalctl -u ssh --since -24h | grep -cE 'Failed|Invalid')
R="$R
SSH 24 jam: sukses $ok, gagal $gagal"
ban=$(fail2ban-client status sshd 2>/dev/null | grep -A1 'Currently banned' | tail -1)
R="$R
fail2ban banned: ${ban:-0}"
/usr/local/bin/fim-webroot.sh > /var/log/fim-webroot.log 2>&1 && \
  R="$R
FIM: bersih" || { R="$R
FIM: ANOMALI, rincian /var/log/fim-webroot.log"; /usr/local/bin/tg-notify.sh "FIM ANOMALI di VPS-balangan, segera periksa"; }
ev=$(ausearch -k webroot-root -ts today 2>/dev/null | grep -c 'type=')
R="$R
auditd webroot hari ini: $ev event
$(podman ps --format '{{.Names}}: {{.Status}}')
disk: $(df -h / | awk 'NR==2{print $5}') terpakai
paket menunggu update: $(apt list --upgradable 2>/dev/null | grep -c upgradable)"
for d in sipandabmd.balangankab.go.id sicaper.balangankab.go.id; do
  e=$(echo | openssl s_client -connect "$d:443" -servername "$d" 2>/dev/null | openssl x509 -noout -enddate | cut -d= -f2)
  R="$R
TLS $d: ${e:-cek manual}"
done
/usr/local/bin/tg-notify.sh "$R"
```

```
chmod 700 /usr/local/bin/laporan-harian.sh
```

### 4.6 Pasang jadwal (cron) dan retensi log 90 hari

```
cat > /etc/cron.d/hardening-monitoring <<'EOF'
10 6 * * * root /usr/local/bin/laporan-harian.sh
*/10 * * * * root /usr/local/bin/healthcheck.sh
EOF
chmod 644 /etc/cron.d/hardening-monitoring

grep -nE '^weekly|^rotate' /etc/logrotate.d/apache2   # lihat nilai sekarang
sed -i -E 's/^weekly$/daily/; s/^rotate[[:space:]]+14$/rotate 90/' /etc/logrotate.d/apache2
```

Estimasi ruang: log akses kedua domain kecil (situs lalu lintas menengah-kecil), 90 hari tetap jauh di bawah sisa disk 33 GB.

---

## 5. Lapis 2, uptime dari luar (opsional, tanpa perubahan server)

Daftar layanan pemantau uptime gratis (mis. UptimeRobot), tambahkan 2 monitor:

- `https://sipandabmd.balangankab.go.id`, interval 5 menit
- `https://sicaper.balangankab.go.id`, interval 5 menit

Notifikasi ke email pihak yang Anda tunjuk. Ini independen dari server: bila server diretas atau dimatikan, pihak ketiga yang memberi tahu.

## 6. Lapis 3, Wazuh SIEM-lite (opsional, butuh 1 VPS/VM kedua)

Bila nanti ada VPS kecil tambahan (2 vCPU, 4 GB RAM cukup):

- Manager Wazuh di VPS kedua, agen Wazuh di VPS-balangan.
- Fitur yang relevan untuk kasus ini: FIM realtime (pengganti/melengkapi skrip harian), deteksi log berbasis aturan (login SSH aneh, eksekusi shell mencurigakan), dashboard, retensi alert.
- Disarankan terpisah karena alat di server yang sama bisa dimatikan penyerang yang menguasai server tersebut.

Keputusan ini bisa menyusul; Lapis 1 + 2 sudah menutup kebutuhan mendeteksi ulang pola penyerang kemarin.

---

## 7. Jadwal dan durasi eksekusi

| Tahap | Isi | Durasi kerja | Downtime |
|---|---|---|---|
| P0 | 3.1 sampai 3.7 | 45 sampai 60 menit | hanya 3.2, sekitar 10 detik per aplikasi |
| P1 | 4.0 sampai 4.6 | 1 sampai 1,5 jam | tidak ada |
| Lapis 2 | pendaftaran layanan uptime | 15 menit, oleh Anda | tidak ada |
| Lapis 3 | Wazuh | menyusul bila ada VPS kedua | tidak ada |

## 8. Risiko dan rollback tiap langkah

| Langkah | Risiko utama | Cara mundur |
|---|---|---|
| 3.2 ikat port localhost | Salah sed, unit gagal start | Kembalikan file dari `/root/bak-hardening-*`, `daemon-reload`, restart (10 detik) |
| 3.3 tutup login sandi | Kunci admin belum lengkap, terkunci | Uji sesi BARU dengan kunci sebelum menutup sesi lama; bila gagal: kembalikan sshd_config dari backup, reload |
| 3.5 UFW | Port penting tertutup | `ufw disable` instan |
| 3.4 fail2ban | Salah blokir (jarang, jail sshd saja) | `systemctl stop fail2ban` |
| 3.6 apt upgrade | Paket butuh restart layanan | Diluar jam kerja; layanan diperiksa ulang setelahnya |
| 4.x monitoring | Skrip salah mengirim alert | Cron dihapus dengan satu baris, tidak menyentuh layanan aplikasi |

**Kriteria gugur (abort) saat eksekusi:** HTTPS salah satu domain tidak 200 setelah langkah apa pun, login kunci SSH gagal dari sesi baru, atau container tidak naik dalam 2 menit. Saat gugur: rollback langkah terakhir, laporkan, jangan lanjut.

## 9. Keputusan yang saya butuhkan sebelum eksekusi

1. Cocokkan daftar sidik jari kunci SSH (saya tampilkan saat eksekusi dimulai, sebelum 3.3).
2. Token bot Telegram + chat_id tujuan (siapa yang menerima alert: pribadi, grup IT, atau keduanya).
3. (Opsional) IP kantor untuk pembatasan port 22.
4. Persetujuan jadwal (usulan: malam hari untuk P0).
5. Retensi log 90 hari: setuju atau mau berbeda (biaya ruang kecil).

## 10. Protokol pelaporan saat eksekusi

- Setiap langkah dijalankan berurutan, diverifikasi dengan perintah verifikasi di dokumen ini, baru lanjut.
- Output verifikasi tiap langkah direkam dan dilaporkan (perintah, hasil, waktu).
- Setelah P0 selesai: uji dari sisi internet (port 8080/8081 dari luar harus tertutup, login sandi SSH harus ditolak).
- Setelah P1 selesai: healthcheck dipicu manual, laporan harian dipicu manual, keduanya harus sampai ke Telegram sebelum cron dinyatakan aktif.
- Laporan akhir mengikuti format laporan insiden: perintah yang dijalankan, hasil, daftar file berubah di server.

---

*Dokumen ini adalah rencana, bukan hasil eksekusi. Server belum diubah sampai dokumen ini disetujui. Penyusun berhak menyesuaikan detail kecil (mis. bentuk persis baris PublishPort atau angka rotate logrotate) berdasarkan kondisi nyata saat eksekusi, dengan tetap mengikuti tujuan tiap langkah.*




