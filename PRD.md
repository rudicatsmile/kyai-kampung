# Kyai Kampung

---

## 1. Ringkasan & Tujuan Aplikasi
*Bagian ini menjelaskan gambaran umum proyek agar dipahami bersama oleh pemilik ide/klien dan tim pengembang.*
- **Nama Aplikasi**: Kyai Kampung
- **Penjelasan Singkat**: Website resmi profil penceramah berjulukan Kyai Kampung. Website ini menjadi satu pusat informasi untuk profil, jadwal ceramah, video dan audio ceramah, artikel dakwah, dan permintaan undangan ceramah.
- **Masalah yang Diselesaikan**:
  - Informasi tentang beliau tersebar di banyak akun media sosial, sehingga masyarakat sulit mengenal sosok, dakwah, dan kegiatannya secara utuh.
  - Jadwal ceramah, rekaman, dan tulisan belum punya satu tempat resmi yang mudah dicari.
  - Pengurus masjid atau majelis taklim belum punya jalur resmi untuk mengajukan undangan ceramah.
  - Branding pribadi "Kyai Kampung" belum punya rumah digital yang menumbuhkan kepercayaan.
- **Pengguna Aplikasi**:
  - Masyarakat umum, terutama Muslim Indonesia: mengenal sosok dan membaca atau menonton konten dakwah.
  - Jamaah yang sering mengikuti ceramah: melihat jadwal, memutar ulang ceramah, mengunduh materi PDF.
  - Pengurus masjid atau majelis taklim: mengirim permintaan undangan ceramah.
  - Generasi muda dari media sosial: menemukan konten lewat pencarian dan tautan media sosial, memakai HP.
  - Pengelola (admin): mengisi dan memperbarui seluruh konten secara manual.
- **Target Keberhasilan**:
  - Jumlah kunjungan website tercatat di Google Analytics.
  - Waktu di halaman meningkat dan bounce rate rendah, diukur di Google Analytics.
  - Jumlah permintaan undangan yang masuk lewat form di `/undang`.
  - Jumlah subscriber newsletter yang tercatat.
  - Peringkat pencarian untuk kata kunci "Kyai Kampung".
  - Angka target diputuskan pemilik setelah data awal 1-2 bulan terkumpul, tidak ditetapkan di dokumen ini.

---

## 2. Batasan Pembuatan Sistem (Versi Awal MVP)
*Menegaskan fitur apa yang dikerjakan di versi awal dan apa yang sengaja ditunda agar aplikasi cepat selesai dan tidak membengkak (mencegah scope creep).*

### Yang Dikerjakan:
- Halaman beranda dengan foto/video hero, tagline, dan highlight terbaru.
- Profil lengkap: biografi, perjalanan dakwah, pendidikan, visi misi, nilai-nilai.
- Galeri foto dan video kegiatan dakwah.
- Jadwal ceramah (upcoming) dan arsip jadwal sebelumnya, diperbarui manual oleh pengelola.
- Koleksi ceramah: video YouTube embed dan audio, bisa difilter tema/topik.
- Artikel / tulisan dakwah.
- Halaman "Undang Kyai Kampung" berisi form permintaan undangan ceramah dengan isian: nama, kontak, tanggal, dan lokasi.
- Testimoni / kata-kata jamaah.
- Integrasi media sosial: Instagram, YouTube, TikTok, Facebook, dan akun lain yang diisi pengelola.
- Halaman kontak.
- Pencarian ceramah berdasarkan kata kunci / tema.
- Playlist ceramah berdasarkan kategori (Akhlak, Fiqih, Motivasi, dan kategori lain).
- Blog / artikel dengan kategori dan tag.
- Form berlangganan newsletter update ceramah.
- Indikator live streaming saat sedang live.
- Download materi PDF kajian (jika ada).
- Halaman "Karya & Buku" (jika ada).
- Mode gelap / mode terang.
- Multi-bahasa: Bahasa Indonesia utama, opsi Inggris. Sesuai jawaban user, tidak ada konten yang diterjemahkan. Opsi Inggris hanya berlaku untuk teks antarmuka tetap (menu, tombol, label form, pesan sistem).
- SEO optimized dan schema markup untuk person/religious figure.
- Google Analytics dan Meta Pixel.
- PWA agar bisa diinstal di HP.
- Mobile-first.
- Loading cepat.
- Aksesibilitas baik.
- Pengelolaan konten oleh pengelola lewat login admin. Alasan: jadwal diperbarui manual dan semua konten di atas harus bisa diisi tanpa mengubah kode. Tidak ada registrasi atau login untuk pengunjung.

### Yang Tidak Dikerjakan di Versi Awal:
- Tanpa registrasi dan login pengunjung. Login hanya untuk pengelola.
- Newsletter tidak meminta data selain alamat email (jawaban user: tidak perlu data tambahan).
- Konten ceramah, artikel, profil, dan testimoni tidak diterjemahkan ke bahasa Inggris (jawaban user).

---

## 3. Daftar Halaman & Struktur Menu (Pages & Routing)
*Daftar lengkap halaman yang harus dibuat, dikelompokkan berdasarkan area atau peran pengguna (Role).*

### A. Public Area (Tanpa Login)
- `/` (Beranda): hero foto atau video, tagline, highlight terbaru (3 ceramah terbaru, 3 jadwal terdekat, 3 artikel terbaru, 3 testimoni), tautan media sosial.
- `/profil` (Profil): biografi, perjalanan dakwah, pendidikan, visi misi, nilai-nilai.
- `/galeri` (Galeri): bagian Foto dan bagian Video kegiatan dakwah.
- `/jadwal` (Jadwal Ceramah): daftar "Akan Datang" dan daftar "Arsip" dengan paginasi.
- `/ceramah` (Koleksi Ceramah): daftar ceramah video dan audio, kolom pencarian kata kunci, filter tema/topik.
- `/ceramah/[slug]` (Detail Ceramah): pemutar YouTube atau audio, deskripsi, tombol unduh materi PDF bila ada.
- `/playlist` (Playlist): daftar kategori ceramah sebagai playlist.
- `/playlist/[slug]` (Detail Playlist): daftar ceramah dalam satu kategori.
- `/artikel` (Blog / Artikel): daftar artikel, tautan filter kategori dan tag.
- `/artikel/[slug]` (Detail Artikel): isi artikel, kategori, tag.
- `/undang` (Undang Kyai Kampung): form permintaan undangan ceramah.
- `/testimoni` (Testimoni): kata-kata jamaah.
- `/karya-buku` (Karya & Buku): daftar karya dan buku.
- `/kontak` (Kontak): data kontak resmi dan tautan media sosial.
- Elemen di semua halaman publik: indikator live di header, sakelar mode gelap/terang, sakelar bahasa, form newsletter di footer.

