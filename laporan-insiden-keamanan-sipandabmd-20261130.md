# Laporan Insiden Keamanan Situs SIPANDA BMD

**Kepada:** Kepala Bagian Data
**Dari:** [Nama Petugas IT / Pengelola Sistem], NIP [___________]
**Tanggal:** 30 November 2026
**Perihal:** Temuan peretasan pada situs sipandabmd.balangankab.go.id dan pemulihannya
**Sifat:** Penting, untuk diketahui dan diputuskan tindak lanjutnya

---

## 1. Ringkasan untuk Pimpinan

Situs SIPANDA BMD (sipandabmd.balangankab.go.id) telah **disusupi pihak yang tidak berwenang** dan terbukti sudah berlangsung **sejak sekitar Juni 2024** (dua setengah tahun lebih), jauh sebelum kita menyadarinya.

Penyerang tidak mengubah tampilan situs yang dilihat pegawai dan masyarakat. Sebaliknya, mereka menyembunyikan aktivitasnya dengan cermat:

1. Mereka memasang **"pintu belakang"**, yaitu program tersembunyi yang memberi mereka kendali jarak jauh atas situs dan berkas di server, setara dengan memiliki kunci cadangan seluruh ruangan.
2. Mereka menjalankan **kampanye promosi judi online (slot)** dengan cara khusus: **hanya mesin pencari (terutama Google) yang melihat konten judi tersebut**. Pengunjung biasa tetap melihat situs yang normal, sehingga kecurigaan tidak muncul.
3. Mereka mengklaim kepemilikan situs kita di **Google Search Console** (layanan pengelolaan citra situs di hasil pencarian Google) dengan menaruh berkas verifikasi palsu.
4. Mereka membuka dan kemungkinan besar **membaca berkas koneksi basis data**, sehingga **kata sandi basis data dan aplikasi perlu dianggap telah bocor**.

Pada tanggal 30 November 2026, dalam rangka pembenahan sistem penyajian situs, seluruh jejak ini ditemukan, dipetakan, dan **dibersihkan tuntas**. Situs kini berjalan pada sistem baru yang bersih dan telah diuji ulang. **Tidak ada berkas yang dibuang**: semua bukti disimpan utuh di tempat karantina untuk keperluan audit dan, bila diperlukan, proses hukum.

**Yang segera dibutuhkan dari pimpinan:** persetujuan rotasi kata sandi (basis data dan admin aplikasi), pelibatan pemilik domain untuk reklamasi di Google, serta dukungan penataan ulang aplikasi dalam jangka menengah agar kejadian serupa tidak terulang.

---

## 2. Apa yang Sebenarnya Terjadi (Kronologi Sederhana)

| Periode | Peristiwa |
|---|---|
| Juni 2024 | Penyerang menanam pintu belakang pertama, disembunyikan di folder cache pembuat kode QR aplikasi, lokasi yang jarang diperiksa orang. |
| Juni 2024 s.d. April 2026 | Kompromi berjalan senyap. Beberapa alat diperbarui berkala. |
| Mei 2026 | Aktivitas meningkat: pintu belakang versi baru dipasang, termasuk program kendali jarak jauh kelas berat (Alfa Shell) dan alat penulisan konten judi. |
| 8 Juni 2026 | Penyerang menyiapkan "etalase" untuk mesin pencari: berkas peta situs (sitemap) dan aturan robot buatan mereka. |
| 25 Juni 2026 | Saat aplikasi dipindahkan ke sistem penyajian baru (container), **salinan aplikasi yang sudah tercemar ikut terbawa dan justru dijadikan sumber utama situs**. Inilah asal mula folder tersembunyi bernama `html2` yang selama ini kita curigai. |
| 6 Agustus 2026 | Penyerang memasang trik penyamaran (cloaking) dan berkas verifikasi Google, menandai puncak kampanye judi mereka. |
| 30 November 2026 | Seluruh sistem diperiksa ulang dalam rangka pembenahan. Jejak penyerang ditemukan, dipetakan, dikarantina, dan situs dipulihkan sepenuhnya. |

