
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

export const grammarTB2: GrammarChapter[] = [
  {
    bab: 31,
    title: "Penampilan dan Cara Melakukan Sesuatu",
    lessons: [
      {
        pattern: "아/어 보이다",
        meaning: "Terlihat",
        explanation: "Menyatakan kesan atau dugaan berdasarkan sesuatu yang terlihat.",
        example: "작업복이 좀 작아 보이는데 불편하지 않아요?",
        translation: "Baju kerja terlihat sedikit kecil, apakah tidak nyaman?"
      },
      {
        pattern: "게",
        meaning: "Dengan / Secara",
        explanation: "Menunjukkan cara melakukan suatu tindakan."
      }
    ]
  },
  {
    bab: 32,
    title: "Penegasan dan Hasil Tindakan",
    lessons: [
      {
        pattern: "잖아요",
        meaning: "Kan",
        explanation: "Digunakan untuk menyampaikan sesuatu yang dianggap sudah diketahui lawan bicara.",
        example: "밤에는 세탁기를 돌리지 마세요, 시끄럽잖아요.",
        translation: "Jangan menyalakan mesin cuci pada malam hari, kan berisik."
      },
      {
        pattern: "아/어 놓다",
        meaning: "Melakukan dan membiarkan hasilnya",
        explanation: "Menunjukkan hasil suatu tindakan yang tetap berlangsung setelah tindakan selesai.",
        example: "밥을 먹은 후에 식탁을 닦아 놓았어요.",
        translation: "Setelah makan, saya sudah membersihkan meja makan."
      }
    ]
  },
  {
    bab: 33,
    title: "Kecenderungan dan Alasan",
    lessons: [
      {
        pattern: "는 편이다 / 은 편이다 / ㄴ 편이다",
        meaning: "Cenderung / Termasuk",
        explanation: "Menggolongkan seseorang atau sesuatu ke dalam suatu kecenderungan.",
        example: "저는 고향에 자주 가는 편이에요.",
        translation: "Saya termasuk sering pergi ke kampung halaman."
      },
      {
        pattern: "거든요",
        meaning: "Karena / Soalnya",
        explanation: "Menjelaskan alasan dari suatu peristiwa.",
        example: "이 식당 인기가 많아요. 음식이 싸고 맛있거든요.",
        translation: "Restoran ini populer karena makanannya murah dan enak."
      }
    ]
  },
  {
    bab: 34,
    title: "Pengalaman dan Kalimat Tidak Langsung",
    lessons: [
      {
        pattern: "던데요",
        meaning: "Setahuku / Seingatku",
        explanation: "Menyampaikan fakta atau kesan yang ditemukan atau dialami langsung.",
        example: "어제 본 영화가 재미있던데요.",
        translation: "Film yang saya tonton kemarin ternyata menarik."
      },
      {
        pattern: "ㄴ/는다고 하다, 다고 하다, (이)라고 하다",
        meaning: "Katanya / Berkata bahwa",
        explanation: "Menyampaikan informasi yang didengar dari orang lain. Bentuknya menyesuaikan jenis kata."
      }
    ]
  },
  {
    bab: 35,
    title: "Ajakan dan Kata Benda yang Akan",
    lessons: [
      {
        pattern: "(으)ㅂ시다",
        meaning: "Mari / Ayo",
        explanation: "Mengajak atau menganjurkan orang lain melakukan sesuatu.",
        example: "작업할 때는 반드시 작업복을 입읍시다.",
        translation: "Saat bekerja, mari kita selalu memakai pakaian kerja."
      },
      {
        pattern: "을/ㄹ",
        meaning: "Yang akan",
        explanation: "Menghubungkan kata kerja dengan kata benda untuk menunjukkan tindakan yang akan dilakukan.",
        example: "제품을 담을 상자가 필요해요.",
        translation: "Saya membutuhkan kardus untuk memasukkan produk."
      }
    ]
  },
  {
    bab: 36,
    title: "Keterangan Lampau dan Niat",
    lessons: [
      {
        pattern: "은/ㄴ",
        meaning: "Yang telah",
        explanation: "Menghubungkan kata kerja dengan kata benda untuk menunjukkan tindakan yang telah terjadi.",
        example: "완충재로 싼 제품은 저한테 주세요.",
        translation: "Berikan kepada saya produk yang telah dibungkus dengan bahan pelindung."
      },
      {
        pattern: "겠습니다 / 겠습니까?",
        meaning: "Akan / Mau",
        explanation: "Menyatakan keinginan atau niat melakukan sesuatu dalam waktu dekat.",
        example: "다음부터 회사에 일찍 오겠습니다.",
        translation: "Mulai berikutnya saya akan datang lebih awal ke perusahaan."
      }
    ]
  },
  {
    bab: 37,
    title: "Pertentangan dan Ajakan Tidak Langsung",
    lessons: [
      {
        pattern: "아도/어도",
        meaning: "Meskipun / Walaupun",
        explanation: "Menghubungkan dua keadaan yang bertentangan.",
        example: "잔업 후에는 늦잠을 자도 피곤해요.",
        translation: "Setelah lembur, meskipun tidur lebih lama tetap merasa lelah."
      },
      {
        pattern: "자고 하다",
        meaning: "Mengajak untuk",
        explanation: "Menyampaikan ajakan seseorang secara tidak langsung.",
        example: "반장님께서 다음 주에 회식을 하자고 하셨어요.",
        translation: "Pak mandor mengajak untuk makan bersama minggu depan."
      }
    ]
  },
  {
    bab: 38,
    title: "Dua Kegiatan Bersamaan",
    lessons: [
      {
        pattern: "(으)면서 / 면서",
        meaning: "Sambil / Sekaligus",
        explanation: "Menghubungkan dua kegiatan yang dilakukan pada waktu bersamaan. Untuk kata benda digunakan (이)면서.",
        example: "마두 씨는 항상 웃으면서 이야기를 해요.",
        translation: "Madu selalu berbicara sambil tersenyum."
      },
      {
        pattern: "는 중이다",
        meaning: "Sedang",
        explanation: "Menunjukkan kegiatan yang sedang berlangsung. Dengan kata benda dapat menggunakan 중이다.",
        example: "지금 트럭에 제품을 싣는 중입니다.",
        translation: "Sekarang sedang memuat produk ke truk."
      }
    ]
  },
  {
    bab: 39,
    title: "Perintah Tidak Langsung dan Sebelum",
    lessons: [
      {
        pattern: "(으)라고 하다 / 라고 하다",
        meaning: "Menyuruh untuk",
        explanation: "Menyampaikan perintah orang lain secara tidak langsung. Larangan dapat menggunakan 지 말라고 하다."
      },
      {
        pattern: "기 전에",
        meaning: "Sebelum",
        explanation: "Menunjukkan bahwa suatu tindakan dilakukan sebelum tindakan lainnya.",
        example: "작업을 시작하기 전에 먼저 작업복을 입어요.",
        translation: "Sebelum mulai bekerja, pakailah pakaian kerja terlebih dahulu."
      }
    ]
  },
  {
    bab: 40,
    title: "Penggantian dan Dugaan",
    lessons: [
      {
        pattern: "는 대신에 / 대신에",
        meaning: "Sebagai ganti",
        explanation: "Menyatakan penggantian suatu tindakan atau benda dengan tindakan atau benda lain.",
        example: "망치로 두드리는 대신에 드라이버로 조여 보세요.",
        translation: "Sebagai ganti memukul dengan palu, cobalah mengencangkannya dengan obeng."
      },
      {
        pattern: "나 보다 / 은가 보다 / ㄴ가 보다",
        meaning: "Sepertinya / Aku rasa",
        explanation: "Menyatakan dugaan berdasarkan fakta atau situasi yang terlihat.",
        example: "오늘도 야근을 해요? 일이 많은가 봐요.",
        translation: "Hari ini lembur lagi? Sepertinya pekerjaannya banyak."
      }
    ]
  },
  {
    bab: 41,
    title: "Pilihan dan Keharusan",
    lessons: [
      {
        pattern: "거나",
        meaning: "Atau",
        explanation: "Menghubungkan dua atau lebih pilihan tindakan atau keadaan.",
        example: "작업장에서 소리를 지르거나 짜증을 내면 안 돼요.",
        translation: "Tidak boleh berteriak atau menunjukkan kekesalan di tempat kerja."
      },
      {
        pattern: "이나 / 나",
        meaning: "Atau / Saja",
        explanation: "Menghubungkan dua kata benda sebagai pilihan atau menyatakan pilihan tanpa membedakan."
      },
      {
        pattern: "아야/어야",
        meaning: "Harus",
        explanation: "Menyatakan keharusan melakukan sesuatu.",
        example: "지금 출발해야 회사에 늦지 않을 거예요.",
        translation: "Harus berangkat sekarang agar tidak terlambat ke perusahaan."
      }
    ]
  },
  {
    bab: 42,
    title: "Kekhawatiran dan Pertanyaan Tidak Langsung",
    lessons: [
      {
        pattern: "(으)ㄹ까 봐",
        meaning: "Khawatir akan",
        explanation: "Menyatakan kekhawatiran terhadap kemungkinan sesuatu terjadi.",
        example: "작업 중에 실수를 할까 봐 걱정돼요.",
        translation: "Saya khawatir melakukan kesalahan saat bekerja."
      },
      {
        pattern: "느냐고 하다 / 으냐고 하다 / 냐고 하다",
        meaning: "Dia bertanya",
        explanation: "Menyampaikan pertanyaan seseorang secara tidak langsung.",
        example: "프엉 씨가 지금 어디에 있느냐고 했어요.",
        translation: "Phuong bertanya sekarang ada di mana."
      }
    ]
  },
  {
    bab: 43,
    title: "Dugaan dan Perkiraan",
    lessons: [
      {
        pattern: "(으)ㄹ 텐데",
        meaning: "Mungkin / Barangkali",
        explanation: "Menyatakan dugaan atau perkiraan terhadap keadaan.",
        example: "날씨가 추울 텐데 옷을 따뜻하게 입고 가세요.",
        translation: "Mungkin cuacanya dingin, jadi pergilah dengan memakai pakaian hangat."
      },
      {
        pattern: "(으)ㄹ걸요",
        meaning: "Mungkin / Sepertinya",
        explanation: "Akhiran lisan untuk menyatakan asumsi atau dugaan.",
        example: "오늘 작업한 상품을 내일 오전에 출고할걸요.",
        translation: "Sepertinya produk yang dikerjakan hari ini akan dikirim besok pagi."
      }
    ]
  },
  {
    bab: 44,
    title: "Niat Kuat dan Tujuan",
    lessons: [
      {
        pattern: "아/어야겠다",
        meaning: "Harus / Sepertinya perlu",
        explanation: "Menyatakan niat kuat untuk melakukan sesuatu atau merasa perlu melakukan tindakan.",
        example: "작업장에 냄새가 좀 심해서 창문을 열어야겠어요.",
        translation: "Bau di tempat kerja cukup menyengat, jadi saya harus membuka jendela."
      },
      {
        pattern: "도록",
        meaning: "Agar / Supaya",
        explanation: "Menyatakan tujuan, hasil, atau cara suatu tindakan.",
        example: "누수가 생기지 않도록 관을 잘 연결해야 돼요.",
        translation: "Pipa harus disambungkan dengan baik agar tidak terjadi kebocoran."
      }
    ]
  },
  {
    bab: 45,
    title: "Keinginan dan Larangan",
    lessons: [
      {
        pattern: "(으)ㄹ까 하다",
        meaning: "Ingin / Berniat",
        explanation: "Menyatakan niat yang belum diputuskan secara pasti.",
        example: "내일은 밭에 씨앗을 뿌릴까 해요.",
        translation: "Besok saya berniat menaburkan benih di ladang."
      },
      {
        pattern: "지 말고",
        meaning: "Jangan ... tetapi",
        explanation: "Meminta seseorang tidak melakukan tindakan pertama dan melakukan tindakan lain sebagai gantinya.",
        example: "사과를 상자에 담지 말고 분류 작업부터 하세요.",
        translation: "Jangan masukkan apel ke kardus, lakukan pekerjaan pengelompokan terlebih dahulu."
      }
    ]
  },
  {
    bab: 46,
    title: "Pengalaman dan Membuat Seseorang Melakukan Sesuatu",
    lessons: [
      {
        pattern: "은/ㄴ 적이 있다/없다",
        meaning: "Pernah / Tidak pernah",
        explanation: "Menyatakan pengalaman melakukan sesuatu di masa lampau.",
        example: "떡볶이를 먹어 본 적이 없어요.",
        translation: "Saya belum pernah mencoba makan tteokbokki."
      },
      {
        pattern: "게 하다",
        meaning: "Membuat / Menyuruh",
        explanation: "Menyatakan membuat atau mengizinkan seseorang melakukan sesuatu.",
        example: "소가 시원한 물을 자주 마시게 하세요.",
        translation: "Pastikan sapi sering minum air yang segar."
      }
    ]
  },
  {
    bab: 47,
    title: "Selama dan Rencana",
    lessons: [
      {
        pattern: "는 동안(에)",
        meaning: "Selama",
        explanation: "Menunjukkan rentang waktu berlangsungnya suatu tindakan.",
        example: "기계가 작동하는 동안 소음이 발생할 수 있어요.",
        translation: "Selama mesin beroperasi, kebisingan dapat terjadi."
      },
      {
        pattern: "기로 하다",
        meaning: "Memutuskan / Berencana",
        explanation: "Menyatakan keputusan, rencana, atau janji.",
        example: "제가 수조를 청소하기로 했어요.",
        translation: "Saya memutuskan untuk membersihkan tangki air."
      }
    ]
  },
  {
    bab: 48,
    title: "Perubahan Keadaan dan Berkat",
    lessons: [
      {
        pattern: "아/어/해지다",
        meaning: "Menjadi / Semakin",
        explanation: "Menyatakan perubahan keadaan secara bertahap.",
        example: "이제 한국 생활에 익숙해졌어요.",
        translation: "Sekarang saya menjadi terbiasa dengan kehidupan di Korea."
      },
      {
        pattern: "는 덕분에 / 은 덕분에 / ㄴ 덕분에",
        meaning: "Berkat",
        explanation: "Menyatakan penyebab atau alasan yang menghasilkan dampak positif.",
        example: "한국어를 잘하는 덕분에 한국 생활이 편해요.",
        translation: "Berkat kemampuan bahasa Korea yang baik, kehidupan di Korea menjadi nyaman."
      }
    ]
  },
  {
    bab: 49,
    title: "Keadaan Lampau dan Alasan Negatif",
    lessons: [
      {
        pattern: "던",
        meaning: "Yang (pernah / sedang dilakukan dahulu)",
        explanation: "Pada kata kerja menunjukkan peristiwa masa lalu yang belum selesai; pada kata sifat menunjukkan keadaan lampau.",
        example: "작업대 위에 있던 플라이어가 안 보여요.",
        translation: "Tang penjepit yang ada di atas meja kerja tidak terlihat."
      },
      {
        pattern: "느라고",
        meaning: "Karena",
        explanation: "Menyatakan alasan suatu tindakan yang menyebabkan akibat negatif.",
        example: "작업장을 정리하느라고 조금 늦게 퇴근했어요.",
        translation: "Karena merapikan tempat kerja, saya pulang sedikit terlambat."
      }
    ]
  },
  {
    bab: 50,
    title: "Perubahan Tindakan dan Kutipan Tidak Langsung",
    lessons: [
      {
        pattern: "다가",
        meaning: "Ketika / Lalu",
        explanation: "Menunjukkan tindakan yang terhenti atau berubah menjadi tindakan lain.",
        example: "삽으로 땅을 파다가 잠시 쉬고 있어요.",
        translation: "Saat menggali tanah dengan sekop, saya sedang beristirahat sebentar."
      },
      {
        pattern: "Kutipan tidak langsung bentuk singkat",
        meaning: "Katanya / Bertanya / Menyuruh / Mengajak",
        explanation: "Bentuk singkat yang umum digunakan: ㄴ/는다고 해요 menjadi ㄴ/는대요, 냐고 해요 menjadi 냬요, (으)라고 해요 menjadi (으)래요, dan 자고 해요 menjadi 재요."
      }
    ]
  },
  {
    bab: 51,
    title: "Urutan Kejadian dan Bahasa Informal",
    lessons: [
      {
        pattern: "았/었/했다가",
        meaning: "Setelah melakukan / Ketika",
        explanation: "Menunjukkan bahwa setelah satu tindakan selesai, tindakan lain terjadi.",
        example: "아시아마트에 갔다가 우연히 고향 사람을 만났어요.",
        translation: "Saat pergi ke Asia Mart, saya kebetulan bertemu orang sekampung."
      },
      {
        pattern: "반말",
        meaning: "Bahasa informal",
        explanation: "Bentuk bahasa santai yang biasanya digunakan kepada teman atau orang yang sudah akrab."
      }
    ]
  },
  {
    bab: 52,
    title: "Penyesalan dan Sejak",
    lessons: [
      {
        pattern: "았/었/했어야 했는데",
        meaning: "Harusnya ... tetapi",
        explanation: "Menyatakan penyesalan karena tidak melakukan sesuatu.",
        example: "모임에 갔어야 했는데 몸이 안 좋아서 못 갔어요.",
        translation: "Seharusnya saya pergi ke pertemuan, tetapi tidak bisa karena badan kurang sehat."
      },
      {
        pattern: "은 지 / ㄴ 지",
        meaning: "Sejak",
        explanation: "Menunjukkan waktu yang telah berlalu sejak suatu tindakan dilakukan.",
        example: "점심을 먹은 지 세 시간이 지났습니다.",
        translation: "Sudah tiga jam sejak makan siang."
      }
    ]
  },
  {
    bab: 53,
    title: "Akibat Tindakan dan Keadaan yang Berlanjut",
    lessons: [
      {
        pattern: "았/었/했더니",
        meaning: "Ketika / Setelah",
        explanation: "Menunjukkan bahwa tindakan pembicara menjadi latar belakang atau penyebab keadaan berikutnya.",
        example: "휴게실에 갔더니 반장님이 계셨어요.",
        translation: "Ketika pergi ke ruang istirahat, ternyata pak mandor ada di sana."
      },
      {
        pattern: "아/어/해 있다",
        meaning: "Dalam keadaan / Ada",
        explanation: "Menunjukkan hasil suatu tindakan yang masih berlangsung.",
        example: "재고가 아직 남아 있어요.",
        translation: "Stok masih tersisa."
      }
    ]
  },
  {
    bab: 54,
    title: "Instruksi dan Tujuan",
    lessons: [
      {
        pattern: "도록 하다",
        meaning: "Usahakan / Lakukanlah",
        explanation: "Digunakan untuk memberikan instruksi agar seseorang melakukan sesuatu. Bentuk negatifnya 지 않도록 하다.",
        example: "안전 규칙을 지키도록 하세요.",
        translation: "Patuhi aturan keselamatan."
      },
      {
        pattern: "기 위해 / 을 위해 / 를 위해",
        meaning: "Untuk / Demi",
        explanation: "Menyatakan tujuan. Dengan kata kerja menggunakan 기 위해 dan dengan kata benda menggunakan 을/를 위해.",
        example: "돈을 벌기 위해 한국에 가려고 해요.",
        translation: "Saya berencana pergi ke Korea untuk mendapatkan uang."
      }
    ]
  },
  {
    bab: 55,
    title: "Mengikuti Cara dan Rencana",
    lessons: [
      {
        pattern: "는/은/ㄴ 대로",
        meaning: "Sesuai / Persis seperti",
        explanation: "Menyatakan tindakan atau keadaan yang mengikuti sesuatu. Dengan kata benda digunakan 대로.",
        example: "반장님이 하는 대로 따라 하세요.",
        translation: "Ikutilah sesuai dengan apa yang dilakukan pak mandor."
      },
      {
        pattern: "(으)ㄹ 테니까",
        meaning: "Karena akan ... jadi",
        explanation: "Menyatakan niat atau perkiraan pembicara yang menjadi dasar permintaan atau ajakan berikutnya.",
        example: "작업 준비를 하고 있을 테니까 도착하면 연락하세요.",
        translation: "Saya akan sedang menyiapkan pekerjaan, jadi hubungi saya jika sudah sampai."
      }
    ]
  },
  {
    bab: 56,
    title: "Hampir Terjadi dan Segera Setelah",
    lessons: [
      {
        pattern: "(으)ㄹ 뻔하다",
        meaning: "Hampir",
        explanation: "Menyatakan sesuatu yang hampir terjadi tetapi akhirnya tidak terjadi.",
        example: "길이 막혀서 늦을 뻔했어요.",
        translation: "Karena jalan macet, saya hampir terlambat."
      },
      {
        pattern: "자마자",
        meaning: "Segera setelah",
        explanation: "Menunjukkan bahwa tindakan kedua langsung terjadi setelah tindakan pertama selesai.",
        example: "회사에 도착하자마자 전화할게요.",
        translation: "Saya akan menelepon segera setelah sampai di perusahaan."
      }
    ]
  },
  {
    bab: 57,
    title: "Kesalahpahaman dan Perubahan Keadaan",
    lessons: [
      {
        pattern: "는/은/ㄴ 줄 알았다 / 몰랐다",
        meaning: "Mengira / Tidak tahu",
        explanation: "Menyatakan bahwa seseorang mengira atau tidak mengetahui suatu keadaan.",
        example: "택배 일이 서비스업에 포함되는 줄 몰랐어요.",
        translation: "Saya tidak tahu bahwa pekerjaan pengiriman paket termasuk industri jasa."
      },
      {
        pattern: "게 되다",
        meaning: "Menjadi / Akhirnya",
        explanation: "Menunjukkan perubahan situasi atau keadaan.",
        example: "디안 씨 옆 방에서 살게 되었어요.",
        translation: "Akhirnya saya tinggal di kamar sebelah Dian."
      }
    ]
  },
  {
    bab: 58,
    title: "Tidak Hanya dan Harapan",
    lessons: [
      {
        pattern: "뿐만 아니라 / (으)ㄹ 뿐만 아니라",
        meaning: "Bukan hanya / Tidak hanya",
        explanation: "Menunjukkan bahwa sesuatu tidak terbatas pada hal yang disebutkan sebelumnya.",
        example: "표준근로계약서를 쓸 때 임금뿐만 아니라 업무 내용도 잘 확인해야 돼요.",
        translation: "Saat membuat kontrak kerja standar, bukan hanya upah tetapi isi pekerjaan juga harus diperiksa."
      },
      {
        pattern: "(으)면 좋겠다",
        meaning: "Berharap / Semoga",
        explanation: "Mengungkapkan harapan atau keinginan agar sesuatu terjadi.",
        example: "이번 주말에는 휴일 근무가 없으면 좋겠어요.",
        translation: "Semoga akhir pekan ini tidak ada pekerjaan pada hari libur."
      }
    ]
  },
  {
    bab: 59,
    title: "Walaupun dan Ketidakpastian",
    lessons: [
      {
        pattern: "더라도",
        meaning: "Walaupun",
        explanation: "Menyatakan bahwa keadaan berikutnya tetap berlaku meskipun kondisi sebelumnya terjadi.",
        example: "작업장이 덥더라도 안전모를 꼭 쓰세요.",
        translation: "Walaupun tempat kerja panas, pastikan tetap memakai helm keselamatan."
      },
      {
        pattern: "는지 / 은지 / ㄴ지",
        meaning: "Apakah / Mungkin",
        explanation: "Menyatakan ketidakpastian atau pertanyaan tidak langsung.",
        example: "아궁 씨가 지금 일하는지 전화를 안 받네요.",
        translation: "Mungkin Agung sedang bekerja sekarang sehingga tidak menerima telepon."
      }
    ]
  },
  {
    bab: 60,
    title: "Akibat Tidak Terduga dan Syarat",
    lessons: [
      {
        pattern: "는 바람에",
        meaning: "Karena (kejadian tidak terduga)",
        explanation: "Menyatakan penyebab yang tidak disengaja atau tidak dapat dicegah dan menimbulkan akibat negatif. Umumnya digunakan dengan kata kerja dan akibat lampau.",
        example: "경기를 하다가 넘어지는 바람에 금메달을 못 땄어요.",
        translation: "Karena terjatuh saat pertandingan, dia tidak mendapatkan medali emas."
      },
      {
        pattern: "(으)려면 / 려면",
        meaning: "Kalau ingin / Jika ingin",
        explanation: "Menyatakan syarat atau tindakan yang diperlukan agar keinginan dapat terwujud.",
        example: "감기에 걸리지 않으려면 코트를 입으세요.",
        translation: "Jika tidak ingin terkena flu, pakailah mantel."
      }
    ]
  }
];
