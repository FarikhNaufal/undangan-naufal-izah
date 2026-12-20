/**
 * Konfigurasi terpusat undangan pernikahan Naufal & Izah (V2 — Crisp Natural Blue).
 * Ubah `storyMode` menjadi "video" jika suatu saat memakai 1 file penuh `assets/story.mp4`.
 */
window.WEDDING_CONFIG = {
  groom: {
    nick: "Naufal",
    fullName: "M. Farikh Naufal Tajuddin S.Kom",
    relation: "Putra kedua dari",
    father: "Bapak Namin",
    mother: "Ibu Lilik",
  },
  bride: {
    nick: "Izah",
    fullName: "Izah Maya Zabrina S.Pd",
    relation: "Putri kedua dari",
    father: "Bapak Agus",
    mother: "Ibu Mariati",
  },
  event: {
    dateLabel: "Libur, 30 Februari 2027",
    timeLabel: "13:00 WIB – Selesai",
    locationLabel: "Deket Wetan 09/03, Lamongan",
    lat: -7.1207813,
    lng: 112.3954019,
    mapsUrl: "https://www.google.com/maps?q=-7.1207813,112.3954019",
    // URL utama: /
    resepsi: {
      title: "Resepsi",
      dateLabel: "Libur, 30 Februari 2027",
      timeLabel: "13:00 WIB – Selesai",
      locationLabel: "Deket Wetan 09/03, Lamongan",
      mapsUrl: "https://www.google.com/maps?q=-7.1207813,112.3954019",
    },
    // URL Ngunduh Mantu: /nm/
    ngunduhMantu: {
      title: "Ngunduh Mantu",
      dateLabel: "Libur, 30 Februari 2027",
      timeLabel: "13:00 WIB – Selesai",
      locationLabel: "Deket Wetan 09/03, Lamongan",
      mapsUrl: "https://www.google.com/maps?q=-7.1207813,112.3954019",
    },
  },
  // Mode cerita: "gsap" (memakai per-adegan foto HD / video klip dari `sceneMedia` di bawah)
  // atau "video" (memutar 1 file MP4 penuh di assets/story.mp4)
  storyMode: "gsap",
  videoSrc: "assets/story.mp4",
  posterSrc: "assets/web/01a_gerbang.jpg?v=277b6ca5",
  // Musik latar (mulai dari detik 0:00 saat "Buka Cerita" ditekan,
  // masuk dengan efek fade-in halus, lalu menyala penuh dan loop kembali ke 0:00)
  audioSrc: "assets/web/song.m4a?v=26247d69",
  audioStartSec: 5.5,
  audioFadeInSec: 1.0,
  audioVolume: 0.85,
  // Media per adegan (indeks 0..4 = Scene 1..5 V2).
  // - `video`: path MP4 (otomatis tanpa suara) atau `null` untuk foto HD + gerakan GSAP.
  // - `videoDelay`: jeda detik awal sebelum video mulai diputar (Scene 1 Hybrid: 4 dtk zoom gerbang GSAP -> video).
  // - `hideOverlay: true`: sembunyikan teks HTML bawaan (jika teks sudah menyatu di video).
  // - `enabled: false`: nonaktifkan sementara sebuah klip.
  sceneMedia: [
    // Scene 1 (Full 2.5D Multi-Layer 60fps): Gapura 1080x1920 + Naufal & Izah HD sprites + foreground parallax leaves (tanpa video)
    { video: null, introVideo: null, duration: 16.4, enabled: true },
    // Scene 2: Ruang kelas sepi + papan tulis eye-level hidup + sunbeam shimmer
    { video: null, duration: 6, enabled: true },
    // Scene 3: Kafe kopi hangat & red velvet 2022 (native 24fps 1.0x)
    { video: "assets/web/clip_03.mp4?v=2de50839", playbackRate: 1.0, duration: 8.0, enabled: true },
    // Scene 4: Taman pengantin 2027 (Opsi 2 Hybrid 3-plane 2.5D -> match-cut hand-holding reveal)
    { video: null, duration: 20.8, enabled: true },
    // Scene 5: Pesawat terbang masuk -> amplop terbuka (48fps CFR optical-flow, 8.19s -> pas 1.15s crossfade + 7.04s)
    { video: "assets/web/clip_05.mp4?v=9cf8a879", playbackRate: 1.0, duration: 7.04, enabled: true },
  ],
};