**Mengapa tidak terasa selama ini?** Karena penyerang sengaja merancang agar pengunjung manusia melihat situs yang normal. Hanya robot mesin pencari yang diarahkan ke konten judi. Ini teknik penyamaran yang sengaja dirancang untuk lolos dari pengawasan sehari-hari.

---

## 3. Bagaimana Penyerang Masuk

Aplikasi SIPANDA BMD dibangun sekitar tahun 2014 dengan teknologi yang kini sudah sangat tua dan banyak diketahui kelemahannya. Dari pemeriksaan kode, terdapat beberapa "pintu" yang dimanfaatkan penyerang, antara lain:

- Celah pada mekanisme sesi login (teknik yang tepat ini sudah kita tutup pada pengerasan keamanan terakhir);
- Kode yang memperbolehkan data dari internet menimpa variabel penting program;
- Folder unggahan yang tidak memeriksa jenis berkas, sehingga berkas program berbahaya bisa disamarkan sebagai gambar;
- Indikasi kata sandi admin yang lemah (temuan jejak percobaan kata sandi sederhana di kode).

**Batasan penyelidikan yang perlu diketahui:** catatan lalu lintas web (log akses) pada server ternyata kosong dan log pada sistem lama ikut hilang bersih, sehingga **saat dan cara masuk yang pertama tidak dapat direkonstruksi secara pasti**. Yang bisa dipastikan adalah rentetan aktivitas sejak Juni 2024 sebagaimana tabel di atas.

---

## 4. Dampak yang Sudah dan Mungkin Terjadi

### Dampak yang sudah terjadi (terbukti)

1. **Citra institusi di Google tercemar:** situs kita menampilkan promosi judi online kepada mesin pencari selama berbulan-bulan. Berisiko situs diberi label berbahaya atau diblokir oleh penyedia jaringan dan kantor.
2. **Kepemilikan situs di Google Search Console kemungkinan berpindah ke penyerang:** mereka menaruh berkas verifikasi resmi Google di server kita. Artinya pihak asing bisa mengatur sebagian citra situs kita di hasil pencarian.
3. **Kata sandi kemungkinan besar bocor:** penyerang memiliki kendali penuh untuk membaca berkas, termasuk berkas koneksi basis data yang disentuh mereka pada Juni 2026, serta daftar pengguna admin aplikasi.
4. **Pintu belakang berlapis dipasang:** minimal 12 program berbahaya ditemukan, termasuk dua yang sangat besar dan canggih, satu program biner (bukan teks) yang dapat dijalankan langsung di server, serta mekanisme yang otomatis memasang kembali pintu belakang bila salah satu dibersihkan.

### Dampak yang perlu diantisipasi (belum terbukti, perlu pemeriksaan lanjutan)

1. **Data aset di basis data** belum diaudit isi per izinnya. Tidak ada bukti manipulasi data aset, namun karena penyerang bisa membaca (dan berpotensi menulis) basis data, **audit isi data disarankan** sebelum dinyatakan bersih.
2. Data pribadi pegawai atau pengguna aplikasi yang tersimpan berpotensi telah dibaca.

### Hal yang tidak ditemukan (berita baik)

Pemeriksaan menyeluruh pada server **tidak menemukan** tanda-tanda penyerang menguasai server secara penuh di level sistem operasi:

- Tidak ada tugas terjadwal (cron) buatan penyerang;
- Tidak ada kunci akses SSH asing;
- Tidak ada layanan tersembunyi yang tersisa;
- Aplikasi pendamping SICAPER diperiksa juga dan **bersih** dari jejak yang sama.

---

## 5. Langkah yang Sudah Dilakukan (30 November 2026)

