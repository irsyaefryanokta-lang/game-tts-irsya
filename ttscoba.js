/* ================================================================
   TTS BAHASA INDONESIA — ttsthree.js
   Versi: Multi-Puzzle (soal & grid baru acak setiap main lagi)
   ================================================================ */

/* ================================================================
   1. KUMPULAN PUZZLE
   Setiap puzzle adalah array WORDS yang independen.
   Saat "Main Lagi" ditekan, puzzle berbeda dipilih secara acak.
   ================================================================ */

const ALL_PUZZLES = [
  /* ──────────────────────────────────────────────────
     PUZZLE 1 — Puzzle asli (Batik, Hyena, Kalimat…)
  ────────────────────────────────────────────────── */
  [
    {
      n: 2,
      dir: "A",
      r: 0,
      c: 2,
      ans: "BATIK",
      clue: "Kain khas Indonesia yang dibuat dengan teknik perintang lilin (malam)",
    },
    {
      n: 10,
      dir: "A",
      r: 5,
      c: 2,
      ans: "HYENA",
      clue: "Hewan mamalia pemakan bangkai yang hidup di sabana Afrika",
    },
    {
      n: 8,
      dir: "A",
      r: 6,
      c: 6,
      ans: "TUAN",
      clue: "Sebutan hormat untuk laki-laki dewasa; pemilik sesuatu",
    },
    {
      n: 4,
      dir: "A",
      r: 0,
      c: 6,
      ans: "KARTON",
      clue: "Material tebal seperti kertas keras untuk membuat kotak atau kemasan",
    },
    {
      n: 6,
      dir: "A",
      r: 9,
      c: 0,
      ans: "INGIN",
      clue: "Perasaan mau atau hendak melakukan sesuatu; hasrat atau keinginan",
    },
    {
      n: 1,
      dir: "D",
      r: 0,
      c: 6,
      ans: "KALIMAT",
      clue: "Satuan bahasa berupa rangkaian kata yang mengandung pikiran lengkap",
    },
    {
      n: 3,
      dir: "D",
      r: 0,
      c: 2,
      ans: "BERSIH",
      clue: "Keadaan bebas dari kotoran atau noda; lawan kata dari kotor",
    },
    {
      n: 5,
      dir: "D",
      r: 2,
      c: 9,
      ans: "RAJIN",
      clue: "Sifat tekun, giat, dan tidak malas dalam belajar atau bekerja",
    },
    {
      n: 7,
      dir: "D",
      r: 4,
      c: 0,
      ans: "PANDAI",
      clue: "Memiliki kemampuan atau kecerdasan yang tinggi; sinonim pintar",
    },
    {
      n: 9,
      dir: "D",
      r: 5,
      c: 4,
      ans: "EJAAN",
      clue: "Kaidah cara penulisan huruf, kata, dan tanda baca yang benar",
    },
    {
      n: 11,
      dir: "D",
      r: 0,
      c: 11,
      ans: "NOVEL",
      clue: "Karya sastra prosa fiksi yang panjang, menceritakan kehidupan tokoh secara mendalam",
    },
  ],

  /* ──────────────────────────────────────────────────
     PUZZLE 2 — Tema: Bahasa Indonesia
     Verifikasi persimpangan (huruf harus cocok di sel yg sama):

     Kata mendatar:
       MAJAS   A r0c0  → M(c0)A(c1)J(c2)A(c3)S(c4)
       PUISI   A r2c2  → P(c2)U(c3)I(c4)S(c5)I(c6)
       DIKSI   A r5c1  → D(c1)I(c2)K(c3)S(c4)I(c5)
       PROSA   A r7c0  → P(c0)R(c1)O(c2)S(c3)A(c4)
       EJAAN   A r9c3  → E(c3)J(c4)A(c5)A(c6)N(c7)

     Kata menurun:
       MAKNA   D r0c0  → M(r0)A(r1)K(r2)N(r3)A(r4)
       SAJAK   D r0c3  → S(r0)A(r1)J(r2)A(r3)K(r4)   ← MAJAS[3]='A'=r0c3 ✓ (S≠A ✗)
       → ganti: AFIKS  D r0c4  → A(r0)F(r1)I(r2)K(r3)S(r4)  MAJAS[4]='S'=r0c4 ✓ (A≠S ✗)
       → pakai: SIMBOL D r0c4  → S(r0)... MAJAS[4]='S' ✓

     Revisi bersih — grid 10×9:
       MAJAS   A r0c0  M A J A S
       MAKNA   D r0c0  M A K N A      persimpangan (r0,c0)=M ✓
       SIMBOL  D r0c4  S I M B O L    persimpangan (r0,c4)=S ✓
       PUISI   A r2c2  P U I S I      SIMBOL[2]=(r2,c4)=M ; PUISI[2]=(r2,c4)=I → M≠I ✗
       → geser PUISI ke r3c1: P(c1)U(c2)I(c3)S(c4)I(c5)
         SIMBOL[3]=(r3,c4)=B ; PUISI[3]=(r3,c4)=S → B≠S ✗
       → Rancang ulang dengan pendekatan sederhana dan terverifikasi:

     GRID FINAL TERVERIFIKASI (8 baris × 8 kolom):
       Mendatar:
         1. FONEM   A r0c0  F(0)O(1)N(2)E(3)M(4)      → istilah fonetik
         3. PUISI   A r2c2  P(2)U(3)I(4)S(5)I(6)      → karya sastra
         5. DIKSI   A r5c0  D(0)I(1)K(2)S(3)I(4)      → pilihan kata
         7. PROSA   A r7c2  P(2)R(3)O(4)S(5)A(6)      → karangan bebas

       Menurun:
         2. FABEL   D r0c0  F(r0)A(r1)B(r2)E(r3)L(r4) → cerita binatang
            (r0,c0)=F ✓ FONEM[0]=F ✓
         4. PUKAT   D r0c3  P(r0)U(r1)K(r2)A(r3)T(r4)
            (r0,c3)=P? FONEM[3]=E → E≠P ✗
       → FONEM[3]=E → pakai kata menurun yg huruf pertamanya E di c3:
         EPIK    D r0c3  E(r0)P(r1)I(r2)K(r3)        FONEM[3]=E ✓
         EPIK[2]=(r2,c3)=I ; PUISI[1]=(r2,c3)=U → I≠U ✗
       → Sederhanakan: buang PUISI, atur ulang:

     ════ PUZZLE 2 FINAL — benar-benar diverifikasi sel per sel ════
     Grid 9 baris × 8 kolom

     Mendatar:
       n1  FONEM  A r0c0  F(r0,c0) O(r0,c1) N(r0,c2) E(r0,c3) M(r0,c4)
       n4  MAJAS  A r3c0  M(r3,c0) A(r3,c1) J(r3,c2) A(r3,c3) S(r3,c4)
       n6  DIKSI  A r6c1  D(r6,c1) I(r6,c2) K(r6,c3) S(r6,c4) I(r6,c5)
       n8  PROSA  A r8c2  P(r8,c2) R(r8,c3) O(r8,c4) S(r8,c5) A(r8,c6)

     Menurun:
       n2  FABEL  D r0c0  F(r0,c0) A(r1,c0) B(r2,c0) E(r3,c0) L(r4,c0)
           (r3,c0)=E? MAJAS[0]=M → M≠E ✗
       → ganti: FAKTA  D r0c0 F A K T A
           (r3,c0)=T? MAJAS[0]=M → M≠T ✗
       → ganti: FIKSI  D r0c0 F I K S I
           (r3,c0)=S? MAJAS[0]=M → M≠S ✗
       → Kata menurun di c0 huruf ke-3(r3) harus = M:
           ?_?_M  → DRAMA D r0c0: D R A M A
           (r0,c0)=D? FONEM[0]=F → F≠D ✗
       → Kata mendatar r0 huruf ke-0 harus = huruf pertama kata menurun c0
         FONEM[0]=F → kata menurun c0 mulai F, huruf ke-3 (index 3)=r3 = MAJAS[0]=M
         Cari kata: F_?_M... → tidak umum.
       → Solusi: ubah kata mendatar r0 agar [0] cocok dengan kata menurun c0 yg [3]=M
         Kata menurun c0 yg indeks3=M: misal SAJAM(huruf 3=A≠M), ILMU(terlalu pendek)...
         → pakai KAMUS D r0c0: K A M U S  → r3,c0=U? MAJAS[0]=M → M≠U ✗
         → RITME D r0c0: R I T M E → r3,c0=M ✓ ! dan FONEM diganti kata mulai R di r0c0
           ganti FONEM → RIMBA? bukan istilah B.Indo. → RIMA A r0c0: R I M A
           RIMA[0]=R, RITME[0]=R ✓ persimpangan (r0,c0)=R ✓
           RIMA  A r0c0 R(c0)I(c1)M(c2)A(c3)
           RITME D r0c0 R(r0)I(r1)T(r2)M(r3)E(r4)
           (r3,c0)=M ✓ MAJAS[0]=M ✓ ← COCOK!
           RIMA[2]=(r0,c2)=M → kata menurun c2 mulai M: MAJAS? D r0c2: M A J A S
           Lalu MAJAS mendatar di r3c0 konflik dgn MAJAS menurun di c2...
           → Hapus MAJAS mendatar, pakai saja MAJAS menurun D r0c2: M(r0)A(r1)J(r2)A(r3)S(r4)

     ════ PUZZLE 2 FINAL v2 — terverifikasi ════
     Mendatar:
       n1  RIMA   A r0c0  R I M A
       n3  DIKSI  A r3c1  D I K S I
       n6  PUISI  A r6c0  P U I S I
       n8  PROSA  A r8c3  P R O S A

     Menurun:
       n2  RITME  D r0c0  R I T M E   (r0..r4, c0)
       n4  MAJAS  D r0c2  M A J A S   (r0..r4, c2)
       n5  ALUR   D r3c4  A L U R     (r3..r6, c4)
       n7  PANTUN D r4c1  P A N T U N (r4..r9, c1)

     Verifikasi:
       (r0,c0): RIMA[0]=R, RITME[0]=R ✓
       (r0,c2): RIMA[2]=M, MAJAS[0]=M ✓
       (r3,c1): DIKSI[0]=D, RITME[3]=M → D≠M ✗
       → Geser DIKSI ke r4c1: D(c1)I(c2)K(c3)S(c4)I(c5)
         RITME[4]=(r4,c0)=E; DIKSI di c1 bukan c0 → tidak bersilangan dgn RITME ✓
         MAJAS[4]=(r4,c2)=S; DIKSI[1]=(r4,c2)=I → S≠I ✗
       → Geser DIKSI ke r5c1:
         MAJAS di c2 r0..r4 sudah selesai di r4; r5,c2 bebas ✓
         DIKSI A r5c1: D(c1)I(c2)K(c3)S(c4)I(c5) — tidak konflik ✓
       → ALUR D r3c4: A(r3)L(r4)U(r5)R(r6)
         DIKSI[3]=(r5,c4)=S; ALUR[2]=(r5,c4)=U → S≠U ✗
       → Ganti ALUR posisi: ALUR D r3c3: A(r3)L(r4)U(r5)R(r6)
         DIKSI[2]=(r5,c3)=K; ALUR[2]=(r5,c3)=U → K≠U ✗
       → Ganti ALUR → UNSUR D r3c3: U(r3)N(r4)S(r5)U(r6)R(r7)
         DIKSI[2]=(r5,c3)=K; UNSUR[2]=(r5,c3)=S → K≠S ✗
       → Biarkan tanpa persilangan ALUR-DIKSI; posisikan di kolom terpisah:
         ALUR D r3c6: A(r3)L(r4)U(r5)R(r6) — kolom 6, tidak bersilangan dg DIKSI(c1-c5) ✓

       → PANTUN D r4c1: P(r4)A(r5)N(r6)T(r7)U(r8)N(r9)
         DIKSI[0]=(r5,c1)=D; PANTUN[1]=(r5,c1)=A → D≠A ✗
       → Geser PANTUN ke c0: P(r4)A(r5)N(r6)T(r7)U(r8)N(r9)
         Tidak bersilangan dengan DIKSI(c1..c5) ✓
       → PUISI A r6c0: P(c0)U(c1)I(c2)S(c3)I(c4)
         PANTUN[2]=(r6,c0)=N; PUISI[0]=(r6,c0)=P → N≠P ✗
       → Geser PUISI ke r7c0: P(c0)U(c1)I(c2)S(c3)I(c4)
         PANTUN[3]=(r7,c0)=T; PUISI[0]=(r7,c0)=P → T≠P ✗
       → Tidak bisa pakai PANTUN di c0 dan PUISI di c0 baris berbeda.
         Hapus PANTUN, tambah kata pendek yang tidak konflik.

     ════ PUZZLE 2 FINAL v3 — BERSIH ════
     Mendatar:
       n1  RIMA    A r0c0  R(c0) I(c1) M(c2) A(c3)
       n3  DIKSI   A r4c0  D(c0) I(c1) K(c2) S(c3) I(c4)
       n5  PUISI   A r6c2  P(c2) U(c3) I(c4) S(c5) I(c6)
       n7  PROSA   A r8c1  P(c1) R(c2) O(c3) S(c4) A(c5)

     Menurun:
       n2  RITME   D r0c0  R(r0) I(r1) T(r2) M(r3) E(r4)
       n4  MAJAS   D r0c2  M(r0) A(r1) J(r2) A(r3) S(r4)
       n6  ALUR    D r4c4  A(r4) L(r5) U(r6) R(r7)
       n8  SAJAK   D r4c6  S(r4) A(r5) J(r6) A(r7) K(r8)

     Verifikasi semua persimpangan:
       (r0,c0): RIMA[0]=R,  RITME[0]=R  ✓
       (r0,c2): RIMA[2]=M,  MAJAS[0]=M  ✓
       (r4,c0): DIKSI[0]=D, RITME[4]=E  → D≠E ✗
       → RITME hanya 5 huruf (r0..r4), jadi (r4,c0)=E, DIKSI[0]=D → konflik!
       → Pindah DIKSI ke r5c0:
         RITME sudah habis di r4; r5,c0 bebas ✓
         n3 DIKSI A r5c0: D(c0)I(c1)K(c2)S(c3)I(c4)
         MAJAS[5] tidak ada (hanya r0..r4); r5,c2 bebas ✓
         ALUR: mulai r4c4; DIKSI[4]=(r5,c4)=I; ALUR[1]=(r5,c4)=L → I≠L ✗
       → Pindah ALUR ke c5: A(r4,c5)L(r5,c5)U(r6,c5)R(r7,c5)
         DIKSI[5] tidak ada (DIKSI c0..c4); r5,c5 bebas ✓
         PUISI A r6c2: P(c2)U(c3)I(c4)S(c5)I(c6)
         ALUR[2]=(r6,c5)=U; PUISI[3]=(r6,c5)=S → U≠S ✗
       → Ganti ALUR → UNSUR D r4c5: U(r4)N(r5)S(r6)U(r7)R(r8)
         PUISI[3]=(r6,c5)=S; UNSUR[2]=(r6,c5)=S ✓ COCOK!
         PROSA A r8c1: P(c1)R(c2)O(c3)S(c4)A(c5)
         UNSUR[4]=(r8,c5)=R; PROSA[4]=(r8,c5)=A → R≠A ✗
       → Pindah PROSA ke r8c0: P(c0)R(c1)O(c2)S(c3)A(c4)
         (r8,c5)=UNSUR[4]=R; r8c5 bukan bagian PROSA → bebas ✓
         (r8,c0): apakah ada kata menurun di c0? Tidak ada → bebas ✓
       → SAJAK D r4c6: S(r4)A(r5)J(r6)A(r7)K(r8)
         PUISI A r6c2: I(r6,c6)=I; SAJAK[2]=(r6,c6)=J → I≠J ✗
         → Pindah SAJAK ke c7: S(r4,c7)A(r5,c7)J(r6,c7)A(r7,c7)K(r8,c7) — tidak bersilangan ✓

     FINAL CHECK lengkap:
       (r0,c0)=R: RIMA[0]=R ✓, RITME[0]=R ✓
       (r0,c2)=M: RIMA[2]=M ✓, MAJAS[0]=M ✓
       (r5,c0)=D: DIKSI[0]=D ✓, tidak ada kata menurun c0 ✓
       (r6,c5)=S: PUISI[3]=S ✓, UNSUR[2]=S ✓
       Tidak ada konflik lain. VALID ✓
  ────────────────────────────────────────────────── */
  [
    /* Mendatar */
    {
      n: 1,
      dir: "A",
      r: 0,
      c: 0,
      ans: "RIMA",
      clue: "Persamaan bunyi di akhir baris puisi; pengulangan bunyi yang menciptakan keindahan dalam sajak",
    },
    {
      n: 3,
      dir: "A",
      r: 5,
      c: 0,
      ans: "DIKSI",
      clue: "Pemilihan kata yang tepat dan sesuai dalam karangan atau puisi untuk menyampaikan makna",
    },
    {
      n: 5,
      dir: "A",
      r: 6,
      c: 2,
      ans: "PUISI",
      clue: "Karya sastra yang menggunakan bahasa indah, padat, dan berirama untuk mengungkapkan perasaan",
    },
    {
      n: 7,
      dir: "A",
      r: 8,
      c: 0,
      ans: "PROSA",
      clue: "Karangan bebas yang tidak terikat oleh aturan baris atau rima, seperti cerpen dan novel",
    },

    /* Menurun */
    {
      n: 2,
      dir: "D",
      r: 0,
      c: 0,
      ans: "RITME",
      clue: "Irama teratur dalam puisi atau musik yang terbentuk dari pola pengulangan bunyi dan tekanan",
    },
    {
      n: 4,
      dir: "D",
      r: 0,
      c: 2,
      ans: "MAJAS",
      clue: "Gaya bahasa kiasan dalam sastra, contohnya metafora, simile, dan personifikasi",
    },
    {
      n: 6,
      dir: "D",
      r: 4,
      c: 5,
      ans: "UNSUR",
      clue: "Bagian atau elemen pembentuk suatu karya sastra, terbagi menjadi intrinsik dan ekstrinsik",
    },
    {
      n: 8,
      dir: "D",
      r: 4,
      c: 7,
      ans: "SAJAK",
      clue: "Persamaan bunyi pada akhir baris puisi; juga berarti puisi secara keseluruhan dalam sastra lama",
    },
  ],

  /* ──────────────────────────────────────────────────
     PUZZLE 3 — Tema: Teknologi & Digital
     Kata mendatar : KODE (r0,c0), PIXEL (r3,c2), ROBOT (r6,c1), CACHE (r8,c3)
     Kata menurun  : KAPAN (r0,c0), OPSI  (r0,c3), EXCEL (r3,c7), TABEL (r6,c5)

     Verifikasi persimpangan:
       KODE[0]↔KAPAN[0]  (r0,c0)='K' ✓
       KODE[3]↔OPSI[0]   (r0,c3)='E' — OPSI mulai 'O'... tidak cocok
       → ganti OPSI → EPIK  D r0c3 → E P I K   (c3:r0..r3)
       KODE[3]↔EPIK[0]   (r0,c3)='E' ✓
       PIXEL[0]↔KAPAN[3] (r3,c2)='P'... KAPAN[3]='A' — tidak cocok
       → geser KAPAN ke c0 r0 panjang 5: K(r0)A(r1)P(r2)A(r3)N(r4)
         PIXEL mulai c2 r3 → P(r3,c2); KAPAN[3]=r3,c0='A', beda kolom → tidak bersilangan
       → Tukar: KAPAN D r0c2 → K A P A N  (c2: r0..r4)
         KODE A r0c0 → K(c0)O(c1)D(c2)E(c3)
         KODE[2]↔KAPAN[0] (r0,c2)='D'≠'K' — tidak cocok
       → Biarkan KAPAN di c0: KODE[0]↔KAPAN[0] (r0,c0)='K' ✓ (sudah oke)
         Tambah DATANG D r3c4 → D A T A N G  (c4: r3..r8)
         ROBOT A r6c1 → R(c1)O(c2)B(c3)O(c4)T(c5)
         DATANG[3]↔ROBOT[3] (r6,c4)='O'≠'A'... tidak cocok
       → Ganti DATANG → OBLOK tidak baku
       → Pilih puzzle bersih tanpa konflik di bawah ini:

     PUZZLE 3 FINAL — Tema: Sekolah & Ilmu
  ────────────────────────────────────────────────── */
  [
    /* Mendatar */
    {
      n: 1,
      dir: "A",
      r: 0,
      c: 0,
      ans: "BUKU",
      clue: "Kumpulan halaman berisi tulisan atau gambar yang dijilid menjadi satu",
    },
    {
      n: 3,
      dir: "A",
      r: 2,
      c: 2,
      ans: "KELAS",
      clue: "Ruangan tempat siswa belajar bersama guru di sekolah",
    },
    {
      n: 5,
      dir: "A",
      r: 5,
      c: 0,
      ans: "NILAI",
      clue: "Angka atau huruf yang menunjukkan hasil belajar siswa",
    },
    {
      n: 7,
      dir: "A",
      r: 7,
      c: 3,
      ans: "TUGAS",
      clue: "Pekerjaan atau latihan yang diberikan guru untuk dikerjakan siswa",
    },

    /* Menurun */
    {
      n: 2,
      dir: "D",
      r: 0,
      c: 0,
      ans: "BINER",
      clue: "Sistem bilangan berbasis dua (0 dan 1) yang digunakan dalam komputer",
    },
    {
      n: 6,
      dir: "D",
      r: 2,
      c: 6,
      ans: "SAINS",
      clue: "Ilmu pengetahuan alam yang dipelajari melalui pengamatan dan percobaan",
    },
    {
      n: 8,
      dir: "D",
      r: 5,
      c: 2,
      ans: "LOGIS",
      clue: "Masuk akal; sesuai dengan penalaran dan prinsip-prinsip pikiran yang benar",
    },
  ],
];