### B. Area Pengelola (Login Admin)
- `/admin/login` (Login Pengelola): form email dan kata sandi.
- `/admin` (Pintu Masuk Admin): langsung mengarahkan ke `/admin/jadwal`.
- `/admin/jadwal`, `/admin/jadwal/baru`, `/admin/jadwal/[id]`: kelola jadwal ceramah (tabel `Event`).
- `/admin/ceramah`, `/admin/ceramah/baru`, `/admin/ceramah/[id]`: kelola ceramah (tabel `Sermon`).
- `/admin/kategori-ceramah`: kelola kategori ceramah dan playlist (tabel `SermonCategory`), tambah dan ubah lewat dialog.
- `/admin/artikel`, `/admin/artikel/baru`, `/admin/artikel/[id]`: kelola artikel (tabel `Article`, `Tag`).
- `/admin/kategori-artikel`: kelola kategori artikel (tabel `ArticleCategory`), tambah dan ubah lewat dialog.
- `/admin/galeri`, `/admin/galeri/baru`, `/admin/galeri/[id]`: kelola galeri (tabel `GalleryItem`).
- `/admin/testimoni`, `/admin/testimoni/baru`, `/admin/testimoni/[id]`: kelola testimoni (tabel `Testimonial`).
- `/admin/buku`, `/admin/buku/baru`, `/admin/buku/[id]`: kelola karya dan buku (tabel `Book`).
- `/admin/undangan`: melihat permintaan undangan yang masuk (tabel `Invitation`), hanya baca.
- `/admin/subscriber`: melihat email subscriber newsletter (tabel `Subscriber`), hanya baca.
- `/admin/live`: mengatur indikator live (tabel `LiveStatus`).

---

## 4. Pedoman UI/UX & Design System
*Panduan visual konkret agar AI coding assistant tidak membuat UI yang kaku atau default.*
- **Skema Warna**:
  - Warna brand tunggal: hijau tua `hsl(155 45% 28%)` (sekitar `#276850`).
  - Skala `brand-50` sampai `brand-900` dari hue 155 yang sama: 50 sangat terang (`hsl(155 40% 96%)`), 500 sekitar `hsl(155 42% 36%)`, 900 sangat gelap (`hsl(155 50% 10%)`).
  - Netral hangat: latar terang krem putih `hsl(40 30% 98%)`, permukaan kartu putih, teks `hsl(30 15% 14%)`, garis dan latar sekunder coklat muda `hsl(35 20% 90%)`.
  - Mode gelap: latar `hsl(155 20% 8%)`, permukaan `hsl(155 15% 12%)`, teks `hsl(40 20% 92%)`, brand dinaikkan ke `brand-400` agar kontras terjaga.
  - Warna status saja: sukses hijau, peringatan kuning, error merah. Indikator live memakai merah status.
  - Nuansa hijau, putih, dan coklat muda dari permintaan user dipenuhi lewat brand hijau dan netral hangat. Tidak ada aksen kedua.
  - Semua pasangan teks dan latar minimal kontras WCAG AA (4,5:1).
- **Tipografi**:
  - Heading: Source Serif 4 (kesan berwibawa dan hangat). Body dan UI: Inter (terbaca di layar HP).
  - Body 16px mobile dan 17px desktop, line-height 1,6, lebar baca maksimal sekitar 70 karakter.
  - H1 desktop 48px dan mobile 36px, H2 32px, H3 22px.
- **Aturan Komponen**:
  - Radius bertingkat: tombol dan input 8px, kartu 12px, dialog 16px.
  - Bayangan halus dan konsisten (satu level untuk kartu, satu untuk dialog). Tombol tanpa bayangan.
  - Hover hanya pada elemen yang bisa diklik. Area sentuh minimal 44x44px.
  - Komponen dasar dari shadcn/ui: Button, Input, Textarea, Select, Dialog, Tabs, Badge, Table, Form, Toast.
- **Nuansa & Vibe**: Terasa seperti duduk di serambi masjid kampung: foto asli jamaah dan kegiatan, ruang putih lapang, hijau tua yang tenang, tulisan besar yang mudah dibaca orang tua.
- **Larangan UI (tell khas desain buatan AI)**:
  - Jangan pakai gradien ungu-biru, gradien teks, atau glow neon. Pakai isi solid dari `brand-500` sampai `brand-900`.
  - Jangan menambah warna aksen kedua atau warna berbeda di tiap section. Pakai satu warna brand beserta skala 50 sampai 900. Warna lain hanya untuk status sukses, peringatan, dan error.
  - Jangan pakai ukuran judul dan body yang nyaris sama. Pakai H1 desktop 48px, body 16-17px, line-height 1,6, maksimal sekitar 70 karakter per baris.
  - Jangan menyusun fitur sebagai 3 kartu identik berikon. Di beranda pakai susunan asimetris: 1 ceramah terbaru besar dengan thumbnail dan 2 ceramah kecil, jadwal sebagai daftar tanpa kartu, artikel sebagai kartu berisi gambar sampul nyata.
  - Jangan pakai emoji atau ikon sparkle. Pakai satu set ikon Lucide dengan makna sesuai (kalender untuk jadwal, play untuk video, headphones untuk audio).
  - Jangan membuat dashboard atau pemutar palsu dari div kosong. Pemutar memakai embed YouTube dan elemen audio asli. Gambar yang belum ada memakai placeholder netral yang jelas terlihat sebagai placeholder.
  - Jangan pakai kata pengisi. Tombol memakai kata kerja konkret, misalnya "Kirim Permintaan Undangan", "Putar Ceramah", "Unduh Materi PDF".
  - Jangan pakai em-dash atau en-dash di teks UI. Pakai tanda hubung biasa, koma, titik dua, atau kalimat baru.
  - Jangan pakai Lorem Ipsum, nama generik, atau angka palsu yang terlalu presisi. Pakai data dummy Indonesia yang realistis. Angka di halaman publik hanya dari data asli.
  - Setiap animasi punya fallback `prefers-reduced-motion` yang tampil statis atau instan. Video hero tidak diputar otomatis.
  - Setiap komponen interaktif punya state hover, focus yang terlihat, active, disabled, loading, empty, dan error. Contoh empty state: "Belum ada jadwal ceramah yang akan datang."

---

## 5. Pembagian Hak Akses Pengguna
*Tabel hak akses yang menentukan siapa saja yang boleh melihat, mengedit, atau mengelola data.*

Website ini publik tanpa registrasi dan login pengunjung. Seluruh pengunjung punya akses penuh ke semua halaman publik. Hanya pengelola yang memakai login, karena konten diperbarui manual.

| Menu / Halaman | Publik (Tanpa Login) | Pengelola (Login Admin) |
| :--- | :---: | :---: |
| Beranda, Profil, Galeri | Lihat | Lihat |
| Jadwal Ceramah (Akan Datang dan Arsip) | Lihat | Lihat, tambah, ubah, hapus |
| Koleksi Ceramah, Playlist | Lihat, cari, filter | Tambah, ubah, hapus |
| Artikel (kategori dan tag) | Lihat, filter | Tambah, ubah, hapus |
| Testimoni | Lihat | Tambah, ubah, hapus |
| Karya & Buku | Lihat | Tambah, ubah, hapus |
| Form Undang Kyai Kampung | Kirim | Lihat daftar masuk |
| Form Newsletter | Kirim email | Lihat daftar subscriber |
| Indikator Live | Lihat | Atur nyala dan mati |
| Kontak | Lihat | Lihat |
| Area `/admin/*` | Tidak | Ya |

---

