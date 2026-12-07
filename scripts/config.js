/* ==========================================================
   CONFIG — semua copywriting, timing, dan path asset ada di sini.
   Edit file ini untuk mengganti teks / durasi / foto.
   ========================================================== */
window.BYS = window.BYS || {};

BYS.config = {
  /* Nilai minimum untuk berhasil (dari total pertanyaan). */
  passScore: 4,

  /* Path asset. Taruh file asli di folder assets/. */
  assets: {
    dennyPhoto: 'assets/images/denny-placeholder.jpeg',   
  },
  bgm: {
    src: 'assets/audio/bgm.mp3',
      startOn: 'firstTap',
    volume: 0.35,
    fadeOutMs: 700,
    fadeInMs: 1500,
    resumeDelayMs: 400,
    questionGraceMs: 2500
  },
  /* Timing (ms). */
  timing: {
    sceneFade: 450,
    welcomeTapLock: 380,     // jeda minimal antar tap di welcome (anti double tap)
    giantArmDelay: 600,      // tombol raksasa baru bisa ditekan setelah animasi selesai
    readyTapLock: 380,
    readyFinalDelay: 650,    // jeda setelah tap ketiga SIAP sebelum pindah scene
    introExitDelay: 700,
    answerDelay: 950,        // jeda setelah memilih jawaban sebelum lanjut
    calculating: 3000        // lama animasi "menghitung hasil"
  },

  /* Scene 03 — durasi tiap frame (ms). Total default ≈ 17 detik. */
  intro: {
    frames: [
      { id: 'f1', text: 'Kamu kan suka banget nih...',                                  duration: 2000 },
      { id: 'f2', text: 'Denny Caknan!',                                                duration: 3000, photo: true },
      { id: 'f3', text: 'Kalau kamu bener-bener tahu tentang Denny Caknan...',          duration: 3000 },
      { id: 'f4', text: 'Kamu harus bisa jawab pertanyaan-pertanyaan tentang lagu-lagunya!', duration: 2800 },
      { id: 'f5', text: 'Are you ready?',                                               duration: 1000, big: true }
    ],
    scrollDuration: 900      // lama transisi scroll vertikal antar frame
  },

  copy: {
    welcome: {
      headline: 'Halo, Selamat Hari Senin Joyaaa Sayaang!',
      support: 'Sebelum memulai hari ini, aku punya sesuatu nih buat kamu.',
      question: 'Penasaran nggak?',
      yes: 'Penasaran!',
      no: 'Biasa aja...',
      giant: 'PENASARAAAN!!'
    },
    ready: {
      lines: [
        'Jadi, ku punya hadiah lagi nih buat kamu, biar kamu semangat kerjanyaaa',
        'Tapi kamu harus bisa jawab yaaang sayaaaaang.',
        'Sudah siap?'
      ],
      button: 'SIAP!'
    },
    quiz: {
      progress: 'Question {n} / {total}',
      playLabel: 'Putar',
      pauseLabel: 'Jeda',
      audioMissing: 'Audio belum tersedia (placeholder) — quiz tetap bisa dilanjutkan.',
      audioBlocked: 'Tap tombol play ya sayang 🎵'
    },
    calculating: {
      text: 'Lagi ngitung hasil kamu',
      sub: 'deg-degan nggak nih?'
    },
      success: {
      headline: 'Yeayyy! Kamu berhasil!',
      support: 'Selamat, kamu berhasil mendapatkan hadiah dari aku!',
      rewardSlot: 'Karena kamu jawab benar {score} dari {total} pertanyaan 💙',
      rewardSlotPerfect: 'Karena kamu jawab benar semua {total} pertanyaannya! 🎉',
      button: 'Buka hadiahnya!',
      image: 'assets/Tikkk.jpg',
      downloadLabel: 'Simpan gambar'
    },
    },
    failed: {
      lines: [
        'Yahhh, sayang sekali...',
        'Kamu gagal sayang, karena jawabanya banyak yang salah.',
        'Harus banyak-banyak denger lagi nih lagu-lagunya Denny Caknan.',
        'Dadaaah, selamat bekerja sayaang!'
      ],
      lineDelay: 1700
    }
  }
};