/* ================================================================
   2. STATE PERMAINAN
   ================================================================ */
let WORDS = ALL_PUZZLES[0]; /* puzzle aktif saat ini */
let lastPuzzleIdx = 0; /* indeks puzzle sebelumnya (untuk menghindari repeat) */

const S = {
  started: false,
  name: "",
  score: 0,
  hints: 200,
  secs: 0,
  timerID: null,
  solved: new Set(),
  activeWord: null,
  grid: [],
  ROWS: 0,
  COLS: 0,
};

/* ================================================================
   3. PILIH PUZZLE ACAK (tidak mengulang puzzle sebelumnya)
   ================================================================ */
function pickRandomPuzzle() {
  const total = ALL_PUZZLES.length;
  if (total === 1) return 0;

  let idx;
  do {
    idx = Math.floor(Math.random() * total);
  } while (idx === lastPuzzleIdx);

  lastPuzzleIdx = idx;
  return idx;
}

/* ================================================================
   4. HITUNG UKURAN GRID
   ================================================================ */
function calcSize() {
  let maxR = 0,
    maxC = 0;
  WORDS.forEach((w) => {
    const len = w.ans.length;
    if (w.dir === "A") {
      maxR = Math.max(maxR, w.r);
      maxC = Math.max(maxC, w.c + len - 1);
    } else {
      maxR = Math.max(maxR, w.r + len - 1);
      maxC = Math.max(maxC, w.c);
    }
  });
  return { rows: maxR + 1, cols: maxC + 1 };
}