## 6. Alur Kerja dan Fitur Utama
*Menjelaskan cara kerja setiap fitur utama dalam bahasa yang mudah dipahami serta aturan logikanya.*

### A. Halaman Beranda
1. **Cara Kerja**: Pengunjung membuka `/`. Di atas tampil hero (foto atau video) dan tagline, lalu highlight terbaru, lalu tautan media sosial.
2. **Aturan Sistem**:
   - Hero dan tagline diambil dari `src/config/site.ts`. Tipe hero `photo` atau `video`.
   - Hero video berupa poster foto dengan tombol "Putar Video" yang membuka embed YouTube. Tidak ada putar otomatis.
   - Highlight: 3 ceramah terbaru (urut `publishedAt` menurun), 3 jadwal terdekat (`startAt` mulai hari ini, urut naik), 3 artikel terbaru, 3 testimoni terbaru.
   - Bagian yang datanya kosong menampilkan empty state, bukan menghilang.

### B. Profil Lengkap
1. **Cara Kerja**: Pengunjung membuka `/profil` dan membaca lima bagian berurutan: biografi, perjalanan dakwah, pendidikan, visi misi, nilai-nilai.
2. **Aturan Sistem**:
   - Isi diambil dari `src/config/profil.ts`, diubah oleh pengembang, bukan lewat admin.
   - Perjalanan dakwah dan pendidikan ditampilkan sebagai linimasa berurutan tahun.
   - Memuat schema markup Person (lihat fitur T).

### C. Galeri Foto dan Video
1. **Cara Kerja**: Pengunjung membuka `/galeri`, melihat grid foto lalu grid video. Klik foto membuka pratinjau besar, klik video membuka embed YouTube di dialog.
2. **Aturan Sistem**:
   - Tabel `GalleryItem` dengan tipe `PHOTO` (wajib `imagePath`) atau `VIDEO` (wajib `youtubeId`).
   - Judul wajib 3-120 karakter, keterangan opsional maksimal 300 karakter. Foto wajib punya teks alternatif dari judul.
   - Urutan: terbaru dulu. Paginasi 12 item per halaman (`?halaman=`) per bagian.

### D. Jadwal Ceramah dan Arsip
1. **Cara Kerja**: Pengelola menambah jadwal manual di `/admin/jadwal/baru`. Pengunjung melihat `/jadwal`: "Akan Datang" di atas, "Arsip" di bawah.
2. **Aturan Sistem**:
   - Field: judul wajib 3-150 karakter, `startAt` wajib (tanggal dan jam, zona WIB), `venue` wajib 3-150 karakter, `city` wajib 2-80 karakter, deskripsi opsional maksimal 500 karakter.
   - Akan Datang: `startAt` pada atau setelah 00.00 WIB hari ini, urut naik.
   - Arsip: `startAt` sebelum 00.00 WIB hari ini, urut menurun, 10 item per halaman (`?halaman=`).
   - Perpindahan ke arsip terjadi otomatis lewat tanggal. Tidak ada kolom status.
   - Pengelola boleh menambah jadwal tanggal lampau agar langsung masuk arsip.

### E. Koleksi Ceramah (Video YouTube dan Audio)
1. **Cara Kerja**: Pengunjung membuka `/ceramah`, memilih tema lewat filter, lalu membuka `/ceramah/[slug]` untuk memutar video atau audio.
2. **Aturan Sistem**:
   - Tabel `Sermon`: judul wajib 3-150 karakter, deskripsi wajib 10-2000 karakter, `categoryId` wajib, `publishedAt` wajib.
   - Minimal satu media wajib: `youtubeId` (dari URL YouTube yang valid: `youtube.com/watch?v=`, `youtu.be/`, atau `youtube.com/live/`) atau `audioPath` (unggah MP3 atau M4A, maksimal 50 MB). Boleh keduanya.
   - Video diputar lewat embed `youtube-nocookie.com`. Audio lewat elemen audio dengan kontrol.
   - Filter tema/topik memakai `SermonCategory` lewat `?tema=slug`. Paginasi 12 ceramah per halaman.
   - Slug dibuat otomatis dari judul. Bila bentrok, ditambah akhiran `-2`, `-3`.

### F. Artikel / Tulisan Dakwah
1. **Cara Kerja**: Pengelola menulis artikel di `/admin/artikel/baru`. Pengunjung membaca di `/artikel` dan `/artikel/[slug]`.
2. **Aturan Sistem**:
   - Isi ditulis dalam Markdown dan ditampilkan sebagai HTML yang sudah disanitasi.
   - Field: judul wajib 3-150 karakter, ringkasan wajib 20-300 karakter, isi wajib minimal 100 karakter, gambar sampul opsional (JPG, PNG, WebP, maksimal 3 MB), `publishedAt` wajib.
   - Artikel yang tersimpan langsung tampil. Tidak ada status draf.

### G. Form "Undang Kyai Kampung"
1. **Cara Kerja**: Pengundang membuka `/undang`, mengisi form, menekan "Kirim Permintaan Undangan". Pesan konfirmasi tampil. Pengelola melihat di `/admin/undangan`.
2. **Aturan Sistem**:
   - Hanya empat isian, semuanya wajib: Nama (3-100 karakter), Kontak (nomor WhatsApp atau telepon, 9-15 digit, boleh diawali `0` atau `+62`), Tanggal acara (tidak boleh sebelum hari ini), Lokasi (5-200 karakter).
   - Validasi React Hook Form + Zod di klien, skema Zod yang sama diulang di server.
   - Data disimpan di tabel `Invitation`. Tidak ada pengiriman email otomatis.
   - Batas 5 kiriman per 10 menit per alamat IP, ditambah kolom jebakan (honeypot) tersembunyi.
   - Pesan sukses: "Permintaan terkirim. Pengelola akan menghubungi Anda lewat kontak yang diisi."

### H. Testimoni / Kata-kata Jamaah
1. **Cara Kerja**: Pengelola menambah testimoni di `/admin/testimoni/baru`. Pengunjung membaca di `/testimoni` dan tiga yang terbaru di beranda.
2. **Aturan Sistem**:
   - Field: nama wajib 3-80 karakter, asal atau keterangan wajib 3-100 karakter (contoh "Jamaah, Sragen"), isi wajib 20-500 karakter.
   - Pengunjung tidak bisa mengirim testimoni sendiri.
   - Urutan terbaru dulu, 12 per halaman.

### I. Integrasi Media Sosial
1. **Cara Kerja**: Pengunjung menekan ikon Instagram, YouTube, TikTok, Facebook, atau akun lain di footer, beranda, dan `/kontak`. Akun resmi terbuka di tab baru.
2. **Aturan Sistem**:
   - Daftar akun disimpan di `src/config/site.ts` (`socialLinks`: nama, URL, ikon). Akun lain bisa ditambah di file yang sama.
   - Tautan memakai `rel="noopener noreferrer"` dan label aksesibel, misalnya "Buka Instagram Kyai Kampung".

### J. Halaman Kontak
1. **Cara Kerja**: Pengunjung membuka `/kontak` dan melihat data kontak resmi.
2. **Aturan Sistem**:
   - Isi: alamat sekretariat, nomor WhatsApp (tautan `wa.me`), email, dan tautan media sosial, dari `src/config/site.ts`.
   - Tautan ke `/undang` untuk permintaan undangan. Tidak ada form pesan di halaman ini.

