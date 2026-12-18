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
  posterSrc: "assets/web/01b_gerbang.jpg",
  // Musik latar (mulai di menit 1:21 = 81 detik saat "Buka Cerita" ditekan,
  // masuk dengan efek ease-in, lalu menyala penuh dan loop kembali ke 0:00)
  audioSrc: "assets/web/song.m4a",
  audioStartSec: 81,
  audioFadeInSec: 2.0,
  audioVolume: 0.85,
  // Media per adegan (indeks 0..4 = Scene 1..5 V2).
  // - `video`: path MP4 (otomatis tanpa suara) atau `null` untuk foto HD + gerakan GSAP.
  // - `videoDelay`: jeda detik awal sebelum video mulai diputar (Scene 1 Hybrid: 4 dtk zoom gerbang GSAP -> video).
  // - `hideOverlay: true`: sembunyikan teks HTML bawaan (jika teks sudah menyatu di video).
  // - `enabled: false`: nonaktifkan sementara sebuah klip.
  sceneMedia: [
    // Scene 1 (Hybrid): 0-4.5s clip_01a.mp4 (dolly-out gerbang kosong) -> 4.5-13.3s clip_01b.mp4 (solo Naufal -> Izah)
    { video: "assets/web/clip_01b.mp4", introVideo: "assets/web/clip_01a.mp4", duration: 13.3, videoDelay: 4.5, enabled: true },
    // Scene 2: Ruang kelas sepi + tipografi papan tulis hijau (ubah ke "assets/web/clip_02.mp4" setelah clip_02 siap)
    { video: null, duration: 7.5, enabled: true },
    // Scene 3: Kafe kopi hangat & red velvet 2022
    { video: "assets/web/clip_03.mp4", duration: 8.0, enabled: true },
    // Scene 4: Taman pengantin 2027 (2K 1530x2720 gambar statis hidup + smooth GSAP refocus)
    { video: null, duration: 15.0, enabled: true },
    // Scene 5: Pesawat kertas di pohon terbuka (dipotong 5.75s, transisi detail tepat saat kertas rata di 5.5s)
    { video: "assets/web/clip_05.mp4", duration: 5.5, enabled: true },
  ],
};