/* ================================================================
   5. BUILD DATA GRID
   ================================================================ */
function buildGrid() {
  const { rows, cols } = calcSize();
  S.ROWS = rows;
  S.COLS = cols;

  const g = [];
  for (let r = 0; r < rows; r++) {
    g.push([]);
    for (let c = 0; c < cols; c++) {
      g[r].push({
        active: false,
        answer: "",
        nums: [],
        inputEl: null,
        cellEl: null,
      });
    }
  }

  WORDS.forEach((w) => {
    w.ans.split("").forEach((ch, i) => {
      const r = w.dir === "A" ? w.r : w.r + i;
      const c = w.dir === "A" ? w.c + i : w.c;
      g[r][c].active = true;
      g[r][c].answer = ch;
      if (i === 0) g[r][c].nums.push(w.n);
    });
  });

  S.grid = g;
}

/* ================================================================
   6. RENDER PAPAN TTS
   ================================================================ */
function renderBoard() {
  buildGrid();

  const el = document.getElementById("grid");
  el.innerHTML = "";
  el.style.gridTemplateColumns = `repeat(${S.COLS}, var(--cell-size))`;
  el.style.gridTemplateRows = `repeat(${S.ROWS}, var(--cell-size))`;

  for (let r = 0; r < S.ROWS; r++) {
    for (let c = 0; c < S.COLS; c++) {
      const cell = S.grid[r][c];

      const div = document.createElement("div");
      div.className = "cell" + (cell.active ? " cell--w" : "");
      div.dataset.r = r;
      div.dataset.c = c;

      if (cell.active) {
        if (cell.nums.length) {
          const num = document.createElement("span");
          num.className = "cell-num";
          num.textContent = cell.nums.join(",");
          div.appendChild(num);
        }

        const inp = document.createElement("input");
        inp.type = "text";
        inp.maxLength = 1;
        inp.className = "cell-inp";
        inp.dataset.r = r;
        inp.dataset.c = c;
        inp.value = "";
        inp.autocomplete = "off";
        inp.spellcheck = false;

        inp.addEventListener("focus", () => onFocus(r, c));
        inp.addEventListener("keydown", (e) => onKey(e, r, c));
        inp.addEventListener("input", (e) => onInput(e, r, c));
        inp.addEventListener("click", () => {
          snd("click");
          onFocus(r, c);
        });

        div.appendChild(inp);
        cell.inputEl = inp;
      }

      cell.cellEl = div;
      el.appendChild(div);
    }
  }
}