| No | Langkah | Hasil |
|---|---|---|
| 1 | Sistem penyajian situs diganti total dengan sistem baru yang bersih, memakai salinan berkas asli yang sehat dari server | Situs kembali normal |
| 2 | Seluruh sistem penyajian lama yang tercemar dimatikan dan dihapus dari server | Tidak bisa dihidupkan kembali |
| 3 | 12 berkas berbahaya dipindahkan ke **karantina** di server: `/root/karantina-malware-20261130` | Bukti utuh, tidak ada yang dihapus |
| 4 | Salinan kode lama yang tercemar disimpan sebagai bukti di: `/home/panda/backup_sipandabmd_html2_20261130` | Untuk audit dan proses hukum bila diperlukan |
| 5 | Celah utama yang dipakai penyerang (mekanisme sesi) **ditutup** lewat pengaturan keamanan PHP | Vektor utama sudah buntu |
| 6 | Citra (image) sistem penyajian dibangun ulang dari nol setelah pembersihan | Sistem baru bebas berkas jahat |
| 7 | Uji menyeluruh pasca pemulihan: halaman utama, alamat file jahat, kedua domain lewat HTTPS | Semua sesuai harapan: halaman normal terbuka, semua alamat file jahat kini **tidak bisa diakses** |
| 8 | Pemeriksaan residu di server: tugas terjadwal, kunci akses, layanan tersembunyi | Bersih |

**Gangguan layanan selama perbaikan:** sangat singkat, sekitar 2 menit saat pergantian sistem utama dan sekitar 5 detik saat pembersihan akhir. Setelah itu situs berjalan normal.

**Cara kerja baru yang perlu diketahui:** dengan sistem baru, setiap perbaikan berkas di folder aplikasi langsung tampil di situs tanpa perlu memulai ulang layanan. Ini membuat pemeliharaan harian lebih sederhana dan lebih mudah diaudit.

---

## 6. Yang Masih Perlu Diputuskan dan Dikerjakan

### Segera (minggu ini), butuh persetujuan dan koordinasi

| No | Tindakan | Alasan | Yang diperlukan |
|---|---|---|---|
| 1 | **Rotasi kata sandi basis data** dan semua akun admin aplikasi SIPANDA BMD dan SICAPER | Kata sandi lama harus dianggap bocor | Akses admin basis data dan daftar pengguna aplikasi |
| 2 | **Audit daftar pengguna admin aplikasi**: hapus akun tak dikenal, terapkan kata sandi kuat | Penyerang bisa melihat dan menambah akun | Rekap pengguna dari Bagian Data |
| 3 | **Reklamasi situs di Google Search Console** melalui verifikasi DNS oleh pemilik domain, lalu ajukan penghapusan URL judi yang sempat terindeks | Membersihkan citra situs di hasil pencarian | Akses pengelolaan DNS domain balangankab.go.id |

### Dekat (bulan ini)

| No | Tindakan | Alasan |
|---|---|---|
| 4 | Menonaktifkan login SSH dengan kata sandi (hanya kunci kriptografi), pertimbangkan pemblokiran otomatis percobaan login gagal | Tercatat 34.672 percobaan pembobolan login SSH dari internet |
| 5 | Pemantauan ketat 1 sampai 2 minggu ke depan atas munculnya berkas asing baru | Memastikan penyerang tidak kembali |

### Jangka menengah (butuh dukungan anggaran dan waktu)

| No | Tindakan | Alasan |
|---|---|---|
| 6 | **Penataan ulang aplikasi**: pembaruan versi PHP ke versi yang masih didukung, perbaikan pola kode yang rawan, penerapan aturan unggahan yang ketat | Akar masalah kejadian ini adalah usia aplikasi (kode 2014, PHP 5.6). Pembersihan berkas tanpa perbaikan akar berisiko kejadian berulang |
| 7 | Mengaktifkan log akses web yang kini mati, dan menetapkan penyimpanan log minimal 90 hari | Pada kejadian ini penyelidikan terhambat karena log kosong |

---

## 7. Catatan untuk Tindak Lanjut Bagian Data

1. Karena kejadian berlangsung lama dan penyerang berpotensi membaca data, **survei singkat kepada pengguna aplikasi** untuk memastikan tidak ada anomali data aset yang pernah dilaporkan sejak 2024 akan membantu audit.
2. Bila diperlukan pelaporan ke instansi di atas kita (misalnya pelaporan insiden siber sesuai ketentuan yang berlaku), lampiran teknis dan bukti di karantina sudah siap diambil.
3. Kami sarankan berkas karantina **tidak dihapus** sampai audit data selesai dan pimpinan memutuskan penyimpanannya.

---

## Lampiran: Ringkasan Teknis (untuk staf IT)

