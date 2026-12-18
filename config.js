/**
 * Konfigurasi terpusat undangan pernikahan Naufal & Izah.
 * Ubah `storyMode` menjadi "video" setelah Anda meletakkan file `assets/story.mp4`.
 */
window.WEDDING_CONFIG = {
  groom: {
    nick: "Naufal",
    fullName: "Muhammad Farikh Naufal Tajuddin",
    relation: "Putra dari",
    father: "Bapak Namin",
    mother: "Ibu Lilik",
  },
  bride: {
    nick: "Izah",
    fullName: "Izah Maya Zabrina",
    relation: "Putri dari",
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
  posterSrc: "assets/web/01_pembuka_senja.jpg",
  // Musik latar (mulai di menit 1:20 = 80 detik saat "Buka Cerita" ditekan,
  // masuk dengan efek ease-in, lalu menyala penuh dan loop kembali ke 0:00)
  audioSrc: "assets/web/song.m4a",
  audioStartSec: 81,
  audioFadeInSec: 2.0,
  audioVolume: 0.85,
  // Media per adegan (indeks 0..6 = Klip 1..7).
  // - `video`: path MP4 (otomatis tanpa suara) atau `null` untuk foto HD + gerakan GSAP.
  // - `hideOverlay: true`: sembunyikan teks HTML bawaan (jika teks sudah menyatu di video).
  // - `enabled: false`: nonaktifkan sementara sebuah klip (tidak menampilkan video/foto & tidak di-preload).
  //   Ubah kembali ke `true` kapan saja jika ingin mengaktifkan ulang Klip 6.
  sceneMedia: [
    { video: "assets/web/clip_01.mp4", duration: 7.0, enabled: true },                      // Klip 1: Video + overlay HTML
    { video: "assets/web/clip_02.mp4", duration: 7.5, enabled: true },                      // Klip 2: Video micro-motion + overlay HTML                      // Klip 2: Video micro-motion + overlay HTML
    { video: null, duration: 7.0, enabled: true },                      // Klip 3: Foto HD + GSAP
    { video: "assets/web/clip_04.mp4", duration: 7.5, playbackRate: 0.8, enabled: true }, // Klip 4: Video kafe slow-mo 0.8x + overlay HTML
    { video: "assets/web/clip_05.mp4", duration: 15.0, enabled: true },                      // Klip 5: Video pengantin 2027 + zoom mempelai (15 dtk)
    { video: null, duration: 8.0, hideOverlay: true, enabled: false },  // Klip 6: Dinonaktifkan sementara (Klip 5 -> 7)
    { video: null, duration: 16.0, enabled: true },                     // Klip 7: Foto HD + GSAP (3 fase, 16 dtk)
  ],
};
