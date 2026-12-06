/* ==========================================================
   QUIZ DATA — pertanyaan, pilihan, kunci jawaban, audio.
   ⚠️  ANSWER KEY DI BAWAH INI MASIH SEMENTARA (DEV ONLY).
   Setelah kamu isi jawaban yang benar, ubah answerKeyFinal -> true.
   ========================================================== */
window.BYS = window.BYS || {};

BYS.quizData = {
  answerKeyFinal: false,  // ⚠️ ganti ke true kalau semua `correct` sudah final

  questions: [
    {
      id: 'q1',
      prompt: 'Lanjutkan lirik lagu berikut inefefei...',
      audio: 'assets/audio/question-01.mp3',
      options: [
        { id: 'A', text: '[Placeholder lirik A]' },
        { id: 'B', text: '[Placeholder lirik B]' },
        { id: 'C', text: '[Placeholder lirik C]' }
      ],
      correct: 'C'   // ⚠️ SEMENTARA
    },
    {
      id: 'q2',
      prompt: 'Apa judul lagu Denny Caknan yang paling Joya suka?',
      options: [
        { id: 'A', text: 'Satru' },
        { id: 'B', text: 'Cundamani' },
        { id: 'C', text: 'Los Dol' },
        { id: 'D', text: 'Wirang' }
      ],
      correct: 'B'   // ⚠️ SEMENTARA
    },
    {
      id: 'q3',
      prompt: 'Kalau potongan lagu yang ini, lanjutannya apa?',
      audio: 'assets/audio/question-03.mp3',
      options: [
        { id: 'A', text: '[Placeholder lirik A]' },
        { id: 'B', text: '[Placeholder lirik B]' },
        { id: 'C', text: '[Placeholder lirik C]' }
      ],
      correct: 'B'   // ⚠️ SEMENTARA
    },
    {
      id: 'q4',
      prompt: 'Di video klip Negara Angin, baju apa yang dipakai cowoknya saat bertemu dengan ceweknya?',
      options: [
        { id: 'A', text: 'Baju tentara Pemuda Pancasila' },
        { id: 'B', text: 'Baju tentara Amerika' },
        { id: 'C', text: 'Baju tentara Inggris' },
        { id: 'D', text: 'Baju tentara Majapahit' }
      ],
      correct: 'C'   // ⚠️ SEMENTARA
    },
    {
      id: 'q5',
      prompt: 'Pertanyaan terakhir nih! Bisa lanjutin lirik lagu ini nggak?',
      audio: 'assets/audio/question-05.mp3',
      options: [
        { id: 'A', text: '[Placeholder lirik A]' },
        { id: 'B', text: '[Placeholder lirik B]' },
        { id: 'C', text: '[Placeholder lirik C]' }
      ],
      correct: 'A'   // ⚠️ SEMENTARA
    }
  ]
};

if (!BYS.quizData.answerKeyFinal) {
  console.warn('[Before You Sleep] Answer key masih SEMENTARA (scripts/quiz-data.js).');
}
