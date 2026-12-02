# AGENTS.md: Kyai Kampung

Website resmi profil penceramah Kyai Kampung, berisi profil, jadwal dan koleksi ceramah, artikel, galeri, serta form permintaan undangan. Pengunjung publik tanpa login. Pengelola (admin) mengisi seluruh konten lewat area `/admin`.

## Ringkasan Proyek
- Tujuan: menjadi pusat informasi resmi untuk profil, jadwal, rekaman, dan tulisan dakwah Kyai Kampung.
- Pengguna utama: masyarakat Muslim Indonesia, jamaah, pengurus masjid atau majelis taklim, generasi muda dari media sosial (mayoritas di HP), dan pengelola.
- Fitur inti: beranda dengan hero, profil, galeri, jadwal ceramah, koleksi ceramah (YouTube dan audio) dengan pencarian dan filter, artikel dengan kategori dan tag, form "Undang Kyai Kampung", form newsletter, indikator live, dan halaman karya dan buku.
- Konten hanya dalam Bahasa Indonesia. Opsi Inggris hanya untuk teks antarmuka tetap (menu, tombol, label, pesan sistem).
- Prioritas: mobile-first, loading cepat, SEO dengan schema Person/religious figure, dan aksesibilitas baik.

## Tech Stack
- TypeScript, Next.js 15 (App Router, Server Components, Server Actions), React 19
- Tailwind CSS, shadcn/ui, ikon Lucide
- React Hook Form + Zod untuk form
- TanStack Table untuk tabel admin
- next-themes (mode gelap/terang), next-intl (bahasa antarmuka)
- react-markdown + rehype-sanitize untuk isi artikel
- Auth.js v5 (provider Credentials), hanya untuk pengelola
- MariaDB 10.11 dengan Prisma ORM 6 (`provider = "mysql"`)
- Schema Markup (JSON-LD) untuk SEO

## Perintah
```bash
npm install                  # pasang dependensi # sesuaikan
npm run dev                  # jalankan server development
npm run build                # build production, wajib lolos sebelum deploy
npm run lint                 # ESLint # sesuaikan
npx tsc --noEmit             # typecheck
npm test                     # test unit/integrasi # sesuaikan (runner belum ditetapkan PRD)
npx prisma generate          # generate Prisma Client setelah ubah schema
npx prisma migrate dev       # buat dan terapkan migrasi di development
npx prisma migrate deploy    # terapkan migrasi di production
npx prisma db seed           # isi data dummy # sesuaikan (script seed belum ada)
```

## Struktur Proyek
```
src/
  app/
    (public)/        # halaman publik: /, /profil, /galeri, /jadwal, /ceramah, /artikel, dll
    admin/           # area pengelola, wajib sesi (login di /admin/login)
    api/admin/upload/ # route handler unggahan (wajib sesi)
    uploads/[...path]/ # layanan berkas dari UPLOAD_DIR
  components/
    ui/              # komponen shadcn/ui (jangan edit manual kecuali perlu)
    site/            # komponen bersama publik (header, footer, hero, dll)
    admin/           # komponen khusus pengelola
  config/
    site.ts          # tagline, hero, kontak, socialLinks
    profil.ts        # isi halaman /profil
  lib/               # prisma client, auth, validasi Zod, utilitas
  messages/          # terjemahan antarmuka (id, en) untuk next-intl
prisma/
  schema.prisma
```
- Isi statis yang bisa berubah (tagline, kontak, media sosial, profil) WAJIB di `src/config/`, bukan di-hardcode di komponen.
- Logika database HANYA di `src/lib/` atau Server Actions/route handler, tidak di komponen client.
- Teks antarmuka WAJIB lewat `messages/`, tidak ditulis langsung di JSX.