### K. Pencarian Ceramah
1. **Cara Kerja**: Pengunjung mengetik kata kunci di kolom cari pada `/ceramah`, menekan Enter, dan daftar menyempit. Kata kunci bisa digabung dengan filter tema.
2. **Aturan Sistem**:
   - Parameter `?q=`, minimal 2 karakter, tidak peka huruf besar-kecil.
   - Mencocokkan judul, deskripsi, dan nama kategori ceramah.
   - Hasil kosong menampilkan "Tidak ada ceramah yang cocok dengan pencarian Anda."

### L. Playlist Ceramah per Kategori
1. **Cara Kerja**: Pengunjung membuka `/playlist`, memilih satu kategori, lalu melihat ceramah di `/playlist/[slug]`.
2. **Aturan Sistem**:
   - Playlist adalah `SermonCategory` yang sama dengan filter tema di fitur E. Satu sumber data.
   - Tiga kategori awal dari seed: Akhlak, Fiqih, Motivasi. Pengelola bisa menambah lewat `/admin/kategori-ceramah`.
   - Nama kategori wajib 3-60 karakter dan unik. Kategori yang masih punya ceramah tidak boleh dihapus.
   - Kartu playlist menampilkan nama dan jumlah ceramah.

### M. Blog dengan Kategori dan Tag
1. **Cara Kerja**: Pengunjung menyaring `/artikel` lewat `?kategori=slug` atau `?tag=slug` dengan menekan lencana kategori atau tag.
2. **Aturan Sistem**:
   - Setiap artikel punya tepat satu kategori (`ArticleCategory`) dan 0-5 tag (`Tag`).
   - Tag diketik bebas di form artikel, dibuat otomatis bila belum ada, huruf kecil, 2-30 karakter.
   - Kategori yang masih punya artikel tidak boleh dihapus. Paginasi 9 artikel per halaman.

### N. Form Berlangganan Newsletter
1. **Cara Kerja**: Pengunjung mengisi satu kolom email di footer, menekan "Berlangganan". Pesan konfirmasi tampil. Pengelola melihat daftar di `/admin/subscriber`.
2. **Aturan Sistem**:
   - Sesuai jawaban user, tidak ada data lain yang diminta. Satu-satunya isian adalah email (mutlak agar berlangganan bisa dicatat), wajib, format email valid, maksimal 120 karakter.
   - Email disimpan di tabel `Subscriber` dan unik. Email yang sudah ada tidak membuat baris baru.
   - Pesan sukses untuk email baru maupun lama: "Terima kasih, email Anda sudah tercatat."
   - Batas 5 kiriman per 10 menit per IP dan honeypot, sama seperti fitur G.

### O. Indikator Live Streaming
1. **Cara Kerja**: Saat siaran dimulai, pengelola membuka `/admin/live`, menyalakan "Sedang Live", mengisi URL YouTube, lalu menyimpan. Lencana "LIVE" muncul di header semua halaman publik dan membuka siaran di tab baru.
2. **Aturan Sistem**:
   - Data satu baris di tabel `LiveStatus` (`id` = 1): `isLive`, `title` opsional (maksimal 100 karakter), `youtubeUrl`.
   - Bila `isLive` aktif, `youtubeUrl` wajib URL YouTube valid.
   - Dimatikan manual oleh pengelola. Tidak ada deteksi otomatis.
   - Saat mati, lencana tidak tampil sama sekali.

### P. Download Materi PDF Kajian
1. **Cara Kerja**: Bila sebuah ceramah punya materi, tombol "Unduh Materi PDF" tampil di `/ceramah/[slug]`.
2. **Aturan Sistem**:
   - Kolom opsional `materialPath` di tabel `Sermon`, unggah PDF maksimal 10 MB lewat form ceramah.
   - Bila kosong, tombol tidak ditampilkan.

### Q. Halaman Karya & Buku
1. **Cara Kerja**: Pengunjung membuka `/karya-buku` dan melihat daftar karya dengan sampul, judul, tahun, dan deskripsi.
2. **Aturan Sistem**:
   - Tabel `Book`: judul wajib 3-150 karakter, tahun opsional (1950 sampai tahun berjalan), deskripsi wajib 10-1000 karakter, sampul opsional.
   - Bila belum ada data, menu "Karya & Buku" disembunyikan dari navigasi dan halaman menampilkan empty state "Belum ada karya yang dipublikasikan."

### R. Mode Gelap / Mode Terang
1. **Cara Kerja**: Pengunjung menekan tombol tema di header untuk memilih Terang, Gelap, atau Ikuti Perangkat.
2. **Aturan Sistem**:
   - Memakai `next-themes`. Default "Ikuti Perangkat". Pilihan disimpan di browser.
   - Warna kedua mode mengikuti token Bab 4. Kontras minimal WCAG AA di keduanya.

### S. Multi-bahasa (Indonesia, opsi Inggris)
1. **Cara Kerja**: Pengunjung memilih ID atau EN di header. Teks antarmuka berganti.
2. **Aturan Sistem**:
   - Bahasa utama Indonesia. Pilihan disimpan di cookie `locale`, rute tidak berubah.
   - Memakai `next-intl` dengan berkas `messages/id.json` dan `messages/en.json`.
   - Yang diterjemahkan hanya teks antarmuka tetap: menu, tombol, label form, pesan validasi, empty state. Konten (profil, ceramah, artikel, testimoni, jadwal, buku) tetap bahasa Indonesia, sesuai jawaban user.
   - Area `/admin/*` tetap bahasa Indonesia.

### T. SEO dan Schema Markup
1. **Cara Kerja**: Setiap halaman publik punya metadata sendiri dan data terstruktur agar mudah ditemukan dengan kata kunci "Kyai Kampung".
2. **Aturan Sistem**:
   - Title maksimal 60 karakter dan meta description maksimal 160 karakter per halaman. Title beranda memuat "Kyai Kampung".
   - JSON-LD `Person` (`jobTitle` "Penceramah", `sameAs` dari `socialLinks`) di `/` dan `/profil`.
   - JSON-LD `Article` di `/artikel/[slug]`.
   - Open Graph dan Twitter card untuk `/`, `/ceramah/[slug]`, dan `/artikel/[slug]`.
   - `sitemap.xml` dan `robots.txt` dibuat otomatis oleh Next.js. Halaman `/admin/*` diberi `noindex`.

### U. Google Analytics dan Meta Pixel
1. **Cara Kerja**: Skrip dimuat di semua halaman publik bila ID tersedia di `.env`.
2. **Aturan Sistem**:
   - Variabel `NEXT_PUBLIC_GA_ID` dan `NEXT_PUBLIC_META_PIXEL_ID`. Bila kosong, skrip tidak dimuat.
   - Tidak dimuat di `/admin/*`.
   - Skrip dimuat dengan `next/script` strategi `afterInteractive`.
   - Peristiwa kustom `invitation_submit` saat form undangan sukses dan `newsletter_subscribe` saat newsletter sukses, untuk mengukur Target Keberhasilan di Bab 1.