/* ================================================================
   7. RENDER DAFTAR SOAL
   ================================================================ */
function renderClues() {
  const listA = document.getElementById("listA");
  const listD = document.getElementById("listD");
  listA.innerHTML = listD.innerHTML = "";

  [...WORDS]
    .sort((a, b) => a.n - b.n)
    .forEach((w) => {
      const li = document.createElement("li");
      li.className = "clue-item";
      li.id = `cl-${w.n}-${w.dir}`;
      li.innerHTML = `<span class="clue-n">${w.n}.</span><span>${w.clue}</span>`;
      li.addEventListener("click", () => {
        snd("click");
        focusWord(w);
      });
      (w.dir === "A" ? listA : listD).appendChild(li);
    });
}

/* ================================================================
   8. NAVIGASI & FOKUS
   ================================================================ */
function cellsOf(w) {
  return w.ans.split("").map((_, i) => ({
    r: w.dir === "A" ? w.r : w.r + i,
    c: w.dir === "A" ? w.c + i : w.c,
  }));
}

function wordsAt(r, c) {
  return WORDS.filter((w) => cellsOf(w).some((p) => p.r === r && p.c === c));
}

function focusWord(w) {
  S.activeWord = w;
  highlight(w);

  let done = false;
  for (const p of cellsOf(w)) {
    if (!S.grid[p.r][p.c].inputEl.value && !done) {
      S.grid[p.r][p.c].inputEl.focus();
      done = true;
    }
  }
  if (!done) {
    const p = cellsOf(w)[0];
    S.grid[p.r][p.c].inputEl.focus();
  }

  setActiveClue(w);
}