## Konvensi Kode
- Penamaan: komponen PascalCase, file komponen kebab-case, fungsi dan variabel camelCase, model Prisma PascalCase (`Sermon`, `Event`, `Invitation`).
- Default Server Component. Tambahkan `"use client"` hanya bila butuh state, event, atau browser API, dan letakkan selekoor sekecil mungkin.
- Komponen maksimal sekitar 200 baris; pecah bila lebih.
- Form: React Hook Form + Zod. Schema Zod yang sama dipakai di client dan Server Action.
- Data fetching: Server Components atau Prisma langsung di server. Jangan fetch ke route internal dari server component.
- Error handling: Server Action mengembalikan `{ ok, error }` yang terstruktur. Jangan lempar error mentah ke UI. Gunakan `error.tsx` dan `not-found.tsx` per segmen.
- Tipe: dilarang `any`. Gunakan tipe dari Prisma dan Zod (`z.infer`).
- Format dan lint: ikuti konfigurasi proyek; jangan campur gaya format manual.
- Import: gunakan alias `@/` untuk `src/`, urutkan import dari library, lalu alias, lalu relatif.

## Aturan UI/UX
- Mobile-first: tulis gaya dasar untuk layar kecil, lalu tambahkan breakpoint `md:` dan `lg:`.
- Warna, spacing, dan radius HANYA dari token Tailwind dan variabel shadcn/ui. Dilarang hex atau nilai px acak di komponen.
- Satu skala radius dan satu set ikon (Lucide) di seluruh situs.
- Mode gelap dan terang lewat next-themes; setiap warna wajib punya varian keduanya.
- Pakai ulang komponen `components/ui` dan `components/site` sebelum membuat baru.
- Kontras teks memenuhi WCAG AA. Setiap elemen interaktif punya label yang bisa dibaca screen reader.

### Aturan anti-slop UI
#### Warna
- Jangan pakai gradien ungu-biru, gradien teks (bg-clip-text), atau glow neon sebagai gaya default. Ganti dengan isi solid dari warna brand proyek; gradien hanya bila memang bagian identitas brand.
- Jangan menambah warna aksen kedua atau warna berbeda di tiap section. Ganti dengan satu warna brand beserta skala turunannya (50 sampai 900); warna lain hanya untuk status nyata (sukses, peringatan, error).
#### Tipografi
- Jangan pakai ukuran judul dan body yang nyaris sama atau terlalu banyak ukuran. Ganti dengan lompatan ukuran tegas (H1 desktop sekitar 3x body), body 16-18px, line-height sekitar 1.6, maksimal sekitar 70 karakter per baris.
#### Layout
- Jangan menyusun fitur sebagai 3 kartu identik (ikon dalam kotak, judul, 2 baris teks) di grid sama besar. Ganti dengan grid asimetris (1 besar + 2 kecil), daftar tanpa kartu, atau kartu berisi screenshot atau output nyata.
#### Komponen & Ikon
- Jangan pakai emoji atau ikon sparkle sebagai ikon fitur atau penanda "AI". Ganti dengan satu set ikon Lucide yang konsisten dengan makna yang sesuai.
- Jangan membuat terminal, editor kode, atau dashboard palsu dari div kosong sebagai ilustrasi. Ganti dengan foto kegiatan asli, komponen yang benar-benar berfungsi, atau placeholder netral yang jelas terlihat sebagai placeholder.
#### Copy & Konten
- Jangan pakai kata pengisi seperti Revolusioner, Seamless, Unlock, Elevate, Unleash, atau "Tingkatkan produktivitasmu". Ganti dengan kata kerja konkret dan hasil spesifik (mis. "Ajukan undangan dalam 3 langkah").
- Jangan pakai em-dash atau en-dash di teks UI (judul, tombol, label, body). Ganti dengan tanda hubung biasa, koma, titik dua, kurung, atau pecah jadi dua kalimat.
- Jangan pakai Lorem Ipsum, nama generik (John Doe), avatar inisial, atau angka palsu yang terlalu presisi (99,99%, 10k+). Ganti dengan data dummy realistis sesuai pengguna proyek; angka di halaman publik hanya dari data asli.
#### Animasi
- Jangan memaksakan animasi ke semua pengguna. Ganti dengan setiap animasi punya fallback `prefers-reduced-motion` yang tampil statis atau instan.
#### State & Interaksi
- Jangan hanya mendesain kondisi ideal saat data lengkap. Ganti dengan setiap komponen interaktif punya state hover, focus yang terlihat, active, disabled, loading, empty, dan error.