### V. PWA (Dapat Diinstal)
1. **Cara Kerja**: Pengunjung di HP melihat opsi "Tambahkan ke Layar Utama". Ikon "Kyai Kampung" muncul dan membuka website layar penuh.
2. **Aturan Sistem**:
   - `manifest` berisi nama, `short_name` "Kyai Kampung", `theme_color` brand, ikon 192px dan 512px (termasuk maskable).
   - Service worker menyimpan berkas statis (CSS, JS, font, ikon) agar cepat dibuka. Data ceramah dan jadwal selalu diambil dari server.

### W. Mobile-first
1. **Cara Kerja**: Setiap halaman dirancang mulai dari layar 360px lalu diperluas ke tablet dan desktop.
2. **Aturan Sistem**:
   - Breakpoint: dasar (mobile), `md` 768px, `lg` 1024px.
   - Navigasi mobile berupa menu geser (sheet). Tidak ada gulir horizontal di lebar 360px.
   - Area sentuh minimal 44x44px.
   - Tabel admin dapat digulir horizontal di dalam pembungkusnya.

### X. Loading Cepat
1. **Cara Kerja**: Halaman publik dirender di server dan gambar dioptimalkan.
2. **Aturan Sistem**:
   - Target Core Web Vitals di jaringan 4G HP: LCP maksimal 2,5 detik, CLS maksimal 0,1.
   - Semua gambar lewat `next/image` dengan ukuran tetap. Gambar di bawah lipatan dimuat malas.
   - Embed YouTube dimuat setelah diklik (thumbnail dulu).
   - Font memakai `next/font` dengan `display: swap`.
   - Halaman publik memakai caching dengan revalidasi saat pengelola menyimpan perubahan.

### Y. Aksesibilitas Baik
1. **Cara Kerja**: Seluruh website bisa dipakai dengan keyboard, pembaca layar, dan pengaturan teks besar.
2. **Aturan Sistem**:
   - Target WCAG 2.1 AA. Tautan "Lewati ke konten utama" di awal halaman.
   - Fokus terlihat jelas di semua elemen interaktif. Urutan tab logis.
   - Semua gambar punya teks alternatif. Form punya label terhubung dan pesan error yang dibacakan (`aria-live`).
   - Pemutar audio dan video bisa dikendalikan keyboard.
   - Teks bisa diperbesar sampai 200% tanpa kehilangan isi. Animasi menghormati `prefers-reduced-motion`.

### Z. Pengelolaan Konten oleh Pengelola (Login Admin)
1. **Cara Kerja**: Pengelola membuka `/admin/login`, masuk dengan email dan kata sandi, lalu mengelola modul lewat sidebar. Tiap modul punya tabel daftar, form tambah, dan form ubah.
2. **Aturan Sistem**:
   - Akun pengelola dibuat lewat seed dari `ADMIN_EMAIL` dan `ADMIN_PASSWORD`. Tidak ada halaman registrasi.
   - Modul: jadwal, ceramah, kategori ceramah, artikel, kategori artikel, galeri, testimoni, buku. Semuanya punya tambah, ubah, dan hapus. Modul undangan dan subscriber hanya baca. Modul live hanya pengaturan (fitur O).
   - Daftar memakai TanStack Table dengan urut kolom dan paginasi 10 baris per halaman.
   - Hapus memakai dialog konfirmasi. Berkas unggahan ikut dihapus saat barisnya dihapus.
   - Unggahan gambar: JPG, PNG, WebP maksimal 3 MB. PDF maksimal 10 MB. Audio MP3 atau M4A maksimal 50 MB.
   - Semua rute `/admin/*` (kecuali `/admin/login`) dan semua aksi tulis wajib sesi aktif. Tanpa sesi, diarahkan ke `/admin/login`.

---

## 7. Alur Navigasi & Arsitektur Layout
*Peta navigasi alur halaman dan struktur tata letak (layout).*

### Arsitektur Layout (Persisten)
- **Layout Publik**:
  - Header lengket: logo "Kyai Kampung", menu (Beranda, Profil, Galeri, Jadwal, Ceramah, Playlist, Artikel, Karya & Buku, Testimoni, Kontak), tombol "Undang Kyai Kampung", lencana LIVE (bila aktif), sakelar tema, sakelar bahasa. Di mobile menu berupa sheet.
  - Footer: form newsletter, ikon media sosial, ringkasan kontak.
  - Menu "Karya & Buku" hanya tampil bila `Book` punya data.
- **Layout Admin**: sidebar berisi modul (Jadwal, Ceramah, Kategori Ceramah, Artikel, Kategori Artikel, Galeri, Testimoni, Buku, Undangan, Subscriber, Live), header dengan nama pengelola dan tombol Keluar. Di mobile sidebar menjadi sheet.
- **Layout Login**: halaman polos tengah layar berisi form login.

### Bagan Alur (Flowchart)
```mermaid
flowchart TD
    A[Pengunjung] --> B[Beranda]
    B --> C[Profil]
    B --> D[Jadwal Ceramah]
    B --> E[Koleksi Ceramah]
    B --> F[Artikel]
    B --> G[Undang Kyai Kampung]
    B --> H[Galeri, Testimoni, Karya dan Buku, Kontak]
    E --> E1["Cari kata kunci atau filter tema"]
    E1 --> E2[Detail Ceramah]
    E2 --> E3["Putar video atau audio, unduh materi PDF"]
    E --> L[Playlist per kategori]
    F --> F1["Filter kategori atau tag"]
    F1 --> F2[Detail Artikel]
    G --> G1["Isi nama, kontak, tanggal, lokasi"]
    G1 --> G2[Data tersimpan di Invitation]
    A --> N["Footer: isi email newsletter"]
    N --> N1[Data tersimpan di Subscriber]
    P[Pengelola] --> Q["Login /admin/login"]
    Q --> R["Kelola konten, atur live, lihat undangan dan subscriber"]
    R --> S[Konten tampil di halaman publik]
    G2 --> R
    N1 --> R
```

---

## 8. Kebutuhan Non-Fungsional (SEO, Keamanan, & Performa)
*Syarat wajib agar website siap rilis ke publik (production-ready).*
- **SEO**:
  - Title dan meta description unik per halaman publik. Open Graph untuk `/`, `/ceramah/[slug]`, `/artikel/[slug]`.
  - JSON-LD `Person` di `/` dan `/profil`, JSON-LD `Article` di detail artikel.
  - `sitemap.xml` memuat semua halaman publik, ceramah, playlist, dan artikel. `robots.txt` memblokir `/admin`.
  - URL bersih berbasis slug, satu `h1` per halaman, `lang="id"` pada `html`.
- **Keamanan**:
  - Validasi Zod di server untuk semua input (form undangan, newsletter, semua form admin).
  - Sanitasi Markdown artikel sebelum dirender. Prisma mencegah SQL injection lewat query terparameter.
  - Kata sandi pengelola disimpan sebagai hash bcrypt. Sesi memakai cookie `httpOnly` dan `secure` di produksi.
  - Rate limit 5 kiriman per 10 menit per IP dan honeypot pada form undangan dan newsletter.
  - Data pribadi yang disimpan hanya nama, kontak, dan email pengundang atau subscriber, hanya bisa dibaca pengelola.
  - Unggahan diperiksa tipe MIME dan ukuran di server, nama berkas diacak, folder unggahan di luar kode aplikasi.
  - Secret hanya di `.env`, tidak masuk repositori.
