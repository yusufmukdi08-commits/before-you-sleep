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
    dennyPhoto: 'assets/images/denny-placeholder.jpeg',                      // foto asli (belum ada = pakai placeholder)
    dennyPlaceholder: 'assets/images/denny-placeholder.svg'     // placeholder otomatis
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
      { id: 'f1', text: 'Kamu kan suka banget nih...',                                  duration: 3200 },
      { id: 'f2', text: 'Denny Caknan!',                                                duration: 3800, photo: true },
      { id: 'f3', text: 'Kalau kamu bener-bener tahu tentang Denny Caknan...',          duration: 3400 },
      { id: 'f4', text: 'Kamu harus bisa jawab pertanyaan-pertanyaan tentang lagu-lagunya!', duration: 3600 },
      { id: 'f5', text: 'Are you ready?',                                               duration: 3000, big: true }
    ],
    scrollDuration: 900      // lama transisi scroll vertikal antar frame
  },

  copy: {
    welcome: {
      headline: 'Halo, Selamat Pagi Joyaaa Sayaang!',
      support: 'Sebelum bobo, aku punya sesuatu nih buat kamu.',
      question: 'Penasaran nggak?',
      yes: 'Penasaran!',
      no: 'Biasa aja...',
      giant: 'PENASARAN!!'
    },
    ready: {
      lines: [
        'Jadi, sebelum kamu tidur, aku punya hadiah lagi nih buat kamu.',
        'Tapi kamu harus bisa jawab dengan benar.',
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
      rewardSlot: '🎁 Area hadiah (segera hadir)',
      button: 'Buka hadiahnya!'
    },
    reward: {
      headline: 'Hadiah kamu lagi disiapkan...',
      support: 'Ini cuma placeholder dulu ya sayang. Hadiah aslinya nyusul! 💙',
      note: '(Reward placeholder — ganti di scripts/reward.js)'
    },
    failed: {
      lines: [
        'Yahhh, sayang sekali...',
        'Kamu gagal mendapatkan hadiah dari aku.',
        'Harus banyak-banyak belajar lagi ya tentang lagu-lagunya Denny Caknan.',
        'Bye-bye, selamat bobok sayang!'
      ],
      lineDelay: 1700
    }
  }
};
