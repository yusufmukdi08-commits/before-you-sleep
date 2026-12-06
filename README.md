# Before You Sleep 🌙

Website interaktif romantis (HTML + CSS + vanilla JS, tanpa build step) — welcome → siap → intro sinematik → quiz Denny Caknan → ending.

## Preview lokal
```bash
python3 -m http.server 8000      # lalu buka http://localhost:8000
# atau: npx serve .
```
Mode developer (panel navigasi scene, simulasi skor, reset): `http://localhost:8000/?preview=true`
Panel DEV tidak muncul tanpa parameter itu. Ini hanya alat dev, bukan pengaman hadiah.

## Deploy (Vercel)
Static site: Framework Preset **Other**, tanpa build command, output directory `.` (root).

## Apa yang diedit & di mana
| Mau ganti | File |
|---|---|
| Semua teks/copy, durasi tiap frame intro, timing animasi, path foto | `scripts/config.js` |
| Pertanyaan, pilihan jawaban, **kunci jawaban (`correct`)**, path audio | `scripts/quiz-data.js` |
| Hadiah asli + success ending | `scripts/reward.js` |
| Warna / layout | `styles/main.css` (variabel di `:root`) |
| Animasi | `styles/animations.css` |

### Foto Denny Caknan
Simpan sebagai `assets/images/denny.jpg` (path di `config.js` → `assets.dennyPhoto`). Selama belum ada, otomatis pakai `denny-placeholder.svg`.

### Audio (Q1, Q3, Q5)
Taruh file sendiri (tidak ada audio yang diunduh/dibuat otomatis):
```
assets/audio/question-01.mp3
assets/audio/question-03.mp3
assets/audio/question-05.mp3
```
Audio autoplay, loop selama pertanyaan, berhenti saat pindah soal (hanya 1 elemen audio). Kalau autoplay diblokir browser, tombol play berdenyut. Kalau file belum ada, muncul catatan placeholder dan quiz tetap jalan.
Mau menambah audio ke soal lain: isi `audio: 'assets/audio/xxx.mp3'` di soal tersebut.

### ⚠️ Kunci jawaban SEMENTARA
Semua `correct` di `quiz-data.js` saat ini `'A'` (dev only). Isi jawaban benar, lalu set `answerKeyFinal: true`. Lirik placeholder (`[Placeholder lirik A]`) juga perlu kamu ganti sendiri.

### Aturan skor
`passScore: 4` di `config.js`. Skor 4–5 → success, 0–3 → failed. Skor tidak ditampilkan selama quiz.

## Struktur
```
index.html
styles/main.css  styles/animations.css
scripts/config.js  quiz-data.js  scene-controller.js  audio-controller.js
        reward.js  app.js  illustrations.js  preview.js
assets/images/  assets/audio/
```
Reduced-motion didukung (`prefers-reduced-motion`): animasi dimatikan tapi alur tetap berjalan.