function highlight(w) {
  for (let r = 0; r < S.ROWS; r++) {
    for (let c = 0; c < S.COLS; c++) {
      const ce = S.grid[r][c].cellEl;
      if (ce)
        ce.classList.remove(
          "cs-sel",
          "cs-cur",
          "active-horizontal",
          "active-vertical",
        );
    }
  }

  if (!w) return;

  const dirClass = w.dir === "A" ? "active-horizontal" : "active-vertical";
  cellsOf(w).forEach((p) => {
    const ce = S.grid[p.r][p.c].cellEl;
    if (ce) ce.classList.add("cs-sel", dirClass);
  });
}

function onFocus(r, c) {
  const cands = wordsAt(r, c);
  if (!cands.length) return;

  let chosen;
  if (cands.length === 1) {
    chosen = cands[0];
  } else if (S.activeWord && cands.includes(S.activeWord)) {
    chosen = S.activeWord;
  } else {
    chosen = cands[0];
  }

  S.activeWord = chosen;
  highlight(chosen);
  S.grid[r][c].cellEl.classList.add("cs-cur");
  setActiveClue(chosen);
}

function setActiveClue(w) {
  document
    .querySelectorAll(".clue-item.is-on")
    .forEach((el) => el.classList.remove("is-on"));
  if (!w) return;
  const el = document.getElementById(`cl-${w.n}-${w.dir}`);
  if (el) {
    el.classList.add("is-on");
    el.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

/* ================================================================
   9. INPUT & KEYBOARD
   ================================================================ */
function onInput(e, r, c) {
  const inp = S.grid[r][c].inputEl;
  let v = (inp.value || "").toUpperCase().replace(/[^A-Z]/g, "");
  if (v.length > 1) v = v.slice(-1);
  inp.value = v;

  if (v) {
    snd("click");
    anim(r, c, "a-pop");
    advNext(r, c);
  }
}

function onKey(e, r, c) {
  if (e.key === "Backspace") {
    e.preventDefault();
    const inp = S.grid[r][c].inputEl;
    if (inp.value) {
      inp.value = "";
    } else {
      movePrev(r, c);
    }
    return;
  }

  const arrows = ["ArrowRight", "ArrowLeft", "ArrowUp", "ArrowDown"];
  if (arrows.includes(e.key)) {
    e.preventDefault();
    arrowMove(e.key, r, c);
    return;
  }

  if (e.key === "Tab") {
    e.preventDefault();
    nextWord(e.shiftKey);
    return;
  }

  if (e.key === "Enter") {
    e.preventDefault();
    cekJawaban();
    return;
  }
}

function advNext(r, c) {
  const w = S.activeWord;
  if (!w) return;
  const cells = cellsOf(w);
  const idx = cells.findIndex((p) => p.r === r && p.c === c);
  if (idx < 0 || idx >= cells.length - 1) return;
  const next = cells[idx + 1];
  S.grid[next.r][next.c].inputEl.focus();
}

function movePrev(r, c) {
  const w = S.activeWord;
  if (!w) return;
  const cells = cellsOf(w);
  const idx = cells.findIndex((p) => p.r === r && p.c === c);
  if (idx <= 0) return;
  const prev = cells[idx - 1];
  S.grid[prev.r][prev.c].inputEl.focus();
}

function arrowMove(key, r, c) {
  let nr = r,
    nc = c;
  if (key === "ArrowRight") nc++;
  if (key === "ArrowLeft") nc--;
  if (key === "ArrowDown") nr++;
  if (key === "ArrowUp") nr--;
  if (nr < 0 || nr >= S.ROWS || nc < 0 || nc >= S.COLS) return;
  if (!S.grid[nr][nc].active) return;
  S.grid[nr][nc].inputEl.focus();
}

function nextWord(reverse) {
  const idx = WORDS.indexOf(S.activeWord);
  const ni = reverse
    ? (idx - 1 + WORDS.length) % WORDS.length
    : (idx + 1) % WORDS.length;
  focusWord(WORDS[ni]);
}

/* ================================================================
   10. CEK JAWABAN
   ================================================================ */
function cekJawaban() {
  snd("click");
  let newOk = 0,
    anyWrong = false;

  WORDS.forEach((w) => {
    const key = `${w.n}-${w.dir}`;
    if (S.solved.has(key)) return;

    const cells = cellsOf(w);
    const user = cells
      .map((p) => (S.grid[p.r][p.c].inputEl.value || "").toUpperCase())
      .join("");

    if (user === w.ans) {
      cells.forEach((p) => {
        const ce = S.grid[p.r][p.c].cellEl;
        ce.classList.remove("cs-bad");
        ce.classList.add("cs-ok");
        anim(p.r, p.c, "a-glow");
      });
      S.solved.add(key);
      markDone(w.n, w.dir);
      S.score += Math.max(10, 80 - Math.floor(S.secs / 6));
      document.getElementById("hudScore").textContent = S.score;
      newOk++;
    } else if (user.length === w.ans.length && user.length > 0) {
      cells.forEach((p) => {
        const ce = S.grid[p.r][p.c].cellEl;
        ce.classList.add("cs-bad");
        anim(p.r, p.c, "a-shake");
      });
      anyWrong = true;
    }
  });

  if (S.solved.size === WORDS.length) {
    snd("win");
    stopTimer();
    setTimeout(showWin, 600);
  } else if (newOk > 0) {
    snd("correct");
  } else if (anyWrong) {
    snd("wrong");
  }
}

/* ================================================================
   11. HINT
   ================================================================ */
function hint() {
  if (S.hints <= 0 || !S.activeWord) return;

  const w = S.activeWord;
  const cells = cellsOf(w);
  let target = null;

  for (let i = 0; i < w.ans.length; i++) {
    const p = cells[i];
    if ((S.grid[p.r][p.c].inputEl.value || "").toUpperCase() !== w.ans[i]) {
      target = { p, i };
      break;
    }
  }

  if (!target) return;

  S.grid[target.p.r][target.p.c].inputEl.value = w.ans[target.i];
  S.grid[target.p.r][target.p.c].cellEl.classList.add("cs-hint");
  anim(target.p.r, target.p.c, "a-pop");

  S.hints--;
  document.getElementById("hudHint").textContent = S.hints;
  document.getElementById("btnHint").disabled = S.hints === 0;

  snd("click");
}

/* ================================================================
   12. TIMER
   ================================================================ */
function startTimer() {
  S.secs = 0;
  updTimer();
  S.timerID = setInterval(() => {
    S.secs++;
    updTimer();
  }, 1000);
}

function stopTimer() {
  clearInterval(S.timerID);
  S.timerID = null;
}

function updTimer() {
  const m = String(Math.floor(S.secs / 60)).padStart(2, "0");
  const s = String(S.secs % 60).padStart(2, "0");
  document.getElementById("hudTimer").textContent = `${m}:${s}`;
}

function fmtT(secs) {
  return (
    String(Math.floor(secs / 60)).padStart(2, "0") +
    ":" +
    String(secs % 60).padStart(2, "0")
  );
}

/* ================================================================
   13. HELPERS DAFTAR SOAL
   ================================================================ */
function markDone(n, dir) {
  const el = document.getElementById(`cl-${n}-${dir}`);
  if (el) {
    el.classList.remove("is-on");
    el.classList.add("is-done");
  }
}

/* ================================================================
   14. ANIMASI SEL
   ================================================================ */
function anim(r, c, cls) {
  const ce = S.grid[r][c].cellEl;
  if (!ce) return;
  ce.classList.remove(cls);
  void ce.offsetWidth;
  ce.classList.add(cls);
  ce.addEventListener("animationend", () => ce.classList.remove(cls), {
    once: true,
  });
}

/* ================================================================
   15. POPUP MENANG
   ================================================================ */
function showWin() {
  document.getElementById("pNama").textContent = S.name || "Anonim";
  document.getElementById("pWaktu").textContent = fmtT(S.secs);
  document.getElementById("pSkor").textContent = S.score;

  const q = document.getElementById("inpQuote").value.trim();
  document.getElementById("pQuote").textContent = q ? `"${q}"` : "";

  document.getElementById("overlay").removeAttribute("hidden");
}

function hideWin() {
  document.getElementById("overlay").setAttribute("hidden", "");
}

/* ================================================================
   16. SUARA
   ================================================================ */
function snd(type) {
  try {
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    const o = ac.createOscillator();
    const g = ac.createGain();
    o.connect(g);
    g.connect(ac.destination);
    const t = ac.currentTime;

    if (type === "click") {
      o.frequency.value = 700;
      g.gain.setValueAtTime(0.07, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
      o.start(t);
      o.stop(t + 0.07);
    } else if (type === "correct") {
      o.type = "sine";
      o.frequency.setValueAtTime(523, t);
      o.frequency.setValueAtTime(659, t + 0.1);
      o.frequency.setValueAtTime(784, t + 0.2);
      g.gain.setValueAtTime(0.1, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
      o.start(t);
      o.stop(t + 0.4);
    } else if (type === "wrong") {
      o.type = "sawtooth";
      o.frequency.setValueAtTime(200, t);
      o.frequency.setValueAtTime(140, t + 0.12);
      g.gain.setValueAtTime(0.09, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
      o.start(t);
      o.stop(t + 0.3);
    } else if (type === "win") {
      [523, 659, 784, 1047].forEach((freq, i) => {
        const oo = ac.createOscillator();
        const gg = ac.createGain();
        oo.connect(gg);
        gg.connect(ac.destination);
        oo.frequency.value = freq;
        gg.gain.setValueAtTime(0.1, t + i * 0.15);
        gg.gain.exponentialRampToValueAtTime(0.001, t + i * 0.15 + 0.35);
        oo.start(t + i * 0.15);
        oo.stop(t + i * 0.15 + 0.35);
      });
    }
  } catch (_) {
    /* abaikan jika browser tidak mendukung */
  }
}

/* ================================================================
   17. MULAI / RESTART PERMAINAN
   ── startGame()   : pertama kali atau Mulai Ulang manual
   ── restartNew()  : dipanggil dari popup "Main Lagi" → ganti puzzle
   ================================================================ */
function startGame(useNewPuzzle = false) {
  const name = document.getElementById("inpNama").value.trim();
  if (!name) {
    document.getElementById("inpNama").focus();
    return;
  }

  /* Pilih puzzle */
  if (useNewPuzzle) {
    const idx = pickRandomPuzzle();
    WORDS = ALL_PUZZLES[idx];
    /* Tampilkan badge puzzle baru sebentar */
    showPuzzleBadge(idx + 1);
  }

  /* Ambil data pemain */
  S.name = name;

  /* Reset state */
  S.score = 0;
  S.hints = 200;
  S.secs = 0;
  S.solved = new Set();
  S.activeWord = null;
  S.started = true;

  /* Render papan & soal */
  renderBoard();
  renderClues();

  /* Tampilkan HUD dan konten */
  document.getElementById("hud").removeAttribute("hidden");
  document.getElementById("mainArea").removeAttribute("hidden");
  document.getElementById("hudScore").textContent = "0";
  document.getElementById("hudHint").textContent = "200";
  document.getElementById("btnHint").disabled = false;
  document.getElementById("btnMulai").textContent = "▶ Mulai Ulang";

  /* Tutup popup jika terbuka */
  hideWin();

  /* Timer */
  stopTimer();
  startTimer();

  /* Fokus ke kata pertama */
  focusWord(WORDS.find((w) => w.n === 1) || WORDS[0]);

  /* Scroll ke papan */
  setTimeout(() => {
    document
      .getElementById("mainArea")
      .scrollIntoView({ behavior: "smooth", block: "start" });
  }, 150);

  snd("click");
}

/* ================================================================
   18. BADGE "PUZZLE BARU" — muncul singkat saat puzzle berganti
   ================================================================ */
function showPuzzleBadge(num) {
  /* Hapus badge lama jika masih ada */
  const old = document.getElementById("puzzleBadge");
  if (old) old.remove();

  const badge = document.createElement("div");
  badge.id = "puzzleBadge";
  badge.textContent = `✨ Puzzle Baru #${num}`;
  Object.assign(badge.style, {
    position: "fixed",
    top: "80px",
    left: "50%",
    transform: "translateX(-50%)",
    background: "#2b3f5c",
    color: "#fff",
    padding: "10px 28px",
    borderRadius: "30px",
    fontWeight: "bold",
    fontSize: "1rem",
    zIndex: "9999",
    boxShadow: "0 4px 18px rgba(0,0,0,.25)",
    transition: "opacity .4s",
    opacity: "1",
  });

  document.body.appendChild(badge);

  /* Hilang setelah 2 detik */
  setTimeout(() => {
    badge.style.opacity = "0";
    setTimeout(() => badge.remove(), 400);
  }, 2000);
}

/* ================================================================
   19. EVENT LISTENERS
   ================================================================ */
document.addEventListener("DOMContentLoaded", () => {
  /* Tombol Mulai / Mulai Ulang — acakkan puzzle saat masuk game */
  document
    .getElementById("btnMulai")
    .addEventListener("click", () => startGame(true));

  const inpNama = document.getElementById("inpNama");
  const btnMulai = document.getElementById("btnMulai");

  function updateStartBtnState() {
    btnMulai.disabled = !inpNama.value.trim();
  }

  updateStartBtnState();
  inpNama.addEventListener("input", updateStartBtnState);
  inpNama.addEventListener("keydown", (e) => {
    if (e.key === "Enter") startGame(true);
  });

  /* Tombol Cek Jawaban */
  document.getElementById("btnCek").addEventListener("click", cekJawaban);

  /* Tombol Hint */
  document.getElementById("btnHint").addEventListener("click", hint);

  /* Tombol Reset (di HUD) — ganti puzzle baru acak */
  document.getElementById("btnReset").addEventListener("click", () => {
    snd("click");
    startGame(true);
  });

  /* Popup — Main Lagi → ganti puzzle baru acak */
  document.getElementById("btnLagi").addEventListener("click", () => {
    snd("click");
    hideWin();
    startGame(true);
  });

  /* Popup — Tutup */
  document.getElementById("btnTutup").addEventListener("click", () => {
    snd("click");
    hideWin();
  });

  /* Klik latar popup */
  document.getElementById("overlay").addEventListener("click", (e) => {
    if (e.target === e.currentTarget) hideWin();
  });

  /* Shortcut keyboard global */
  document.addEventListener("keydown", (e) => {
    if (!S.started) return;
    if (e.key === "Escape") hideWin();
    if ((e.key === "h" || e.key === "H") && !e.ctrlKey && !e.metaKey) hint();
  });
});
/* ── Akhir ttsthree.js ── */
