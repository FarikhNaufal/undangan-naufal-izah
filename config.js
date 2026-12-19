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
  },
  // Mode cerita: "gsap" (memakai per-adegan foto HD / video klip dari `sceneMedia` di bawah)
  // atau "video" (memutar 1 file MP4 penuh di assets/story.mp4)
  storyMode: "gsap",
  videoSrc: "assets/story.mp4",
  posterSrc: "assets/web/01a_gerbang.jpg?v=f5287a9c",
  // Musik latar (mulai dari detik 0:00 saat "Buka Cerita" ditekan,
  // masuk dengan efek fade-in halus, lalu menyala penuh dan loop kembali ke 0:00)
  audioSrc: "assets/web/song.m4a?v=26247d69",
  audioStartSec: 0,
  audioFadeInSec: 1.0,
  audioVolume: 0.85,
  // Media per adegan (indeks 0..4 = Scene 1..5 V2).
  // - `video`: path MP4 (otomatis tanpa suara) atau `null` untuk foto HD + gerakan GSAP.
  // - `videoDelay`: jeda detik awal sebelum video mulai diputar (Scene 1 Hybrid: 4 dtk zoom gerbang GSAP -> video).
  // - `hideOverlay: true`: sembunyikan teks HTML bawaan (jika teks sudah menyatu di video).
  // - `enabled: false`: nonaktifkan sementara sebuah klip.
  sceneMedia: [
    // Scene 1 (Hybrid): 0-3.9s clip_01a.mp4 (4.50s, native 24fps 1.0x, crossfade 3.65-4.50s) -> 3.9-12.7s clip_01b.mp4 (8.80s, native 24fps 1.0x)
    { video: "assets/web/clip_01b.mp4?v=7a883290", introVideo: "assets/web/clip_01a.mp4?v=9c062bb5", introPlaybackRate: 1.0, playbackRate: 1.0, duration: 12.7, videoDelay: 3.9, enabled: true },
    // Scene 2: Ruang kelas sepi + papan tulis eye-level hidup + sunbeam shimmer
    { video: null, duration: 7.8, enabled: true },
    // Scene 3: Kafe kopi hangat & red velvet 2022 (native 24fps 1.0x)
    { video: "assets/web/clip_03.mp4?v=2de50839", playbackRate: 1.0, duration: 8.0, enabled: true },
    // Scene 4: Taman pengantin 2027 (2K 1530x2720 statis hidup + Hero Portrait Zoom 1.66x -> 1.72x)
    { video: null, duration: 17.5, enabled: true },
    // Scene 5: Pesawat kertas di pohon terbuka (dipotong 5.75s, native 24fps 1.0x -> transisi detail tepat saat rata)
    { video: "assets/web/clip_05.mp4?v=7ea762c3", playbackRate: 1.0, duration: 5.75, enabled: true },
  ],
};