- **Performa**:
  - Gambar lewat `next/image` (WebP/AVIF), lazy loading di bawah lipatan.
  - Embed YouTube dimuat setelah klik. Font lewat `next/font`.
  - Halaman publik dirender di server dengan revalidasi saat konten disimpan.
  - Target LCP maksimal 2,5 detik di 4G HP.

---

## 9. Panduan Bahasa, Copywriting, & Data Dummy
*Panduan nada bicara (Tone of Voice) dan contoh data agar prototipe terasa nyata.*
- **Gaya Bahasa**: Ramah, hangat, dan membumi seperti obrolan di serambi masjid. Memakai "Anda" dan "Kami". Salam seperti "Assalamualaikum" boleh dipakai di sapaan beranda. Kalimat pendek, tombol berupa kata kerja.
- **Instruksi Data Dummy**: JANGAN PERNAH MENGGUNAKAN "Lorem Ipsum". Selalu gunakan data dummy berbahasa Indonesia yang relevan dengan konteks aplikasi. Tanggal dummy di seed dibuat relatif terhadap hari ini agar jadwal "Akan Datang" dan "Arsip" selalu terisi. Contoh:
  - **Tagline**: "Dakwah yang dekat, bahasanya sederhana, pintunya terbuka untuk semua."
  - **Jadwal** (`Event`): "Kajian Subuh Keluarga Sakinah", Masjid Al-Hidayah, Boyolali, 14 Juni 2025, 05.00 WIB. "Pengajian Akbar Haul Desa", Lapangan Desa Sukorejo, Kendal, 28 Juni 2025, 19.30 WIB.
  - **Ceramah** (`Sermon`): "Sabar Itu Ada Batasnya? Ini Jawabannya" (kategori Akhlak), "Salat Jamak Saat Perjalanan: Panduan Praktis" (Fiqih), "Bangkit Setelah Gagal Usaha" (Motivasi).
  - **Artikel** (`Article`): "Tiga Adab Bertamu yang Sering Terlupa" (kategori Akhlak, tag: adab, keluarga), "Cara Mengajak Anak ke Masjid Tanpa Dipaksa" (tag: anak, masjid).
  - **Testimoni** (`Testimonial`): "Ceramahnya enak didengar, contohnya dekat dengan kehidupan kami di desa." - Bu Siti Aminah, Jamaah, Klaten.
  - **Undangan** (`Invitation`): Nama "Bapak Slamet Riyadi", kontak "081234567890", tanggal acara 20 Juli 2025, lokasi "Masjid Nurul Huda, Jl. Mawar No. 5, Magelang".
  - **Buku** (`Book`): "Ngaji di Serambi" (2022), kumpulan tulisan dakwah ringan.
  - **Kontak**: email `halo@kyaikampung.id`, WhatsApp `0812-0000-0000` (nomor contoh).

---

## 10. Fondasi Teknis (Untuk Tim Pengembang / Programmer & AI)
*Petunjuk arsitektur teknis spesifik.*
- **Bahasa & Framework**: TypeScript, Next.js 15 (App Router, Server Components, Server Actions) dan React 19.
- **Tampilan Antarmuka (UI)**: Tailwind CSS, shadcn/ui, ikon Lucide, React Hook Form + Zod untuk form, TanStack Table untuk tabel admin, `next-themes` untuk mode gelap, `next-intl` untuk bahasa antarmuka, `react-markdown` dengan `rehype-sanitize` untuk artikel.
- **Autentikasi**: Auth.js v5 (provider Credentials) hanya untuk pengelola, karena cocok dengan Next.js App Router dan tidak butuh layanan luar. Tidak ada login pengunjung.
- **Database**: MariaDB 10.11 dengan Prisma ORM 6 (datasource `provider = "mysql"`, kompatibel dengan MariaDB).
- **Penyimpanan Berkas**: Unggahan disimpan di `UPLOAD_DIR` (folder server). Unggah lewat route handler `POST /api/admin/upload` (wajib sesi), berkas dilayani lewat `GET /uploads/[...path]`.
- **Konfigurasi Konten Statis**: `src/config/site.ts` (tagline, hero, kontak, `socialLinks`) dan `src/config/profil.ts` (isi halaman `/profil`).

### Struktur Skema Database Nyata
```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}

enum GalleryType {
  PHOTO
  VIDEO
}

model Admin {
  id           Int      @id @default(autoincrement())
  name         String   @db.VarChar(80)
  email        String   @unique @db.VarChar(120)
  passwordHash String   @db.VarChar(255)
  createdAt    DateTime @default(now())
}

model SermonCategory {
  id          Int      @id @default(autoincrement())
  name        String   @unique @db.VarChar(60)
  slug        String   @unique @db.VarChar(80)
  description String?  @db.VarChar(300)
  sermons     Sermon[]
  createdAt   DateTime @default(now())
}

model Sermon {
  id           Int            @id @default(autoincrement())
  title        String         @db.VarChar(150)
  slug         String         @unique @db.VarChar(180)
  description  String         @db.Text
  youtubeId    String?        @db.VarChar(11)
  audioPath    String?        @db.VarChar(255)
  materialPath String?        @db.VarChar(255)
  categoryId   Int
  category     SermonCategory @relation(fields: [categoryId], references: [id])
  publishedAt  DateTime
  createdAt    DateTime       @default(now())
  updatedAt    DateTime       @updatedAt

  @@index([categoryId])
  @@index([publishedAt])
}

model Event {
  id          Int      @id @default(autoincrement())
  title       String   @db.VarChar(150)
  startAt     DateTime
  venue       String   @db.VarChar(150)
  city        String   @db.VarChar(80)
  description String?  @db.VarChar(500)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@index([startAt])
}

model ArticleCategory {
  id        Int       @id @default(autoincrement())
  name      String    @unique @db.VarChar(60)
  slug      String    @unique @db.VarChar(80)
  articles  Article[]
  createdAt DateTime  @default(now())
}

model Tag {
  id       Int       @id @default(autoincrement())
  name     String    @unique @db.VarChar(30)
  slug     String    @unique @db.VarChar(40)
  articles Article[]
}

model Article {
  id          Int             @id @default(autoincrement())
  title       String          @db.VarChar(150)
  slug        String          @unique @db.VarChar(180)
  excerpt     String          @db.VarChar(300)
  content     String          @db.LongText
  coverPath   String?         @db.VarChar(255)
  categoryId  Int
  category    ArticleCategory @relation(fields: [categoryId], references: [id])
  tags        Tag[]
  publishedAt DateTime
  createdAt   DateTime        @default(now())
  updatedAt   DateTime        @updatedAt

  @@index([categoryId])
  @@index([publishedAt])
}

model GalleryItem {
  id        Int         @id @default(autoincrement())
  type      GalleryType
  title     String      @db.VarChar(120)
  caption   String?     @db.VarChar(300)
  imagePath String?     @db.VarChar(255)
  youtubeId String?     @db.VarChar(11)
  createdAt DateTime    @default(now())

  @@index([type, createdAt])
}

model Testimonial {
  id        Int      @id @default(autoincrement())
  name      String   @db.VarChar(80)
  origin    String   @db.VarChar(100)
  message   String   @db.VarChar(500)
  createdAt DateTime @default(now())
}

model Book {
  id          Int      @id @default(autoincrement())
  title       String   @db.VarChar(150)
  year        Int?
  description String   @db.VarChar(1000)
  coverPath   String?  @db.VarChar(255)
  createdAt   DateTime @default(now())
}

model Invitation {
  id        Int      @id @default(autoincrement())
  name      String   @db.VarChar(100)
  contact   String   @db.VarChar(20)
  eventDate DateTime @db.Date
  location  String   @db.VarChar(200)
  createdAt DateTime @default(now())
}

model Subscriber {
  id        Int      @id @default(autoincrement())
  email     String   @unique @db.VarChar(120)
  createdAt DateTime @default(now())
}

model LiveStatus {
  id         Int      @id @default(1)
  isLive     Boolean  @default(false)
  title      String?  @db.VarChar(100)
  youtubeUrl String?  @db.VarChar(255)
  updatedAt  DateTime @updatedAt
}
```

