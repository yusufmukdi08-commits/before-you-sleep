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
      prompt: 'Lanjutkan lirik lagu Denny Caknan ini yaaaah',
      audio: 'assets/audio/question-01.mp3',
      options: [
        { id: 'A', text: 'bonsai Angin Putri' },
        { id: 'B', text: 'Bonsai Angin Putih' },
        { id: 'C', text: 'Bonsai Anting Putri' }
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
      prompt: 'Dari penggalan lirik dibawah ini, mana kalimat yang paling tidak sesuai?',
      audio: 'assets/audio/question-03.mp3',
      options: [
        { id: 'A', text: 'Masio isih kadang kelingan' },
        { id: 'B', text: 'Udan tangise ati saiki wis rodo tenang' },
        { id: 'C', text: 'Saiki mung cerito loro' }
      ],
      correct: 'B'   // ⚠️ SEMENTARA
    },
    {
      id: 'q4',
      prompt: 'Di video klip Negoro Angin, baju apa yang dipakai sang Pria saat bertemu dengan kekasihnya?',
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
      prompt: 'Dari penggalan Lirik tadi kira kira bisa jawab ga Judul lagunya sayang ?',
      audio: 'assets/audio/question-05.mp3',
      options: [
        { id: 'A', text: 'Dumes' },
        { id: 'B', text: 'Sanes' },
        { id: 'C', text: 'Sugeng Dalu' }
      ],
      correct: 'A'   // ⚠️ SEMENTARA
    }
  ]
};

if (!BYS.quizData.answerKeyFinal) {
  console.warn('[Before You Sleep] Answer key masih SEMENTARA (scripts/quiz-data.js).');
}
