
export type GrammarLesson = {
  pattern: string;
  meaning: string;
  explanation: string;
  example?: string;
  translation?: string;
};

export type GrammarChapter = {
  bab: number;
  title: string;
  lessons: GrammarLesson[];
};

export const grammarTB1: GrammarChapter[] = [
  {
    bab: 1,
    title: "Pengenalan Kalimat Formal",
    lessons: [
      { pattern: "입니다 / 입니까?", meaning: "Adalah / Apakah?", explanation: "Bentuk formal untuk menyatakan atau menanyakan identitas." },
      { pattern: "은 / 는", meaning: "Partikel topik", explanation: "Menandai topik yang sedang dibicarakan dalam kalimat." }
    ]
  },
  {
    bab: 2,
    title: "Kalimat Informal",
    lessons: [
      { pattern: "이에요 / 예요", meaning: "Adalah / Apakah?", explanation: "Bentuk sopan informal untuk menyatakan atau menanyakan sesuatu." },
      { pattern: "이 / 가 아니에요", meaning: "Bukan", explanation: "Digunakan untuk menyatakan bahwa sesuatu bukanlah hal yang dimaksud." }
    ]
  },
  {
    bab: 3,
    title: "Keberadaan dan Lokasi",
    lessons: [
      { pattern: "이 / 가 있어요, 없어요", meaning: "Ada / Tidak ada", explanation: "Menyatakan keberadaan atau kepemilikan sesuatu." },
      { pattern: "에 (장소)", meaning: "Di (tempat)", explanation: "Partikel yang menunjukkan lokasi atau tempat keberadaan." }
    ]
  },
  {
    bab: 4,
    title: "Kalimat Informal dan Objek",
    lessons: [
      { pattern: "아요 / 어요", meaning: "Akhiran kalimat sopan informal", explanation: "Digunakan untuk penjelasan, pertanyaan, perintah, dan permintaan." },
      { pattern: "을 / 를", meaning: "Partikel objek", explanation: "Menandai objek yang dikenai tindakan." }
    ]
  },
  {
    bab: 5,
    title: "Waktu dan Bentuk Lampau",
    lessons: [
      { pattern: "에 (시간)", meaning: "Pada (waktu)", explanation: "Melekat pada kata benda untuk menunjukkan waktu terjadinya sesuatu." },
      { pattern: "았 / 었어요", meaning: "Telah / Sudah", explanation: "Digunakan untuk menyatakan kejadian di masa lampau." }
    ]
  },
  {
    bab: 6,
    title: "Kalimat Formal dan Tempat",
    lessons: [
      { pattern: "(스)ㅂ니다 / (스)ㅂ니까?", meaning: "Akhiran formal", explanation: "Digunakan untuk kalimat pernyataan dan pertanyaan formal." },
      { pattern: "에서", meaning: "Di / Dari tempat", explanation: "Dalam rangkuman buku ini diperkenalkan sebagai penanda tempat atau arah ke." }
    ]
  },
  {
    bab: 7,
    title: "Perubahan Kata dan Negasi",
    lessons: [
      { pattern: "ㅂ 불규칙", meaning: "Perubahan ㅂ menjadi 우", explanation: "Pada kata tertentu yang berakhiran ㅂ, bentuknya berubah ketika mendapat akhiran tertentu." },
      { pattern: "안", meaning: "Tidak", explanation: "Diletakkan sebelum kata kerja atau kata sifat untuk menyatakan negasi." }
    ]
  },
  {
    bab: 8,
    title: "Bentuk Hormat dan Penghubung",
    lessons: [
      { pattern: "(으)십니다 / 께서", meaning: "Bentuk hormat", explanation: "Digunakan untuk menghormati subjek atau orang yang dibicarakan." },
      { pattern: "고", meaning: "Dan", explanation: "Menghubungkan dua atau lebih keadaan maupun tindakan." }
    ]
  },
  {
    bab: 9,
    title: "Permintaan dan Penghubung Kata Benda",
    lessons: [
      { pattern: "주세요", meaning: "Tolong beri", explanation: "Digunakan untuk meminta sesuatu dengan sopan." },
      { pattern: "하고", meaning: "Dan", explanation: "Menghubungkan dua kata benda." }
    ]
  },
  {
    bab: 10,
    title: "Ekspresi dan Permintaan",
    lessons: [
      { pattern: "네요", meaning: "Wah!", explanation: "Digunakan untuk mengungkapkan kekaguman atau kesan terhadap sesuatu." },
      { pattern: "아 / 어 주세요", meaning: "Tolong", explanation: "Digunakan untuk meminta seseorang melakukan sesuatu." }
    ]
  },
  {
    bab: 11,
    title: "Kewajiban dan Janji",
    lessons: [
      { pattern: "아 / 어야 돼요", meaning: "Harus", explanation: "Menyatakan kewajiban atau sesuatu yang harus dilakukan." },
      { pattern: "(으)ㄹ게요", meaning: "Akan", explanation: "Menyatakan niat atau janji pembicara." }
    ]
  },
  {
    bab: 12,
    title: "Alat dan Alasan",
    lessons: [
      { pattern: "(으)로", meaning: "Dengan / Menggunakan", explanation: "Menunjukkan alat, kendaraan, bahan, atau cara." },
      { pattern: "아서 / 어서", meaning: "Karena", explanation: "Menghubungkan alasan dengan akibat." }
    ]
  },
  {
    bab: 13,
    title: "Rencana dan Ketidakmampuan",
    lessons: [
      { pattern: "(으)ㄹ 거예요", meaning: "Akan", explanation: "Menyatakan rencana atau perkiraan di masa depan." },
      { pattern: "못", meaning: "Tidak bisa", explanation: "Menyatakan ketidakmampuan melakukan sesuatu." }
    ]
  },
  {
    bab: 14,
    title: "Arah dan Perintah Sopan",
    lessons: [
      { pattern: "(으)로", meaning: "Ke arah", explanation: "Menunjukkan arah atau tujuan perpindahan." },
      { pattern: "(으)세요", meaning: "Silakan / Tolong", explanation: "Akhiran untuk memberikan perintah atau permintaan dengan sopan." }
    ]
  },
  {
    bab: 15,
    title: "Sedang Melakukan dan Kata Penghubung",
    lessons: [
      { pattern: "고 있어요", meaning: "Sedang", explanation: "Menyatakan kegiatan atau keadaan yang sedang berlangsung." },
      { pattern: "(으)ㄴ / ㄴ", meaning: "Yang", explanation: "Menghubungkan kata sifat dengan kata benda." }
    ]
  },
  {
    bab: 16,
    title: "Keinginan dan Pertentangan",
    lessons: [
      { pattern: "고 싶어요", meaning: "Ingin", explanation: "Menyatakan keinginan untuk melakukan sesuatu." },
      { pattern: "지만", meaning: "Tetapi", explanation: "Menghubungkan dua kalimat yang memiliki makna berlawanan." }
    ]
  },
  {
    bab: 17,
    title: "Waktu dan Maksud",
    lessons: [
      { pattern: "(으)ㄹ 때", meaning: "Ketika / Saat", explanation: "Menunjukkan waktu terjadinya suatu tindakan." },
      { pattern: "(으)려고 해요", meaning: "Hendak", explanation: "Menyatakan maksud atau rencana melakukan sesuatu." }
    ]
  },
  {
    bab: 18,
    title: "Mengubah Kata Kerja Menjadi Kata Benda",
    lessons: [
      { pattern: "는 것", meaning: "Kegiatan / Hal", explanation: "Mengubah kata kerja menjadi bentuk kata benda." },
      { pattern: "(으)ㄹ까요?", meaning: "Bagaimana kalau? / Sebaiknya?", explanation: "Digunakan untuk mengajak atau meminta pendapat." }
    ]
  },
  {
    bab: 19,
    title: "Saran dan Urutan Kegiatan",
    lessons: [
      { pattern: "아 / 어 보세요", meaning: "Cobalah", explanation: "Digunakan untuk menyarankan seseorang mencoba sesuatu." },
      { pattern: "아서 / 어서", meaning: "Lalu", explanation: "Menghubungkan dua tindakan yang dilakukan secara berurutan." }
    ]
  },
  {
    bab: 20,
    title: "Kegiatan Berlangsung dan Ajakan",
    lessons: [
      { pattern: "고 있어요", meaning: "Sedang", explanation: "Menyatakan tindakan yang sedang berlangsung." },
      { pattern: "(으)ㄹ래요?", meaning: "Mau? / Maukah?", explanation: "Digunakan untuk menanyakan kemauan atau mengungkapkan pilihan." }
    ]
  },
  {
    bab: 21,
    title: "Pengandaian dan Larangan",
    lessons: [
      { pattern: "(으)면", meaning: "Jika / Kalau", explanation: "Menyatakan syarat atau pengandaian." },
      { pattern: "지 마세요", meaning: "Jangan", explanation: "Digunakan untuk menyampaikan larangan dengan sopan." }
    ]
  },
  {
    bab: 22,
    title: "Alasan dan Urutan Waktu",
    lessons: [
      { pattern: "(으)니까", meaning: "Karena", explanation: "Menyatakan alasan dari kejadian atau tindakan berikutnya." },
      { pattern: "(으)ㄴ 후에", meaning: "Setelah", explanation: "Menyatakan tindakan yang dilakukan setelah tindakan sebelumnya selesai." }
    ]
  },
  {
    bab: 23,
    title: "Penghubung Kalimat dan Penegasan",
    lessons: [
      { pattern: "는데 / 은데 / ㄴ데", meaning: "Karena / Sedangkan", explanation: "Menghubungkan kalimat dengan memberikan latar belakang atau alasan." },
      { pattern: "지요?", meaning: "Kan?", explanation: "Digunakan untuk meminta persetujuan atau menegaskan sesuatu." }
    ]
  },
  {
    bab: 24,
    title: "Maksud dan Syarat",
    lessons: [
      { pattern: "(으)려고", meaning: "Berencana / Bermaksud", explanation: "Menyatakan maksud melakukan suatu tindakan." },
      { pattern: "(으)면 돼요", meaning: "Cukup / Boleh", explanation: "Menyatakan bahwa suatu tindakan sudah cukup atau diperbolehkan." }
    ]
  },
  {
    bab: 25,
    title: "Tujuan dan Alasan",
    lessons: [
      { pattern: "(으)러", meaning: "Untuk", explanation: "Menunjukkan tujuan dari suatu perpindahan." },
      { pattern: "기 때문에", meaning: "Karena", explanation: "Menyatakan penyebab atau alasan suatu kejadian." }
    ]
  },
  {
    bab: 26,
    title: "Izin dan Pertentangan",
    lessons: [
      { pattern: "아 / 어도 돼요", meaning: "Boleh", explanation: "Digunakan untuk meminta atau memberikan izin." },
      { pattern: "는데 / 은데 / ㄴ데", meaning: "Tetapi / Sedangkan", explanation: "Menghubungkan dua informasi yang memiliki perbedaan atau pertentangan." }
    ]
  },
  {
    bab: 27,
    title: "Keterangan dan Pengalaman",
    lessons: [
      { pattern: "는", meaning: "Yang", explanation: "Menghubungkan kata kerja dengan kata benda." },
      { pattern: "아 / 어 봤어요", meaning: "Pernah mencoba", explanation: "Menyatakan pengalaman pernah melakukan sesuatu." }
    ]
  },
  {
    bab: 28,
    title: "Urutan dan Kemampuan",
    lessons: [
      { pattern: "고 나서", meaning: "Setelah", explanation: "Menunjukkan tindakan yang dilakukan setelah tindakan sebelumnya selesai." },
      { pattern: "(으)ㄹ 줄 알아요 / 몰라요", meaning: "Tahu / Tidak tahu caranya", explanation: "Menyatakan kemampuan atau ketidaktahuan melakukan sesuatu." }
    ]
  },
  {
    bab: 29,
    title: "Kemampuan dan Larangan",
    lessons: [
      { pattern: "(으)ㄹ 수 있어요 / 없어요", meaning: "Bisa / Tidak bisa", explanation: "Menyatakan kemampuan atau kemungkinan melakukan sesuatu." },
      { pattern: "(으)면 안 돼요", meaning: "Tidak boleh", explanation: "Digunakan untuk menyatakan larangan." }
    ]
  },
  {
    bab: 30,
    title: "Perkiraan, Kemudahan, dan Kesulitan",
    lessons: [
      { pattern: "는 것 같아요 / 은 것 같아요 / ㄴ 것 같아요", meaning: "Sepertinya", explanation: "Digunakan untuk menyatakan dugaan atau perkiraan berdasarkan suatu keadaan." },
      { pattern: "기 쉽다 / 기 어렵다", meaning: "Mudah / Sulit untuk", explanation: "Menyatakan tingkat kemudahan atau kesulitan melakukan suatu tindakan. Bentuk 기 juga dapat berfungsi seperti 는 것이." }
    ]
  }
];