## Aturan Kerja Agent
- Baca file terkait sebelum mengubah. Ikuti pola kode yang sudah ada.
- Untuk perubahan besar (skema, arsitektur, banyak halaman), tulis rencana singkat dan TUNGGU persetujuan sebelum mengerjakan.
- Buat perubahan kecil dan fokus. Jangan refactor, rename, atau merapikan kode yang tidak diminta.
- Tanyakan bila kebutuhan ambigu atau aksi bersifat merusak (hapus data, ubah skema yang sudah ada datanya).
- Ubah logika berarti tambah atau ubah test yang relevan.
- Sebelum menyatakan selesai, jalankan typecheck, lint, dan test yang relevan. Laporkan perintah yang dijalankan beserta hasilnya. DILARANG mengklaim berhasil tanpa menjalankan.
- Git: DILARANG `git commit` atau `git push` kecuali diminta eksplisit. DILARANG force push, `reset --hard`, menghapus branch, atau menulis ulang history. Di akhir tugas, laporkan daftar file yang berubah.

## Keamanan & Data
- Secret (kredensial database, secret Auth.js, ID analytics bila rahasia) HANYA di environment variable. Jangan pernah dikirim ke client atau di-log.
- Validasi semua input dengan Zod di server, walau sudah divalidasi di client.
- Cek otorisasi di server untuk setiap aksi `/admin/*`, route handler, dan Server Action. Middleware saja tidak cukup.
- Query lewat Prisma (terparameter). Jangan bangun query SQL dengan string concatenation.
- Jangan percaya data dari client untuk harga, role, user id, atau status.
- Unggahan: validasi tipe dan ukuran berkas di server, simpan hanya di `UPLOAD_DIR`, dan jangan pernah menjalankan berkas yang diunggah.
- Isi artikel dirender lewat react-markdown dengan rehype-sanitize. Jangan pakai `dangerouslySetInnerHTML` untuk konten pengguna.
- Data pribadi (nama, kontak, tanggal, dan lokasi undangan; email subscriber) hanya ditampilkan ke pengelola yang login. Jangan tampilkan di halaman publik dan jangan di-log.
- Pengunjung tidak punya akun. Jangan menambah registrasi atau login pengunjung.

## Larangan
- DILARANG menulis SQL mentah dengan input yang belum diparameterisasi.
- DILARANG mengirim secret, password, atau hash ke client, log, atau respons API.
- DILARANG memasang layanan, library, atau fitur di luar PRD tanpa persetujuan.
- DILARANG menerjemahkan konten ceramah, artikel, profil, atau testimoni ke bahasa Inggris.
- DILARANG menampilkan angka statistik di halaman publik yang tidak berasal dari data asli.
- DILARANG menambah akses publik ke `/admin/*` atau melewati pengecekan sesi.
- DILARANG mengubah skema Prisma tanpa migrasi, atau mengedit migrasi yang sudah pernah dijalankan.
- DILARANG menghapus data (sermon, event, undangan, subscriber) tanpa konfirmasi eksplisit dari pengguna.
- DILARANG membuat halaman tanpa mengikuti daftar route di PRD (mis. `/undang`, `/karya-buku`).

## Definition of Done
- [ ] Perubahan hanya menyentuh lingkup tugas dan sudah dibaca dengan file terkait.
- [ ] Tampilan sudah dicek di lebar mobile dan desktop, mode terang dan gelap.
- [ ] Setiap komponen interaktif yang diubah punya state loading, empty, dan error.
- [ ] `npx tsc --noEmit`, `npm run lint`, dan `npm run build` lolos (dan `npm test` bila relevan).
- [ ] Input dan otorisasi sisi server sudah dicek untuk aksi yang diubah.
- [ ] Teks antarmuka baru ada di `messages/` untuk id dan en, serta tidak memakai em-dash atau en-dash.
- [ ] Laporan akhir berisi perintah yang dijalankan, hasilnya, dan daftar file yang berubah.