**Cakupan:** sipandabmd.balangankab.go.id (terdampak), sicaper.balangankab.go.id (diperiksa, bersih).

**Kronologi teknis:** penanaman webshell pertama di `admin/simandor/phpqrcode/cache/mask_7/` (Juni 2024: `ltw6` arsip ZIP berisi shell, `mpq1-1/3.php` shell berpunggung pustaka sah, `16e2277f8b31_A/_B` binary ELF, `lifter_1.php` penulis payload ke file sesi). Eskalasi Mei 2026: `kritiksaran_user.php` (Alfa Shell di root webroot host), `source.php` (dropper `eval(file_get_contents(paste.ee))`), `portal.php` (2,5 MB), `wp-alfa.php` (1,28 MB), backdoor CGI di `alfacgiapi/` dan `js/ALFA_DATA/alfacgiapi/`, `mancing.php`, `su.php`, `xyzholdontillmay.php`, berkas JPG polyglot berawalan `xyz` di folder `simandor/images`. Infra SEO spam: `robots.txt`, `sitemap.xml`, `googlee199b84901910010.html`, cloaking di `index.php` (konten slot khusus untuk user-agent bot, konten diambil langsung dari server penyerang, sehingga pencarian kata spam pada berkas tidak menunjukkan hasil).

**Vektor masuk (kesimpulan):** pencemaran file sesi PHP (teknik `session.upload_progress` disertai LFI) pada PHP 5.6, diperkuat celah kode aplikasi (`extract($_GET)`, unggahan tanpa filter, query tidak terparameter). Rekonstruksi request awal tidak mungkin: log akses host kosong sejak Mei 2026, log container lama ikut terhapus.

**Mekanisme html2:** penyerang menyalin `/var/www/html` ke `/var/www/html2` di dalam container dan mengubah DocumentRoot; konfigurasi tersebut ter-bake pada image 25 Juni 2026 sehingga setiap container baru menyajikan konten jahat. Penyerang juga menulis langsung ke volume host (berkas owner `www-data`).

**Tindakan server 30 November 2026:**

- Karantina (move, tanpa delete) 12 berkas ke `/root/karantina-malware-20261130`: `portal.php`, `source.php`, `robots.txt`, `sitemap.xml`, `kritiksaran_user.php`, `mpq1-1.php`, `mpq1-3.php`, `lifter_1.php`, `lifter_1-3.php`, `ltw6`, `16e2277f8b31_A`, `16e2277f8b31_B`, plus `mask_7/.htaccess`;
- Penggantian runtime ke unit `sipandabmd-app` dan `sicaper-app` (aktif, mount `./html:/var/www/html`, mount `security-fix.ini`, restart policy always, symlink `multi-user.target.wants` agar jalan saat boot);
- Rebuild image `localhost/apps_sipandabmd-app:latest` pasca karantina dan restart unit;
- Hardening PHP via `security-fix.ini`: `display_errors=Off`, `disable_functions` terisi, `allow_url_include=Off`, `session.upload_progress` dimatikan (cadangan lama: `security-fix.ini.bak-214b-lama`);
- Verifikasi: unit active, homepage 200, HTTPS kedua domain 200, seluruh URL malware 404, pemeriksaan di dalam container baru memastikan berkas malware tidak ada, pencarian signature penyerang (`paste.ee`, `alfacgiapi`, `solevisible`, `rasenmedia`, `gzinflate`, `str_rot13`) di kedua tree aplikasi bersih, tidak ada cron/SSH key/unit tersisa, folder `html2` tidak ada.

**Sisa risiko yang harus ditindaklanjuti:** rotasi kredensial (berkas `connfile.php` disentuh 29 Juni 2026), audit tabel pengguna admin, reklamasi Google Search Console via DNS, `PasswordAuthentication no`, upgrade PHP dan perbaikan kode.

---

*Dokumen ini dibuat berdasarkan pemeriksaan langsung pada server tanggal 30 November 2026. Seluruh pernyataan fakta di atas didukung berkas bukti yang tersimpan di karantina dan backup yang disebut pada bagian 5. Untuk pertanyaan teknis, hubungi pengelola sistem.*