### Variabel Lingkungan (`.env.example`)
```env
# Database MariaDB
DATABASE_URL="mysql://kyai_user:ganti_password@localhost:3306/kyai_kampung"

# Auth.js
AUTH_SECRET="isi_dengan_string_acak_minimal_32_karakter"
AUTH_URL="http://localhost:3000"

# Akun pengelola awal (dipakai oleh prisma seed)
ADMIN_EMAIL="admin@kyaikampung.id"
ADMIN_PASSWORD="ganti_kata_sandi_kuat"

# Situs
NEXT_PUBLIC_SITE_URL="http://localhost:3000"

# Folder unggahan gambar, audio, dan PDF
UPLOAD_DIR="./uploads"

# Pelacakan (kosongkan bila belum ada)
NEXT_PUBLIC_GA_ID=""
NEXT_PUBLIC_META_PIXEL_ID=""
```

---

## 11. Tahapan Pengerjaan & Task Breakdown (Actionable Work Breakdown Structure)
*Daftar tugas terstruktur dan terurut (Atomic Tasks) dengan format checklist markdown `- [ ] **Task X.Y**`. Dirancang khusus agar pengguna dapat menginstruksikan AI Coding Assistant (Antigravity, Cursor, Claude Code, Roo Code, dll.) untuk mengeksekusi proyek langkah demi langkah secara terukur, modular, dan bebas dari kehabisan context window.*

### Tahap 1: Fondasi Proyek, UI/UX, & Semua Halaman (Dummy Data)
*Tujuan: Membangun seluruh antarmuka visual secara 100% lengkap dan responsif menggunakan data dummy sebelum menyentuh database.*
- [ ] **Task 1.1 (Foundations & Design System)**: Setup Next.js 15 + TypeScript + Tailwind + shadcn/ui. Pasang token warna brand hue 155 (skala 50-900), netral hangat, font Source Serif 4 dan Inter lewat `next/font`, radius 8/12/16px, `next-themes` untuk mode gelap/terang. Buat `src/config/site.ts` dan `src/config/profil.ts` berisi data dummy Bab 9. Buat berkas dummy TypeScript untuk ceramah, jadwal, artikel, galeri, testimoni, dan buku.
- [ ] **Task 1.2 (Layout Publik)**: Buat Layout Publik: header lengket dengan menu, tombol "Undang Kyai Kampung", lencana LIVE (dummy), sakelar tema, sakelar bahasa, menu sheet mobile, tautan "Lewati ke konten utama". Footer berisi form newsletter (satu kolom email, React Hook Form + Zod, dummy), ikon media sosial, dan kontak.
- [ ] **Task 1.3 (Beranda `/`)**: Hero foto atau video (poster dengan tombol putar), tagline, highlight asimetris: 1 ceramah besar + 2 kecil, 3 jadwal terdekat sebagai daftar, 3 artikel terbaru, 3 testimoni, tautan media sosial. Semua dengan data dummy dan empty state.
- [ ] **Task 1.4 (Profil `/profil`)**: Lima bagian (biografi, perjalanan dakwah, pendidikan, visi misi, nilai-nilai) dari `src/config/profil.ts`, linimasa untuk perjalanan dan pendidikan.
- [ ] **Task 1.5 (Galeri `/galeri`)**: Grid Foto dan grid Video, pratinjau foto dan dialog embed YouTube, paginasi `?halaman=`, 12 item per bagian.
- [ ] **Task 1.6 (Jadwal `/jadwal`)**: Daftar "Akan Datang" dan "Arsip" dengan paginasi arsip 10 per halaman, dummy tanggal relatif hari ini.
- [ ] **Task 1.7 (Ceramah `/ceramah` dan `/ceramah/[slug]`)**: Daftar dengan kolom cari `?q=`, filter tema `?tema=`, paginasi 12. Halaman detail dengan embed YouTube, pemutar audio, dan tombol "Unduh Materi PDF" (tampil bila ada).
- [ ] **Task 1.8 (Playlist `/playlist` dan `/playlist/[slug]`)**: Kartu playlist (nama dan jumlah ceramah) untuk kategori Akhlak, Fiqih, Motivasi, dan daftar ceramah per kategori.
- [ ] **Task 1.9 (Artikel `/artikel` dan `/artikel/[slug]`)**: Daftar 9 per halaman dengan lencana kategori dan tag sebagai tautan filter `?kategori=` dan `?tag=`. Halaman detail merender Markdown.
- [ ] **Task 1.10 (Undang `/undang`)**: Form empat isian (Nama, Kontak, Tanggal, Lokasi) dengan skema Zod Bab 6 fitur G, semua state (loading, error, sukses).
- [ ] **Task 1.11 (Testimoni `/testimoni`)**: Daftar 12 per halaman dengan data dummy.
- [ ] **Task 1.12 (Karya & Buku `/karya-buku`)**: Daftar buku dengan sampul, judul, tahun, deskripsi, dan empty state.
- [ ] **Task 1.13 (Kontak `/kontak`)**: Alamat, WhatsApp, email, ikon media sosial, tautan ke `/undang`.
- [ ] **Task 1.14 (Layout Admin dan Login)**: Layout Admin (sidebar, header, sheet mobile) dan halaman `/admin/login` dengan form email dan kata sandi.
- [ ] **Task 1.15 (Halaman Admin dengan Dummy)**: Buat tabel TanStack Table (urut kolom, paginasi 10) dan form (React Hook Form + Zod) untuk `/admin/jadwal`, `/admin/ceramah`, `/admin/kategori-ceramah`, `/admin/artikel`, `/admin/kategori-artikel`, `/admin/galeri`, `/admin/testimoni`, `/admin/buku`. Halaman baca saja `/admin/undangan` dan `/admin/subscriber`. Halaman `/admin/live` dengan form saklar dan URL YouTube. Semua dummy, dialog konfirmasi hapus.

