export interface DummySermonCategory {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  createdAt: string;
}

export interface DummySermon {
  id: number;
  title: string;
  slug: string;
  description: string;
  youtubeId: string | null;
  audioPath: string | null;
  materialPath: string | null;
  categoryId: number;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface DummyEvent {
  id: number;
  title: string;
  startAt: string;
  venue: string;
  city: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface DummyArticleCategory {
  id: number;
  name: string;
  slug: string;
  createdAt: string;
}

export interface DummyTag {
  id: number;
  name: string;
  slug: string;
}

export interface DummyArticle {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverPath: string | null;
  categoryId: number;
  tagIds: number[];
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface DummyGalleryItem {
  id: number;
  type: "PHOTO" | "VIDEO";
  title: string;
  caption: string | null;
  imagePath: string | null;
  youtubeId: string | null;
  createdAt: string;
}

export interface DummyTestimonial {
  id: number;
  name: string;
  origin: string;
  message: string;
  createdAt: string;
}

export interface DummyBook {
  id: number;
  title: string;
  year: number | null;
  description: string;
  coverPath: string | null;
  createdAt: string;
}

export interface DummyInvitation {
  id: number;
  name: string;
  contact: string;
  eventDate: string;
  location: string;
  createdAt: string;
}

export interface DummySubscriber {
  id: number;
  email: string;
  createdAt: string;
}

export interface DummyLiveStatus {
  id: number;
  isLive: boolean;
  title: string | null;
  youtubeUrl: string | null;
  updatedAt: string;
}

/**
 * Generates an ISO timestamp offset by N days from today at a fixed WIB hour.
 */
function wibRelativeIso(dayOffset: number, hourWib: number, minuteWib = 0): string {
  const now = new Date();
  const wibShiftMs = 7 * 60 * 60 * 1000;
  const shifted = new Date(now.getTime() + wibShiftMs);
  const utcAtWibTime =
    Date.UTC(
      shifted.getUTCFullYear(),
      shifted.getUTCMonth(),
      shifted.getUTCDate() + dayOffset,
      hourWib,
      minuteWib,
      0,
      0
    ) - wibShiftMs;
  return new Date(utcAtWibTime).toISOString();
}

function wibDateOnlyRelative(dayOffset: number): string {
  return wibRelativeIso(dayOffset, 9, 0).slice(0, 10);
}

export const dummySermonCategories: DummySermonCategory[] = [
  {
    id: 1,
    name: "Akhlak",
    slug: "akhlak",
    description:
      "Kajian budi pekerti, kesabaran, adab bertetangga, dan ketenangan hati dalam kehidupan harian.",
    createdAt: "2025-01-10T02:00:00.000Z",
  },
  {
    id: 2,
    name: "Fiqih",
    slug: "fiqih",
    description:
      "Tuntunan praktis ibadah harian, salat, puasa, zakat, dan muamalah yang sering ditanyakan jamaah.",
    createdAt: "2025-01-11T02:00:00.000Z",
  },
  {
    id: 3,
    name: "Motivasi",
    slug: "motivasi",
    description:
      "Penguatan jiwa dan semangat ikhtiar saat menghadapi ujian ekonomi, pekerjaan, maupun keluarga.",
    createdAt: "2025-01-12T02:00:00.000Z",
  },
];

export const dummySermons: DummySermon[] = [
  {
    id: 1,
    title: "Sabar Itu Ada Batasnya? Ini Jawabannya",
    slug: "sabar-itu-ada-batasnya-ini-jawabannya",
    description:
      "Sering kita mendengar kalimat sabar ada batasnya ketika seseorang merasa lelah menghadapi ujian keluarga atau pekerjaan. Dalam kajian serambi ini, kita menelaah kembali makna sabar dalam Al-Quran, batas antara bersabar dan bersikap tegas, serta langkah praktis menenangkan hati saat emosi memuncak.",
    youtubeId: "dQw4w9WgXcQ",
    audioPath: "/samples/ceramah-contoh.wav",
    materialPath: "/samples/materi-kajian-contoh.pdf",
    categoryId: 1,
    publishedAt: wibRelativeIso(-2, 7, 0),
    createdAt: wibRelativeIso(-2, 7, 0),
    updatedAt: wibRelativeIso(-2, 7, 0),
  },
  {
    id: 2,
    title: "Salat Jamak Saat Perjalanan: Panduan Praktis",
    slug: "salat-jamak-saat-perjalanan-panduan-praktis",
    description:
      "Banyak jamaah masih ragu ketika hendak menunaikan salat jamak dan qasar saat safar atau mudik bersama keluarga. Kajian fiqih praktis ini membahas syarat jarak minimal, pilihan jamak taqdim dan takhir, serta contoh niat dan pelaksanaan di rest area atau perjalanan kereta.",
    youtubeId: "aqz-KE-bpKQ",
    audioPath: null,
    materialPath: "/samples/materi-kajian-contoh.pdf",
    categoryId: 2,
    publishedAt: wibRelativeIso(-5, 19, 30),
    createdAt: wibRelativeIso(-5, 19, 30),
    updatedAt: wibRelativeIso(-5, 19, 30),
  },
  {
    id: 3,
    title: "Bangkit Setelah Gagal Usaha",
    slug: "bangkit-setelah-gagal-usaha",
    description:
      "Kegagalan usaha dan sempitnya rezeki sering membuat seseorang kehilangan arah dan merasa sendiri. Ceramah ini mengajak jamaah menata ulang niat ikhtiar, membedakan nilai diri dari hasil materi, dan menyambung kembali ikhtiar dengan doa serta silaturahmi.",
    youtubeId: null,
    audioPath: "/samples/ceramah-contoh.wav",
    materialPath: null,
    categoryId: 3,
    publishedAt: wibRelativeIso(-9, 6, 0),
    createdAt: wibRelativeIso(-9, 6, 0),
    updatedAt: wibRelativeIso(-9, 6, 0),
  },
  {
    id: 4,
    title: "Menjaga Lisan di Era Grup Percakapan",
    slug: "menjaga-lisan-di-era-grup-percakapan",
    description:
      "Dahulu menjaga lisan berarti berhati-hati dalam ucapan langsung, kini jari yang mengetik di grup kampung dan keluarga pun menjadi bagian dari lisan kita. Simak pengingat adab bermedia sosial agar silaturahmi warga tetap rukun.",
    youtubeId: "jNQXAC9IVRw",
    audioPath: "/samples/ceramah-contoh.wav",
    materialPath: null,
    categoryId: 1,
    publishedAt: wibRelativeIso(-14, 20, 0),
    createdAt: wibRelativeIso(-14, 20, 0),
    updatedAt: wibRelativeIso(-14, 20, 0),
  },
  {
    id: 5,
    title: "Wudhu Sempurna di Musim Hujan dan Dingin",
    slug: "wudhu-sempurna-di-musim-hujan-dan-dingin",
    description:
      "Pembahasan rukun dan sunnah wudhu beserta keringanan yang diajarkan Rasulullah saw bagi lansia atau jamaah yang sedang sakit agar ibadah tetap terjaga tanpa memberatkan.",
    youtubeId: "M7lc1UVf-VE",
    audioPath: null,
    materialPath: "/samples/materi-kajian-contoh.pdf",
    categoryId: 2,
    publishedAt: wibRelativeIso(-20, 5, 30),
    createdAt: wibRelativeIso(-20, 5, 30),
    updatedAt: wibRelativeIso(-20, 5, 30),
  },
  {
    id: 6,
    title: "Ketika Doa Terasa Lama Terkabul",
    slug: "ketika-doa-terasa-lama-terkabul",
    description:
      "Renungan tentang adab berdoa, tanda kasih sayang Allah dalam menunda atau mengganti permintaan hamba, serta cara merawat harapan di tengah penantian panjang.",
    youtubeId: null,
    audioPath: "/samples/ceramah-contoh.wav",
    materialPath: null,
    categoryId: 3,
    publishedAt: wibRelativeIso(-27, 18, 30),
    createdAt: wibRelativeIso(-27, 18, 30),
    updatedAt: wibRelativeIso(-27, 18, 30),
  },
  {
    id: 7,
    title: "Berbakti Kepada Orang Tua yang Sudah Sepuh",
    slug: "berbakti-kepada-orang-tua-yang-sudah-sepuh",
    description:
      "Merawat orang tua di usia senja membutuhkan kesabaran ekstra dan kelembutan tutur kata. Kajian ini mengulas contoh nyata pelayanan anak kepada ibu bapak di lingkungan rumah tangga.",
    youtubeId: "ysz5S6PUM-U",
    audioPath: "/samples/ceramah-contoh.wav",
    materialPath: null,
    categoryId: 1,
    publishedAt: wibRelativeIso(-33, 6, 30),
    createdAt: wibRelativeIso(-33, 6, 30),
    updatedAt: wibRelativeIso(-33, 6, 30),
  },
  {
    id: 8,
    title: "Zakat Penghasilan dan Sedekah Harian Warga",
    slug: "zakat-penghasilan-dan-sedekah-harian-warga",
    description:
      "Penjelasan sederhana mengenai nisab zakat harta, perbedaan zakat wajib dan infak sunnah, serta prioritas penyaluran kepada tetangga terdekat yang membutuhkan.",
    youtubeId: "E7wJTI-1dvQ",
    audioPath: null,
    materialPath: "/samples/materi-kajian-contoh.pdf",
    categoryId: 2,
    publishedAt: wibRelativeIso(-40, 19, 30),
    createdAt: wibRelativeIso(-40, 19, 30),
    updatedAt: wibRelativeIso(-40, 19, 30),
  },
  {
    id: 9,
    title: "Membangun Ketahanan Mental Anak Muda Kampung",
    slug: "membangun-ketahanan-mental-anak-muda-kampung",
    description:
      "Dialog santai bersama remaja masjid tentang tekanan membandingkan diri dengan orang lain, menjaga salat lima waktu, dan menata langkah masa depan dengan tenang.",
    youtubeId: "ScMzIvxBSi4",
    audioPath: null,
    materialPath: null,
    categoryId: 3,
    publishedAt: wibRelativeIso(-48, 20, 0),
    createdAt: wibRelativeIso(-48, 20, 0),
    updatedAt: wibRelativeIso(-48, 20, 0),
  },
  {
    id: 10,
    title: "Adab Meminjam dan Mengembalikan Utang",
    slug: "adab-meminjam-dan-mengembalikan-utang",
    description:
      "Sering kali persaudaraan antar tetangga merenggang karena urusan utang piutang yang tidak dicatat dan tidak dikomunikasikan. Mari belajar tuntunan Islam tentang amanah pencatatan.",
    youtubeId: null,
    audioPath: "/samples/ceramah-contoh.wav",
    materialPath: null,
    categoryId: 1,
    publishedAt: wibRelativeIso(-55, 5, 45),
    createdAt: wibRelativeIso(-55, 5, 45),
    updatedAt: wibRelativeIso(-55, 5, 45),
  },
  {
    id: 11,
    title: "Salat Berjamaah bagi Pekerja dan Petani",
    slug: "salat-berjamaah-bagi-pekerja-dan-petani",
    description:
      "Bagaimana menjaga waktu salat di tengah jadwal kerja sawah, pasar, atau pabrik? Kajian fiqih ini membahas keutamaan jamaah di masjid maupun bersama rekan kerja.",
    youtubeId: "oUFJJNQGwhk",
    audioPath: null,
    materialPath: null,
    categoryId: 2,
    publishedAt: wibRelativeIso(-63, 19, 15),
    createdAt: wibRelativeIso(-63, 19, 15),
    updatedAt: wibRelativeIso(-63, 19, 15),
  },
  {
    id: 12,
    title: "Qanaah: Merasa Cukup Tanpa Berhenti Berusaha",
    slug: "qanaah-merasa-cukup-tanpa-berhenti-berusaha",
    description:
      "Qanaah bukan berarti pasrah tanpa kerja keras, melainkan kelapangan dada menerima bagian rezeki sambil terus memperbaiki usaha setiap hari.",
    youtubeId: "tgbNymZ7vqY",
    audioPath: "/samples/ceramah-contoh.wav",
    materialPath: null,
    categoryId: 3,
    publishedAt: wibRelativeIso(-71, 6, 0),
    createdAt: wibRelativeIso(-71, 6, 0),
    updatedAt: wibRelativeIso(-71, 6, 0),
  },
  {
    id: 13,
    title: "Menghargai Jasa Tetangga dalam Kehidupan Desa",
    slug: "menghargai-jasa-tetangga-dalam-kehidupan-desa",
    description:
      "Tetangga adalah keluarga terdekat saat kita tertimpa musibah maupun saat menggelar hajatan. Ceramah ini mengajak menghidupkan kembali tradisi saling menengok.",
    youtubeId: "kJQP7kiw5Fk",
    audioPath: null,
    materialPath: null,
    categoryId: 1,
    publishedAt: wibRelativeIso(-80, 19, 30),
    createdAt: wibRelativeIso(-80, 19, 30),
    updatedAt: wibRelativeIso(-80, 19, 30),
  },
  {
    id: 14,
    title: "Tanya Jawab Seputar Mandi Wajib dan Kebersihan",
    slug: "tanya-jawab-seputar-mandi-wajib-dan-kebersihan",
    description:
      "Penjelasan runtut dan santun mengenai tata cara bersuci dari hadas besar sesuai tuntunan fikih dasar yang mudah dipahami.",
    youtubeId: null,
    audioPath: "/samples/ceramah-contoh.wav",
    materialPath: "/samples/materi-kajian-contoh.pdf",
    categoryId: 2,
    publishedAt: wibRelativeIso(-88, 7, 0),
    createdAt: wibRelativeIso(-88, 7, 0),
    updatedAt: wibRelativeIso(-88, 7, 0),
  },
  {
    id: 15,
    title: "Menata Hati Menyambut Pagi dengan Syukur",
    slug: "menata-hati-menyambut-pagi-dengan-syukur",
    description:
      "Zikir pagi dan kebiasaan sederhana selepas Subuh yang membantu menjaga kejernihan pikiran sebelum berangkat mencari nafkah.",
    youtubeId: "3JZ_D3ELwOQ",
    audioPath: "/samples/ceramah-contoh.wav",
    materialPath: null,
    categoryId: 3,
    publishedAt: wibRelativeIso(-96, 5, 30),
    createdAt: wibRelativeIso(-96, 5, 30),
    updatedAt: wibRelativeIso(-96, 5, 30),
  },
];

export const dummyEvents: DummyEvent[] = [
  // Upcoming events (relative to today in WIB)
  {
    id: 1,
    title: "Kajian Subuh Keluarga Sakinah",
    startAt: wibRelativeIso(3, 5, 0),
    venue: "Masjid Al-Hidayah",
    city: "Boyolali",
    description:
      "Kajian rutin Subuh membahas komunikasi hangat antara suami, istri, dan anak di rumah.",
    createdAt: wibRelativeIso(-10, 8, 0),
    updatedAt: wibRelativeIso(-10, 8, 0),
  },
  {
    id: 2,
    title: "Pengajian Akbar Haul Desa",
    startAt: wibRelativeIso(9, 19, 30),
    venue: "Lapangan Desa Sukorejo",
    city: "Kendal",
    description:
      "Pengajian umum malam hari terbuka untuk seluruh warga bersama majelis taklim desa.",
    createdAt: wibRelativeIso(-9, 8, 0),
    updatedAt: wibRelativeIso(-9, 8, 0),
  },
  {
    id: 3,
    title: "Majelis Ahad Pagi Adab Bertetangga",
    startAt: wibRelativeIso(14, 6, 30),
    venue: "Masjid Baiturrahman",
    city: "Klaten",
    description: "Kajian Ahad pagi dilanjutkan sarapan bersama di serambi masjid.",
    createdAt: wibRelativeIso(-7, 8, 0),
    updatedAt: wibRelativeIso(-7, 8, 0),
  },
  {
    id: 4,
    title: "Ngaji Bareng Pemuda Masjid",
    startAt: wibRelativeIso(21, 19, 45),
    venue: "Mushola Al-Ikhlas Kauman",
    city: "Sleman",
    description:
      "Dialog santai seputar tantangan generasi muda, etika bekerja, dan menjaga ibadah.",
    createdAt: wibRelativeIso(-4, 8, 0),
    updatedAt: wibRelativeIso(-4, 8, 0),
  },
  {
    id: 5,
    title: "Kajian Muslimah Menata Hati di Rumah",
    startAt: wibRelativeIso(28, 9, 0),
    venue: "Masjid Nurul Iman",
    city: "Magelang",
    description: "Pengajian pagi bersama ibu-ibu majelis taklim kecamatan.",
    createdAt: wibRelativeIso(-2, 8, 0),
    updatedAt: wibRelativeIso(-2, 8, 0),
  },
  // Archive events (13 items to verify 10-per-page pagination)
  {
    id: 6,
    title: "Kajian Malam Jumat Kitab Adab",
    startAt: wibRelativeIso(-4, 19, 30),
    venue: "Masjid Agung Al-Aqsha",
    city: "Klaten",
    description: "Pembahasan bab memuliakan tamu dan menjaga silaturahmi keluarga.",
    createdAt: wibRelativeIso(-20, 8, 0),
    updatedAt: wibRelativeIso(-20, 8, 0),
  },
  {
    id: 7,
    title: "Pengajian Rutin Selapanan",
    startAt: wibRelativeIso(-10, 20, 0),
    venue: "Masjid Darussalam",
    city: "Sukoharjo",
    description: "Pengajian malam selapanan bersama jamaah dusun.",
    createdAt: wibRelativeIso(-25, 8, 0),
    updatedAt: wibRelativeIso(-25, 8, 0),
  },
  {
    id: 8,
    title: "Kajian Subuh Fiqih Keseharian",
    startAt: wibRelativeIso(-17, 5, 0),
    venue: "Masjid At-Taqwa",
    city: "Karanganyar",
    description: "Tanya jawab seputar tata cara salat dan bersuci.",
    createdAt: wibRelativeIso(-30, 8, 0),
    updatedAt: wibRelativeIso(-30, 8, 0),
  },
  {
    id: 9,
    title: "Silaturahmi Warga dan Tausiyah",
    startAt: wibRelativeIso(-24, 19, 30),
    venue: "Balai Dusun Kemuning",
    city: "Sragen",
    description: "Acara syukuran panen warga sekaligus tausiyah kebersamaan.",
    createdAt: wibRelativeIso(-35, 8, 0),
    updatedAt: wibRelativeIso(-35, 8, 0),
  },
  {
    id: 10,
    title: "Pengajian Sabtu Pagi Lansia",
    startAt: wibRelativeIso(-31, 6, 30),
    venue: "Masjid Jami Al-Mujahidin",
    city: "Yogyakarta",
    description: "Kajian ringan khusus jamaah sepuh tentang ketenangan jiwa.",
    createdAt: wibRelativeIso(-40, 8, 0),
    updatedAt: wibRelativeIso(-40, 8, 0),
  },
  {
    id: 11,
    title: "Kajian Sore Karyawan dan Pedagang",
    startAt: wibRelativeIso(-39, 16, 0),
    venue: "Mushola Pasar Baru",
    city: "Solo",
    description: "Pembahasan keberkahan rezeki dan kejujuran dalam berdagang.",
    createdAt: wibRelativeIso(-45, 8, 0),
    updatedAt: wibRelativeIso(-45, 8, 0),
  },
  {
    id: 12,
    title: "Tabligh Ukhuwah Antar Kampung",
    startAt: wibRelativeIso(-46, 19, 30),
    venue: "Lapangan Kelurahan Banyuanyar",
    city: "Surakarta",
    description: "Pengajian persaudaraan warga lintas RW.",
    createdAt: wibRelativeIso(-50, 8, 0),
    updatedAt: wibRelativeIso(-50, 8, 0),
  },
  {
    id: 13,
    title: "Kajian Dhuha Majelis Taklim An-Nisa",
    startAt: wibRelativeIso(-53, 8, 30),
    venue: "Masjid Al-Falah",
    city: "Bantul",
    description: "Mendidik anak mencintai masjid tanpa paksaan.",
    createdAt: wibRelativeIso(-60, 8, 0),
    updatedAt: wibRelativeIso(-60, 8, 0),
  },
  {
    id: 14,
    title: "Pengajian Malam Ahad Legi",
    startAt: wibRelativeIso(-61, 20, 0),
    venue: "Masjid Al-Muttaqin",
    city: "Wonogiri",
    description: "Kajian rutin bulan berjalan bersama tokoh masyarakat.",
    createdAt: wibRelativeIso(-65, 8, 0),
    updatedAt: wibRelativeIso(-65, 8, 0),
  },
  {
    id: 15,
    title: "Kajian Subuh Menjaga Amanah",
    startAt: wibRelativeIso(-69, 5, 15),
    venue: "Masjid Al-Karim",
    city: "Salatiga",
    description: null,
    createdAt: wibRelativeIso(-74, 8, 0),
    updatedAt: wibRelativeIso(-74, 8, 0),
  },
  {
    id: 16,
    title: "Sarasehan Dakwah Pemuda Desa",
    startAt: wibRelativeIso(-77, 19, 30),
    venue: "Pendopo Masjid Baitul Makmur",
    city: "Temanggung",
    description: "Berbagi pengalaman mengelola kegiatan remaja masjid.",
    createdAt: wibRelativeIso(-82, 8, 0),
    updatedAt: wibRelativeIso(-82, 8, 0),
  },
  {
    id: 17,
    title: "Kajian Pagi Keluarga Harmonis",
    startAt: wibRelativeIso(-85, 7, 0),
    venue: "Masjid Al-Mubarok",
    city: "Purworejo",
    description: null,
    createdAt: wibRelativeIso(-90, 8, 0),
    updatedAt: wibRelativeIso(-90, 8, 0),
  },
  {
    id: 18,
    title: "Pengajian Umum Awal Tahun",
    startAt: wibRelativeIso(-93, 19, 30),
    venue: "Masjid Raya Kauman",
    city: "Semarang",
    description: "Refleksi amal dan tekad kebaikan di tahun baru.",
    createdAt: wibRelativeIso(-98, 8, 0),
    updatedAt: wibRelativeIso(-98, 8, 0),
  },
];

export const dummyArticleCategories: DummyArticleCategory[] = [
  { id: 1, name: "Akhlak", slug: "akhlak", createdAt: "2025-01-05T02:00:00.000Z" },
  { id: 2, name: "Keluarga", slug: "keluarga", createdAt: "2025-01-06T02:00:00.000Z" },
  { id: 3, name: "Ibadah", slug: "ibadah", createdAt: "2025-01-07T02:00:00.000Z" },
  { id: 4, name: "Sosial", slug: "sosial", createdAt: "2025-01-08T02:00:00.000Z" },
];

export const dummyTags: DummyTag[] = [
  { id: 1, name: "adab", slug: "adab" },
  { id: 2, name: "keluarga", slug: "keluarga" },
  { id: 3, name: "anak", slug: "anak" },
  { id: 4, name: "masjid", slug: "masjid" },
  { id: 5, name: "tetangga", slug: "tetangga" },
  { id: 6, name: "sedekah", slug: "sedekah" },
  { id: 7, name: "doa", slug: "doa" },
];

export const dummyArticles: DummyArticle[] = [
  {
    id: 1,
    title: "Tiga Adab Bertamu yang Sering Terlupa",
    slug: "tiga-adab-bertamu-yang-sering-terlupa",
    excerpt:
      "Bertamu bukan sekadar singgah dan berbincang, melainkan ibadah penyambung silaturahmi yang dijaga adabnya.",
    content: `Bertamu adalah kebiasaan mulia di kampung kita. Namun di tengah kesibukan hari ini, ada beberapa adab sederhana yang kadang terlewat tanpa sengaja.

### 1. Memberi Kabar Sebelum Datang

Menghubungi tuan rumah terlebih dahulu membantu menjaga kenyamanan bersama. Tuan rumah bisa menyiapkan waktu dengan tenang tanpa merasa tergesa-gesa.

### 2. Menjaga Pandangan dan Waktu Singgah

Saat pintu terbuka, duduklah di tempat yang diarahkan tuan rumah dan pilihlah waktu berkunjung yang tidak bertepatan dengan jam istirahat keluarga.

> Kemuliaan bertamu tumbuh ketika tamu dan tuan rumah sama-sama saling menjaga kelapangan hati.

### 3. Mendoakan Kebaikan Tuan Rumah

Sebelum berpamitan, ucapkan terima kasih dan panjatkan doa kebaikan atas hidangan serta penerimaan yang hangat. Kebiasaan kecil ini meninggalkan kesan damai yang lama diingat.`,
    coverPath: "/images/artikel-adab-bertamu.jpg",
    categoryId: 1,
    tagIds: [1, 2],
    publishedAt: wibRelativeIso(-3, 8, 0),
    createdAt: wibRelativeIso(-3, 8, 0),
    updatedAt: wibRelativeIso(-3, 8, 0),
  },
  {
    id: 2,
    title: "Cara Mengajak Anak ke Masjid Tanpa Dipaksa",
    slug: "cara-mengajak-anak-ke-masjid-tanpa-dipaksa",
    excerpt:
      "Mengenalkan masjid kepada anak dimulai dari suasana ramah dan pengalaman yang membuat hati mereka rindu kembali.",
    content: `Banyak orang tua ingin anaknya rajin ke masjid sejak kecil, tetapi keliru memilih cara sehingga anak justru merasa tegang setiap kali diajak pergi salat berjamaah.

### Mulailah dari Keteladanan yang Tenang

Anak lebih banyak meniru daripada mendengar ceramah panjang. Ketika melihat ayah dan ibu bersiap ke masjid dengan wajah gembira, rasa ingin tahu anak tumbuh secara alami.

### Pilih Waktu yang Ramah Anak

Ajaklah anak pada waktu salat yang suasananya lebih longgar, misalnya Maghrib atau kajian singkat akhir pekan. Jelaskan dengan lembut adab di dalam masjid tanpa membentak saat mereka masih belajar tenang.

- Berikan pujian tulus setelah anak selesai ikut salat bersama.
- Kenalkan anak dengan pengurus masjid dan teman sebayanya.
- Jadikan perjalanan pulang dari masjid sebagai waktu mengobrol santai.`,
    coverPath: "/images/galeri-kajian-subuh.jpg",
    categoryId: 2,
    tagIds: [3, 4, 2],
    publishedAt: wibRelativeIso(-6, 9, 0),
    createdAt: wibRelativeIso(-6, 9, 0),
    updatedAt: wibRelativeIso(-6, 9, 0),
  },
  {
    id: 3,
    title: "Menghidupkan Serambi Masjid sebagai Ruang Teduh Warga",
    slug: "menghidupkan-serambi-masjid-sebagai-ruang-teduh-warga",
    excerpt:
      "Serambi masjid kampung memiliki peran istimewa tempat jamaah duduk bersama selepas salat untuk saling menyapa.",
    content: `Serambi masjid di desa-desa Nusantara bukan hanya ruang tambahan di luar tempat sujud. Di serambi itulah warga saling bertukar kabar, menanyakan kesehatan tetangga yang sepuh, dan merencanakan kerja bakti kampung.

### Masjid yang Mudah Diakses Semua Kalangan

Ketika serambi dijaga tetap bersih, terang, dan ramah kepada musafir atau pekerja yang ingin beristirahat sejenak, masjid kembali menjadi pusat ketenangan masyarakat.

### Obrolan Ringan yang Menumbuhkan Ukhuwah

Tidak semua kebaikan harus dimulai dari acara besar. Secangkir teh hangat selepas kajian Subuh sering kali lebih efektif mencairkan kesalahpahaman antar warga.`,
    coverPath: "/images/hero-serambi.jpg",
    categoryId: 4,
    tagIds: [4, 5],
    publishedAt: wibRelativeIso(-11, 7, 30),
    createdAt: wibRelativeIso(-11, 7, 30),
    updatedAt: wibRelativeIso(-11, 7, 30),
  },
  {
    id: 4,
    title: "Kunci Khusyuk Salat di Tengah Pikiran yang Ramai",
    slug: "kunci-khusyuk-salat-di-tengah-pikiran-yang-ramai",
    excerpt:
      "Pikiran tentang pekerjaan dan rumah sering muncul saat takbir. Bagaimana cara melatih hati tetap hadir?",
    content: `Khusyuk bukanlah keadaan di mana pikiran kosong sama sekali tanpa gangguan, melainkan kesungguhan hati untuk kembali mengingat Allah setiap kali pikiran mulai melantur.

### Persiapan Sebelum Takbir

Memberi jeda dua menit setelah wudhu sebelum berdiri salat membantu menurunkan ketegangan tubuh. Letakkan ponsel dalam mode senyap jauh dari sajadah.

### Pahami Bacaan Pendek Sehari-hari

Mulailah dengan memahami arti bacaan Al-Fatihah dan doa rukuk serta sujud. Pemahaman makna membuat bacaan terasa seperti dialog tulus, bukan hafalan tergesa-gesa.`,
    coverPath: null,
    categoryId: 3,
    tagIds: [7],
    publishedAt: wibRelativeIso(-16, 6, 0),
    createdAt: wibRelativeIso(-16, 6, 0),
    updatedAt: wibRelativeIso(-16, 6, 0),
  },
  {
    id: 5,
    title: "Sedekah Subuh dari Dapur Sederhana",
    slug: "sedekah-subuh-dari-dapur-sederhana",
    excerpt:
      "Berbagi kebaikan tidak harus menunggu kaya raya. Kebiasaan kecil dari dapur rumah dapat menguatkan ikatan tetangga.",
    content: `Banyak ibu rumah tangga di kampung mempraktikkan sedekah sederhana tanpa istilah yang rumit: melebihkan sedikit masakan pagi untuk dikirim ke tetangga yang tinggal sendiri.

### Keberkahan Berbagi Hal Kecil

Dalam ajaran Nabi Muhammad saw, memperbanyak kuah sayur agar bisa dibagikan kepada tetangga adalah wujud kepedulian nyata yang sangat dianjurkan.

### Melatih Kepekaan Sosial Anak

Saat anak diminta mengantarkan semangkuk sayur ke rumah sebelah, ia belajar langsung bahwa rezeki di rumah selalu punya bagian untuk orang lain.`,
    coverPath: "/images/artikel-adab-bertamu.jpg",
    categoryId: 4,
    tagIds: [6, 5, 2],
    publishedAt: wibRelativeIso(-22, 8, 0),
    createdAt: wibRelativeIso(-22, 8, 0),
    updatedAt: wibRelativeIso(-22, 8, 0),
  },
  {
    id: 6,
    title: "Merawat Keharmonisan Pasangan Lewat Kalimat Lembut",
    slug: "merawat-keharmonisan-pasangan-lewat-kalimat-lembut",
    excerpt:
      "Rumah tangga yang tenang dibangun dari ucapan terima kasih, permintaan maaf yang tulus, dan kesediaan mendengar.",
    content: `Keluarga yang tenteram tidak berarti bebas dari perbedaan pendapat. Yang membedakannya adalah cara suami dan istri memilih kata ketika lelah datang setelah seharian bekerja.

### Mendengar Sebelum Menilai

Sering kali pasangan hanya membutuhkan teman bicara yang mendengarkan dengan utuh tanpa langsung menyalahkan.

### Mengucapkan Terima Kasih pada Hal Rutin

Jangan remehkan ucapan terima kasih untuk secangkir minuman hangat atau bantuan kecil membereskan rumah. Kalimat lembut melunakkan hati yang lelah.`,
    coverPath: null,
    categoryId: 2,
    tagIds: [2, 1],
    publishedAt: wibRelativeIso(-28, 10, 0),
    createdAt: wibRelativeIso(-28, 10, 0),
    updatedAt: wibRelativeIso(-28, 10, 0),
  },
  {
    id: 7,
    title: "Adab Menjenguk Tetangga yang Sedang Sakit",
    slug: "adab-menjenguk-tetangga-yang-sedang-sakit",
    excerpt:
      "Kehadiran singkat yang menenangkan jauh lebih bermakna bagi orang sakit daripada kunjungan panjang yang melelahkan.",
    content: `Menjenguk saudara yang sakit adalah hak sesama Muslim dan tanda kepedulian hidup bertetangga. Agar kunjungan membawa kesembuhan batin, ada adab yang perlu diperhatikan.

### Datang di Waktu Istirahat yang Tepat

Pastikan waktu kunjungan singkat agar pasien bisa kembali beristirahat. Sampaikan kalimat yang menumbuhkan harapan kesembuhan.

### Hindari Cerita yang Membuat Cemas

Sebaiknya tidak membandingkan penyakit dengan kisah menakutkan. Cukup dengarkan seperlunya, doakan kesembuhan, dan tawarkan bantuan praktis bagi keluarganya.`,
    coverPath: "/images/galeri-majelis-malam.jpg",
    categoryId: 1,
    tagIds: [1, 5, 7],
    publishedAt: wibRelativeIso(-35, 9, 0),
    createdAt: wibRelativeIso(-35, 9, 0),
    updatedAt: wibRelativeIso(-35, 9, 0),
  },
  {
    id: 8,
    title: "Menjaga Doa Harian Saat Jadwal Bekerja Padat",
    slug: "menjaga-doa-harian-saat-jadwal-bekerja-padat",
    excerpt:
      "Doa tidak harus menunggu waktu senggang yang panjang. Kalimat thayyibah singkat di sela aktivitas menguatkan hati.",
    content: `Bekerja mencari nafkah halal juga merupakan bagian dari ibadah bila diniatkan dengan benar. Namun kesibukan kerap membuat kita lupa menyempatkan doa di sela waktu.

### Mulai dengan Basmalah dan Niat Baik

Sebelum menyalakan kendaraan atau membuka tempat usaha, ucapkan basmalah dan doa memohon rezeki yang berkah serta selamat di jalan.

### Manfaatkan Jeda Menunggu

Waktu menunggu di lampu merah atau antrean dapat diisi dengan istigfar dan salawat pendek agar hati tetap teduh sepanjang hari.`,
    coverPath: null,
    categoryId: 3,
    tagIds: [7],
    publishedAt: wibRelativeIso(-42, 7, 0),
    createdAt: wibRelativeIso(-42, 7, 0),
    updatedAt: wibRelativeIso(-42, 7, 0),
  },
  {
    id: 9,
    title: "Etika Berdiskusi Tanpa Memutus Persaudaraan",
    slug: "etika-berdiskusi-tanpa-memutus-persaudaraan",
    excerpt:
      "Perbedaan pendapat di rapat kampung atau majelis taklim adalah hal wajar selama disikapi dengan lapang dada.",
    content: `Dalam musyawarah warga, perbedaan pandangan soal jadwal kegiatan atau cara pelaksanaan acara sering terjadi. Agar perbedaan tidak berubah menjadi pertengkaran, pegang prinsip saling menghormati.

### Bedakan Gagasan dan Pribadi

Ketika tidak sependapat dengan usulan seseorang, tanggapi isi gagasannya dengan santun tanpa merendahkan niat atau pribadinya.

### Utamakan Kemaslahatan Bersama

Tujuan musyawarah bukan mencari siapa yang paling menang berargumen, melainkan menemukan jalan tengah yang paling baik bagi seluruh jamaah.`,
    coverPath: "/images/kyai-profil.jpg",
    categoryId: 1,
    tagIds: [1, 5],
    publishedAt: wibRelativeIso(-50, 8, 0),
    createdAt: wibRelativeIso(-50, 8, 0),
    updatedAt: wibRelativeIso(-50, 8, 0),
  },
  {
    id: 10,
    title: "Mengenal Keutamaan Salat Tahajud Bagi Pekerja",
    slug: "mengenal-keutamaan-salat-tahajud-bagi-pekerja",
    excerpt:
      "Bangun lima belas menit lebih awal sebelum azan Subuh cukup untuk menunaikan dua rakaat tahajud dan witir.",
    content: `Sebagian orang mengira salat malam hanya mampu dilakukan mereka yang tidak bekerja pagi. Padahal, bangun seperempat jam sebelum fajar sudah membuka pintu keutamaan tahajud.

### Mulailah Secara Bertahap

Tidak perlu langsung memaksakan rakaat panjang bila esok pagi harus bekerja di sawah atau kantor. Dua rakaat ringan yang istiqamah jauh lebih utama.

### Tidur Lebih Awal Selepas Isya

Kunci bangun malam yang segar adalah mengurangi begadang yang tidak perlu dan menjaga niat sebelum memejamkan mata.`,
    coverPath: null,
    categoryId: 3,
    tagIds: [7, 4],
    publishedAt: wibRelativeIso(-58, 5, 30),
    createdAt: wibRelativeIso(-58, 5, 30),
    updatedAt: wibRelativeIso(-58, 5, 30),
  },
  {
    id: 11,
    title: "Mengajarkan Rasa Syukur pada Anak Sejak Dini",
    slug: "mengajarkan-rasa-syukur-pada-anak-sejak-dini",
    excerpt:
      "Syukur bukan hanya kata alhamdulillah di bibir, melainkan cara anak menghargai makanan, mainan, dan jerih payah orang tua.",
    content: `Anak-anak belajar bersyukur dari hal-hal konkret yang ada di meja makan dan kamar mereka setiap hari.

### Biasakan Menghabiskan Makanan

Jelaskan kepada anak bahwa setiap butir nasi melewati proses panjang kerja keras petani dan masakan ibu di dapur. Menghabiskan makanan adalah wujud syukur sederhana.

### Libatkan Anak dalam Berbagi

Sesekali ajak anak menyisihkan sebagian uang jajannya untuk kotak infak masjid atau bingkisan teman sebaya yang membutuhkan.`,
    coverPath: "/images/galeri-kajian-subuh.jpg",
    categoryId: 2,
    tagIds: [3, 2, 6],
    publishedAt: wibRelativeIso(-66, 9, 0),
    createdAt: wibRelativeIso(-66, 9, 0),
    updatedAt: wibRelativeIso(-66, 9, 0),
  },
];

export const dummyGalleryItems: DummyGalleryItem[] = [
  // 14 PHOTO items (tests 12-per-page pagination)
  {
    id: 1,
    type: "PHOTO",
    title: "Suasana Kajian Subuh di Serambi Masjid Al-Hidayah",
    caption: "Jamaah kampung duduk bersama menyimak kajian pagi selepas salat Subuh.",
    imagePath: "/images/galeri-kajian-subuh.jpg",
    youtubeId: null,
    createdAt: wibRelativeIso(-1, 7, 0),
  },
  {
    id: 2,
    type: "PHOTO",
    title: "Majelis Malam Jumat bersama Warga Desa",
    caption: "Dialog hangat seputar adab bertetangga dan kerukunan warga di serambi.",
    imagePath: "/images/galeri-majelis-malam.jpg",
    youtubeId: null,
    createdAt: wibRelativeIso(-3, 21, 0),
  },
  {
    id: 3,
    type: "PHOTO",
    title: "Serambi Masjid Kampung Sebelum Pengajian",
    caption: "Penataan tikar dan persiapan kajian pagi sebelum jamaah berdatangan.",
    imagePath: "/images/hero-serambi.jpg",
    youtubeId: null,
    createdAt: wibRelativeIso(-6, 5, 0),
  },
  {
    id: 4,
    type: "PHOTO",
    title: "Menyiapkan Materi Catatan Dakwah",
    caption: "KH. Ahmad Mudzakir menelaah kitab rujukan sebelum mengisi majelis rutin.",
    imagePath: "/images/kyai-profil.jpg",
    youtubeId: null,
    createdAt: wibRelativeIso(-9, 10, 0),
  },
  {
    id: 5,
    type: "PHOTO",
    title: "Ramah Tamah Selepas Kajian Keluarga",
    caption: "Berbincang santai bersama panitia dan tokoh masyarakat setempat.",
    imagePath: "/images/artikel-adab-bertamu.jpg",
    youtubeId: null,
    createdAt: wibRelativeIso(-12, 9, 0),
  },
  {
    id: 6,
    type: "PHOTO",
    title: "Kajian Ahad Pagi di Klaten Tengah",
    caption: "Kebersamaan jamaah lintas usia mengikuti pengajian rutin bulanan.",
    imagePath: "/images/galeri-kajian-subuh.jpg",
    youtubeId: null,
    createdAt: wibRelativeIso(-15, 8, 0),
  },
  {
    id: 7,
    type: "PHOTO",
    title: "Pengajian Selapanan Masjid Baiturrahman",
    caption: "Suasana teduh pengajian malam hari bersama ibu-ibu dan bapak-bapak.",
    imagePath: "/images/galeri-majelis-malam.jpg",
    youtubeId: null,
    createdAt: wibRelativeIso(-18, 21, 0),
  },
  {
    id: 8,
    type: "PHOTO",
    title: "Persiapan Safari Dakwah Desa",
    caption: "Diskusi ringan bersama takmir masjid sebelum acara dimulai.",
    imagePath: "/images/hero-serambi.jpg",
    youtubeId: null,
    createdAt: wibRelativeIso(-22, 16, 0),
  },
  {
    id: 9,
    type: "PHOTO",
    title: "Bedah Buku Ngaji di Serambi",
    caption: "Membahas tulisan-tulisan dakwah sederhana bersama komunitas pembaca.",
    imagePath: "/images/buku-ngaji-serambi.jpg",
    youtubeId: null,
    createdAt: wibRelativeIso(-26, 15, 0),
  },
  {
    id: 10,
    type: "PHOTO",
    title: "Pengajian Dhuha Majelis Taklim",
    caption: "Pembinaan keluarga sakinah bersama ibu-ibu pengajian desa.",
    imagePath: "/images/galeri-kajian-subuh.jpg",
    youtubeId: null,
    createdAt: wibRelativeIso(-30, 10, 0),
  },
  {
    id: 11,
    type: "PHOTO",
    title: "Silaturahmi Bersama Pengurus Mushola",
    caption: "Berbagi secangkir teh dan membahas jadwal kajian bulan depan.",
    imagePath: "/images/artikel-adab-bertamu.jpg",
    youtubeId: null,
    createdAt: wibRelativeIso(-34, 17, 0),
  },
  {
    id: 12,
    type: "PHOTO",
    title: "Pengajian Malam Ahad di Boyolali",
    caption: "Antusiasme jamaah menghadiri kajian umum di serambi masjid.",
    imagePath: "/images/galeri-majelis-malam.jpg",
    youtubeId: null,
    createdAt: wibRelativeIso(-38, 21, 0),
  },
  {
    id: 13,
    type: "PHOTO",
    title: "Kajian Kitab Kuning Dasar",
    caption: "Pengajaran fiqih praktis bagi jamaah dewasa di ruang utama masjid.",
    imagePath: "/images/kyai-profil.jpg",
    youtubeId: null,
    createdAt: wibRelativeIso(-42, 7, 0),
  },
  {
    id: 14,
    type: "PHOTO",
    title: "Pagi Sejuk di Serambi Masjid",
    caption: "Serambi kayu tempat jamaah biasa berkumpul setiap Subuh.",
    imagePath: "/images/hero-serambi.jpg",
    youtubeId: null,
    createdAt: wibRelativeIso(-46, 6, 0),
  },
  // 14 VIDEO items (tests 12-per-page pagination)
  {
    id: 15,
    type: "VIDEO",
    title: "Cuplikan Kajian Sabar dalam Rumah Tangga",
    caption: "Potongan pengajian di Masjid Al-Hidayah tentang menjaga komunikasi suami istri.",
    imagePath: null,
    youtubeId: "dQw4w9WgXcQ",
    createdAt: wibRelativeIso(-2, 10, 0),
  },
  {
    id: 16,
    type: "VIDEO",
    title: "Tanya Jawab Salat Jamak Saat Mudik",
    caption: "Jawaban ringkas mengenai syarat dan tata cara salat safar.",
    imagePath: null,
    youtubeId: "aqz-KE-bpKQ",
    createdAt: wibRelativeIso(-5, 19, 0),
  },
  {
    id: 17,
    type: "VIDEO",
    title: "Pesan Kerukunan untuk Pemuda Kampung",
    caption: "Sambutan hangat dalam acara temu pemuda masjid se-kecamatan.",
    imagePath: null,
    youtubeId: "jNQXAC9IVRw",
    createdAt: wibRelativeIso(-8, 20, 0),
  },
  {
    id: 18,
    type: "VIDEO",
    title: "Makna Syukur pada Rezeki yang Sederhana",
    caption: "Renungan pagi berdurasi pendek selepas Subuh.",
    imagePath: null,
    youtubeId: "M7lc1UVf-VE",
    createdAt: wibRelativeIso(-11, 6, 0),
  },
  {
    id: 19,
    type: "VIDEO",
    title: "Adab Berbicara kepada Orang Tua",
    caption: "Pengingat lembut agar anak senantiasa menjaga nada suara.",
    imagePath: null,
    youtubeId: "ysz5S6PUM-U",
    createdAt: wibRelativeIso(-14, 15, 0),
  },
  {
    id: 20,
    type: "VIDEO",
    title: "Ringkasan Zakat Pertanian dan Perdagangan",
    caption: "Penjelasan praktis bagi petani dan pelaku usaha kecil.",
    imagePath: null,
    youtubeId: "E7wJTI-1dvQ",
    createdAt: wibRelativeIso(-19, 19, 0),
  },
  {
    id: 21,
    type: "VIDEO",
    title: "Mengatasi Cemas Berlebihan Saat Usaha Sepi",
    caption: "Nasihat menata hati dan menjaga tawakal.",
    imagePath: null,
    youtubeId: "ScMzIvxBSi4",
    createdAt: wibRelativeIso(-23, 18, 0),
  },
  {
    id: 22,
    type: "VIDEO",
    title: "Keutamaan Salat Jamaah Subuh",
    caption: "Ajakan hangat meramaikan masjid kampung di awal pagi.",
    imagePath: null,
    youtubeId: "oUFJJNQGwhk",
    createdAt: wibRelativeIso(-27, 6, 0),
  },
  {
    id: 23,
    type: "VIDEO",
    title: "Belajar Qanaah dari Kehidupan Desa",
    caption: "Kisah kesederhanaan warga kampung yang penuh rasa syukur.",
    imagePath: null,
    youtubeId: "tgbNymZ7vqY",
    createdAt: wibRelativeIso(-31, 17, 0),
  },
  {
    id: 24,
    type: "VIDEO",
    title: "Saling Mengenal dan Menolong Tetangga",
    caption: "Cuplikan pengajian akbar di Kendal.",
    imagePath: null,
    youtubeId: "kJQP7kiw5Fk",
    createdAt: wibRelativeIso(-35, 20, 0),
  },
  {
    id: 25,
    type: "VIDEO",
    title: "Zikir Pembuka Hari Sebelum Bekerja",
    caption: "Bacaan singkat yang mudah diamalkan setiap pagi.",
    imagePath: null,
    youtubeId: "3JZ_D3ELwOQ",
    createdAt: wibRelativeIso(-40, 6, 0),
  },
  {
    id: 26,
    type: "VIDEO",
    title: "Menghargai Waktu Bersama Keluarga",
    caption: "Pesan singkat tentang hadir utuh saat di rumah.",
    imagePath: null,
    youtubeId: "dQw4w9WgXcQ",
    createdAt: wibRelativeIso(-44, 19, 0),
  },
  {
    id: 27,
    type: "VIDEO",
    title: "Tanya Jawab Fiqih Wudhu Lansia",
    caption: "Penjelasan keringanan bagi jamaah yang memiliki uzur.",
    imagePath: null,
    youtubeId: "aqz-KE-bpKQ",
    createdAt: wibRelativeIso(-48, 8, 0),
  },
  {
    id: 28,
    type: "VIDEO",
    title: "Menjaga Niat Pengurus Masjid",
    caption: "Refleksi amanah bagi takmir dan panitia pengajian.",
    imagePath: null,
    youtubeId: "jNQXAC9IVRw",
    createdAt: wibRelativeIso(-52, 20, 0),
  },
];

export const dummyTestimonials: DummyTestimonial[] = [
  {
    id: 1,
    name: "Bu Siti Aminah",
    origin: "Jamaah, Klaten",
    message:
      "Ceramahnya enak didengar, contohnya dekat dengan kehidupan kami di desa.",
    createdAt: wibRelativeIso(-2, 10, 0),
  },
  {
    id: 2,
    name: "Bapak Haryanto",
    origin: "Takmir Masjid Al-Hidayah, Boyolali",
    message:
      "Jamaah dari kalangan sepuh sampai anak muda betah menyimak sampai selesai karena bahasanya santun dan mudah dicerna.",
    createdAt: wibRelativeIso(-5, 9, 0),
  },
  {
    id: 3,
    name: "Mbak Nurul Hidayati",
    origin: "Majelis Taklim An-Nisa, Sleman",
    message:
      "Kajian tentang keluarga membuat kami pulang dengan hati tenang dan banyak bahan renungan praktis untuk di rumah.",
    createdAt: wibRelativeIso(-9, 11, 0),
  },
  {
    id: 4,
    name: "Mas Rizal Pratama",
    origin: "Remaja Masjid Kauman, Solo",
    message:
      "Penjelasan fiqih ibadahnya jelas, tidak menggurui, dan selalu memberi ruang tanya jawab bagi anak muda.",
    createdAt: wibRelativeIso(-14, 14, 0),
  },
  {
    id: 5,
    name: "Bapak Suwardi",
    origin: "Ketua RW, Sukorejo Kendal",
    message:
      "Warga merasa sangat terayomi saat pengajian akbar desa. Pesan kerukunan antar tetangga langsung terasa dampaknya.",
    createdAt: wibRelativeIso(-19, 8, 0),
  },
  {
    id: 6,
    name: "Ibu Rahmawati",
    origin: "Jamaah, Magelang",
    message:
      "Saya sering memutar ulang rekaman audio ceramah beliau sambil menyiapkan sarapan pagi di rumah.",
    createdAt: wibRelativeIso(-24, 7, 0),
  },
  {
    id: 7,
    name: "Ustadz Ridwan",
    origin: "Pengurus Mushola Al-Ikhlas, Sragen",
    message:
      "Materi PDF yang dibagikan sangat membantu pengurus majelis mengulang kembali pokok kajian bersama jamaah.",
    createdAt: wibRelativeIso(-30, 15, 0),
  },
  {
    id: 8,
    name: "Bapak Teguh Santoso",
    origin: "Pedagang Pasar, Karanganyar",
    message:
      "Ceramah tentang bangkit setelah gagal usaha memberi saya semangat baru untuk menata ulang pekerjaan dengan sabar.",
    createdAt: wibRelativeIso(-35, 16, 0),
  },
  {
    id: 9,
    name: "Ibu Mulyani",
    origin: "Jamaah, Wonogiri",
    message:
      "Suaranya teduh dan tidak terburu-buru, sangat nyaman didengarkan oleh orang tua seperti kami.",
    createdAt: wibRelativeIso(-41, 9, 0),
  },
  {
    id: 10,
    name: "Sdr. Bagus Setiawan",
    origin: "Mahasiswa, Yogyakarta",
    message:
      "Pertama kali tahu lewat potongan video kajian, lalu membaca artikelnya. Isinya membumi dan menenangkan pikiran.",
    createdAt: wibRelativeIso(-46, 13, 0),
  },
  {
    id: 11,
    name: "Bapak Darmawan",
    origin: "Panitia Pengajian, Sukoharjo",
    message:
      "Koordinasi dengan sekretariat sangat tertib dan jelas sejak pengajuan undangan hingga hari pelaksanaan.",
    createdAt: wibRelativeIso(-52, 10, 0),
  },
  {
    id: 12,
    name: "Ibu Fatimah",
    origin: "Guru Mengaji, Bantul",
    message:
      "Banyak contoh pengajaran adab kepada anak yang langsung saya terapkan di TPA kampung kami.",
    createdAt: wibRelativeIso(-58, 12, 0),
  },
  {
    id: 13,
    name: "Bapak Widodo",
    origin: "Jamaah, Temanggung",
    message:
      "Setiap menghadiri pengajian beliau, rasanya seperti mendengar nasihat orang tua sendiri di serambi rumah.",
    createdAt: wibRelativeIso(-64, 18, 0),
  },
  {
    id: 14,
    name: "Mbak Dewi Lestari",
    origin: "Jamaah, Salatiga",
    message:
      "Tulisan dakwahnya pendek tapi mengena. Sangat pas dibaca saat waktu istirahat siang.",
    createdAt: wibRelativeIso(-70, 11, 0),
  },
];

export const dummyBooks: DummyBook[] = [
  {
    id: 1,
    title: "Ngaji di Serambi",
    year: 2022,
    description:
      "Kumpulan tulisan dakwah ringan tentang adab bertetangga, menata hati dalam keluarga, dan cara memandang ujian hidup dengan bahasa yang sederhana.",
    coverPath: "/images/buku-ngaji-serambi.jpg",
    createdAt: "2022-09-15T03:00:00.000Z",
  },
  {
    id: 2,
    title: "Tuntunan Praktis Ibadah Warga Kampung",
    year: 2023,
    description:
      "Buku saku tanya jawab fiqih harian seputar bersuci, salat berjamaah, salat perjalanan, dan pengelolaan zakat serta sedekah lingkungan.",
    coverPath: "/images/artikel-adab-bertamu.jpg",
    createdAt: "2023-11-10T03:00:00.000Z",
  },
  {
    id: 3,
    title: "Pintu Terbuka untuk Semua: Catatan Dakwah Desa",
    year: 2025,
    description:
      "Catatan pengalaman mengisi pengajian dari satu mushola ke mushola lain serta pelajaran kesabaran yang dipetik langsung dari para jamaah.",
    coverPath: null,
    createdAt: "2025-02-01T03:00:00.000Z",
  },
];

export const dummyInvitations: DummyInvitation[] = [
  {
    id: 1,
    name: "Bapak Slamet Riyadi",
    contact: "081234567890",
    eventDate: wibDateOnlyRelative(25),
    location: "Masjid Nurul Huda, Jl. Mawar No. 5, Magelang",
    createdAt: wibRelativeIso(-1, 14, 20),
  },
  {
    id: 2,
    name: "Takmir Masjid Al-Ikhlas (Ibu Hartini)",
    contact: "085612345678",
    eventDate: wibDateOnlyRelative(35),
    location: "Desa Karangmojo, Kecamatan Weru, Sukoharjo",
    createdAt: wibRelativeIso(-3, 9, 15),
  },
  {
    id: 3,
    name: "Panitia Haul Desa Sumberagung",
    contact: "+6281398765432",
    eventDate: wibDateOnlyRelative(42),
    location: "Halaman Balai Desa Sumberagung, Bantul",
    createdAt: wibRelativeIso(-6, 16, 40),
  },
  {
    id: 4,
    name: "Karang Taruna Muda Bakti",
    contact: "082145678901",
    eventDate: wibDateOnlyRelative(50),
    location: "Masjid Baitul Makmur, Delanggu, Klaten",
    createdAt: wibRelativeIso(-9, 11, 5),
  },
  {
    id: 5,
    name: "Majelis Taklim Al-Fajar",
    contact: "087812340987",
    eventDate: wibDateOnlyRelative(60),
    location: "Jl. Pemuda Selatan No. 22, Boyolali",
    createdAt: wibRelativeIso(-12, 13, 30),
  },
];

export const dummySubscribers: DummySubscriber[] = [
  { id: 1, email: "ahmad.fauzi@contoh.id", createdAt: wibRelativeIso(-1, 8, 10) },
  { id: 2, email: "siti.aminah.klaten@contoh.id", createdAt: wibRelativeIso(-2, 14, 25) },
  { id: 3, email: "takmir.alhidayah@contoh.id", createdAt: wibRelativeIso(-4, 6, 45) },
  { id: 4, email: "rizal.pratama@contoh.id", createdAt: wibRelativeIso(-6, 19, 15) },
  { id: 5, email: "nurul.sleman@contoh.id", createdAt: wibRelativeIso(-8, 10, 5) },
  { id: 6, email: "bapak.suwardi@contoh.id", createdAt: wibRelativeIso(-10, 17, 30) },
  { id: 7, email: "rahmawati.magelang@contoh.id", createdAt: wibRelativeIso(-12, 9, 20) },
  { id: 8, email: "teguh.karanganyar@contoh.id", createdAt: wibRelativeIso(-15, 11, 40) },
  { id: 9, email: "bagus.jogja@contoh.id", createdAt: wibRelativeIso(-18, 20, 12) },
  { id: 10, email: "fatimah.bantul@contoh.id", createdAt: wibRelativeIso(-21, 7, 55) },
  { id: 11, email: "darmawan.sukoharjo@contoh.id", createdAt: wibRelativeIso(-25, 13, 18) },
  { id: 12, email: "widodo.temanggung@contoh.id", createdAt: wibRelativeIso(-28, 16, 48) },
];

export const dummyLiveStatus: DummyLiveStatus = {
  id: 1,
  isLive: true,
  title: "Kajian Subuh: Menjaga Hati di Tengah Kesibukan",
  youtubeUrl: "https://www.youtube.com/live/jfKfPfyJRdk",
  updatedAt: wibRelativeIso(0, 5, 0),
};
