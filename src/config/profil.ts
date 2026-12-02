export interface TimelineEntry {
  year: string;
  title: string;
  place: string;
  description: string;
}

export interface ValueItem {
  title: string;
  description: string;
}

export interface ProfilConfig {
  fullName: string;
  nickname: string;
  origin: string;
  portraitImage: string;
  portraitAlt: string;
  biografi: string[];
  perjalananDakwah: TimelineEntry[];
  pendidikan: TimelineEntry[];
  visiMisi: {
    visi: string;
    misi: string[];
  };
  nilaiNilai: ValueItem[];
}

export const profilConfig: ProfilConfig = {
  fullName: "KH. Ahmad Mudzakir",
  nickname: "Kyai Kampung",
  origin: "Klaten, Jawa Tengah",
  portraitImage: "/images/kyai-profil.jpg",
  portraitAlt: "Potret KH. Ahmad Mudzakir (Kyai Kampung) di serambi masjid",
  biografi: [
    "KH. Ahmad Mudzakir, yang akrab disapa masyarakat sebagai Kyai Kampung, lahir dan tumbuh di tengah keluarga santri sederhana di Klaten, Jawa Tengah. Sejak remaja beliau terbiasa menyapa persoalan hidup sehari-hari warga desa: mulai dari urusan keluarga, bertetangga, bertani, hingga menjaga keutuhan silaturahmi di kampung.",
    "Julukan Kyai Kampung lahir bukan karena jarak dengan dunia modern, melainkan karena pilihan cara berdakwah. Beliau meyakini bahwa ilmu agama seharusnya tidak berhenti di mimbar yang tinggi atau bahasa yang rumit, melainkan hadir hangat seperti obrolan di serambi masjid selepas Subuh.",
    "Hingga kini beliau aktif mengisi kajian subuh, majelis taklim ibu-ibu dan bapak-bapak, pengajian desa, hingga dialog santai bersama anak muda kampung dan mahasiswa di berbagai wilayah Indonesia.",
  ],
  perjalananDakwah: [
    {
      year: "2008",
      title: "Merintis Pengajian Serambi Kampung",
      place: "Masjid Al-Hidayah, Klaten",
      description:
        "Memulai kajian rutin malam Jumat dan Subuh bersama belasan jamaah sekitar dengan kitab kuning dasar dan tanya jawab masalah keseharian.",
    },
    {
      year: "2013",
      title: "Membina Majelis Taklim Antar Desa",
      place: "Solo Raya dan Sekitarnya",
      description:
        "Dipercaya mengisi pengajian rutin bulanan di lebih dari dua puluh masjid desa dan mushola, menyentuh tema akhlak keluarga dan adab bermasyarakat.",
    },
    {
      year: "2018",
      title: "Dakwah Rekaman Audio dan Kajian Tematik",
      place: "Jawa Tengah dan Yogyakarta",
      description:
        "Mulai membagikan rekaman kajian dalam format audio dan video agar jamaah yang tidak dapat hadir tetap bisa menyimak pengajian dari rumah.",
    },
    {
      year: "2022",
      title: "Menerbitkan Kumpulan Catatan Serambi",
      place: "Klaten, Jawa Tengah",
      description:
        "Menghimpun tulisan-tulisan ringan seputar ketenangan hati dan kehidupan bertetangga ke dalam buku Ngaji di Serambi.",
    },
    {
      year: "2024",
      title: "Pengajian Terpadu Luring dan Daring",
      place: "Nasional",
      description:
        "Menjangkau generasi muda di media sosial sekaligus tetap menjaga jadwal turun langsung ke masjid-masjid pelosok dan majelis taklim.",
    },
  ],
  pendidikan: [
    {
      year: "1996",
      title: "Pendidikan Dasar dan Madrasah Diniyah",
      place: "Klaten, Jawa Tengah",
      description:
        "Menyelesaikan pendidikan dasar sambil mendalami dasar-dasar baca tulis Al-Quran, tajwid, dan akhlak di madrasah kampung.",
    },
    {
      year: "2002",
      title: "Pondok Pesantren Salafiyah",
      place: "Magelang, Jawa Tengah",
      description:
        "Menuntut ilmu selama enam tahun mempelajari fiqih ibadah, tafsir ringkas, hadis akhlak, serta adab menuntut ilmu.",
    },
    {
      year: "2007",
      title: "Sarjana Pendidikan Agama Islam",
      place: "Yogyakarta",
      description:
        "Menyelesaikan studi strata satu di bidang pendidikan Islam sambil aktif membina kajian mahasiswa dan remaja masjid.",
    },
  ],
  visiMisi: {
    visi: "Menghadirkan dakwah Islam yang teduh, membumi, mudah dipahami semua kalangan, dan menguatkan kerukunan di tengah masyarakat.",
    misi: [
      "Menyampaikan ajaran agama dengan bahasa yang sederhana, santun, dan dekat dengan kenyataan hidup jamaah.",
      "Menjadikan masjid dan majelis taklim sebagai ruang yang ramah bagi orang tua, anak muda, dan keluarga.",
      "Menyediakan arsip ceramah video, audio, dan tulisan dakwah yang tertata serta mudah diakses kapan saja.",
      "Membuka jalur komunikasi yang tertib bagi pengurus masjid dan majelis taklim untuk mengagendakan kajian.",
    ],
  },
  nilaiNilai: [
    {
      title: "Bahasa yang Sederhana",
      description:
        "Ilmu yang baik adalah ilmu yang sampai ke hati pendengarnya, disampaikan tanpa istilah yang membingungkan.",
    },
    {
      title: "Pintu Terbuka untuk Semua",
      description:
        "Siapa pun berhak disapa dengan ramah di majelis ilmu, tanpa memandang latar belakang maupun tingkat pemahaman.",
    },
    {
      title: "Menjaga Adab dan Kerukunan",
      description:
        "Dakwah mengutamakan keteladanan, kelembutan sikap, serta menjaga persaudaraan antar tetangga dan warga.",
    },
    {
      title: "Konsisten Turun ke Lapangan",
      description:
        "Hadir langsung di tengah jamaah kampung sama pentingnya dengan menyapa jamaah di ruang digital.",
    },
  ],
};