### Tahap 2: Database, Backend, & Logika Fitur
*Tujuan: Menghidupkan semua fitur dengan MariaDB lewat Prisma, sesuai skema di Bab 10.*
- [ ] **Task 2.1 (Skema dan Seed)**: Pasang Prisma, salin skema Bab 10, jalankan migrasi ke MariaDB. Seed: akun `Admin` dari `ADMIN_EMAIL` dan `ADMIN_PASSWORD` (hash bcrypt), tiga `SermonCategory` (Akhlak, Fiqih, Motivasi), satu baris `LiveStatus` (`id` = 1, `isLive` false), serta data contoh dari Bab 9.
- [ ] **Task 2.2 (Autentikasi Pengelola)**: Auth.js v5 Credentials, middleware yang melindungi `/admin/*` (kecuali `/admin/login`) dan semua aksi tulis, tombol Keluar.
- [ ] **Task 2.3 (Unggah Berkas)**: Route handler `POST /api/admin/upload` dan `GET /uploads/[...path]` dengan batas JPG/PNG/WebP 3 MB, PDF 10 MB, audio MP3/M4A 50 MB, nama acak, pemeriksaan MIME, penghapusan berkas saat baris dihapus.
- [ ] **Task 2.4 (Admin Jadwal dan Ceramah)**: CRUD tabel `Event`, `Sermon`, dan `SermonCategory` di `/admin/jadwal`, `/admin/ceramah`, `/admin/kategori-ceramah`. Ekstraksi `youtubeId` dari URL, aturan minimal satu media, pembuatan slug unik, larangan hapus kategori yang masih dipakai.
- [ ] **Task 2.5 (Admin Artikel, Galeri, Testimoni, Buku)**: CRUD tabel `Article`, `ArticleCategory`, `Tag`, `GalleryItem`, `Testimonial`, `Book` di `/admin/artikel`, `/admin/kategori-artikel`, `/admin/galeri`, `/admin/testimoni`, `/admin/buku`. Input tag maksimal 5 per artikel, sanitasi Markdown.
- [ ] **Task 2.6 (Data Publik Terhubung)**: Ganti data dummy dengan query Prisma di `/`, `/profil`, `/galeri`, `/jadwal` (pemisahan Akan Datang dan Arsip berdasarkan 00.00 WIB), `/ceramah`, `/ceramah/[slug]`, `/playlist`, `/playlist/[slug]`, `/artikel`, `/artikel/[slug]`, `/testimoni`, `/karya-buku`. Sembunyikan menu "Karya & Buku" bila tabel `Book` kosong.
- [ ] **Task 2.7 (Pencarian dan Filter Ceramah)**: Pencarian `?q=` (minimal 2 karakter, judul, deskripsi, nama kategori) dan filter `?tema=` di `/ceramah`, paginasi 12.
- [ ] **Task 2.8 (Form Undangan dan Newsletter)**: Server Action simpan ke `Invitation` (`/undang`) dan `Subscriber` (footer), validasi Zod di server, rate limit 5 per 10 menit per IP, honeypot, tampilan di `/admin/undangan` dan `/admin/subscriber`.
- [ ] **Task 2.9 (Indikator Live)**: Server Action ubah `LiveStatus` di `/admin/live` dan lencana LIVE di header yang membaca tabel tersebut.
- [ ] **Task 2.10 (Bahasa Antarmuka)**: Pasang `next-intl` dengan `messages/id.json` dan `messages/en.json`, cookie `locale`, pindahkan semua teks antarmuka tetap ke berkas pesan. Konten tidak diterjemahkan.
- [ ] **Task 2.11 (SEO dan Schema Markup)**: `generateMetadata` per halaman, Open Graph, JSON-LD `Person` di `/` dan `/profil`, JSON-LD `Article` di `/artikel/[slug]`, `sitemap.xml`, `robots.txt`, `noindex` di `/admin/*`.
- [ ] **Task 2.12 (PWA)**: `manifest.ts`, ikon 192/512 termasuk maskable, service worker untuk berkas statis.

### Tahap 3: Integrasi, Uji, & Deploy
*Tujuan: Memasang pelacakan dan integrasi yang diminta, menguji semua alur, dan merilis.*
- [ ] **Task 3.1 (Integrasi Pelacakan dan Media)**: Pasang Google Analytics (`NEXT_PUBLIC_GA_ID`) dan Meta Pixel (`NEXT_PUBLIC_META_PIXEL_ID`) di halaman publik dengan `next/script`, tidak di `/admin/*`. Kirim peristiwa `invitation_submit` dan `newsletter_subscribe`. Pastikan embed `youtube-nocookie.com` dan tautan media sosial berfungsi.
- [ ] **Task 3.2 (Uji Alur & Perbaikan)**: Uji satu per satu setiap fitur di Bab 2 "Yang Dikerjakan": 26 butir, termasuk mobile 360px, mode gelap, sakelar bahasa, keyboard dan pembaca layar, LCP dan CLS (Lighthouse), serta perbaikan error dan tampilan responsif.
- [ ] **Task 3.3 (Build & Deploy)**: Jalankan `prisma migrate deploy`, seed, `next build`, dan deploy ke VPS atau hosting Node.js dengan MariaDB. Atur variabel `.env` produksi dan folder `UPLOAD_DIR` yang persisten.

---

## 12. Master Starter Prompt (Siap Coding untuk AI Agent)
*Salin prompt di bawah ini ke AI Coding Assistant (Google Antigravity / Cursor / Claude Code / GitHub Copilot / Roo Code / dll.) untuk memulai pengerjaan:*

```markdown
Halo! Kamu berperan sebagai Senior Fullstack Architect dan Lead Developer.
Saya ingin membangun aplikasi "Kyai Kampung" berdasarkan dokumen PRD ini.

Silakan baca file @PRD.md

ATURAN EKSEKUSI (WAJIB DIPATUHI):
1. Kerjakan per FASE (Tahap 1, Tahap 2, Tahap 3 di Bab 11). Selesaikan satu Fase secara tuntas dalam satu putaran, mulai dari task pertama hingga task terakhir di Fase itu, tanpa meminta konfirmasi di antara task.
2. Setelah satu Fase selesai, BERHENTI. Laporkan apa yang sudah dikerjakan (daftar task, berkas utama, cara menjalankan dan memeriksa hasilnya), lalu TUNGGU instruksi konfirmasi saya sebelum memulai Fase berikutnya.
3. Di Tahap 1 buat UI/UX penuh dan responsif untuk SEMUA halaman di Bab 3 (publik dan admin) dengan data dummy. DILARANG membuat halaman placeholder atau "sedang dalam pengembangan".
4. Jangan menambah fitur, halaman, tombol, atau filter yang tidak ada di PRD. Patuhi aturan validasi, angka, nama tabel, dan rute persis seperti di Bab 6, Bab 3, dan Bab 10.
5. Selalu patuhi Tech Stack (Next.js 15, Prisma, MariaDB, shadcn/ui, React Hook Form + Zod, TanStack Table), skema database, dan Pedoman UI/UX Design System yang tertulis di PRD. Hindari semua larangan UI di Bab 4.

Jika kamu sudah membaca dan memahami PRD, berikan ringkasan singkat pemahamanmu, lalu tanyakan kesiapan saya untuk memulai Tahap 1 (Task 1.1 sampai Task 1.15).
```