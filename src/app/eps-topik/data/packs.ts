
export type Question = {
  id: number;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
  audioText?: string;
};

export type ExamPack = {
  id: number;
  title: string;
  level: string;
  description: string;
  reading: Question[];
  listening: Question[];
};

const levels = [
  "Pemula", "Pemula", "Pemula", "Pemula", "Pemula",
  "Menengah", "Menengah", "Menengah", "Menengah", "Menengah",
  "Sulit", "Sulit", "Sulit", "Sulit", "Sulit",
];

const readingQuestions: Question[] = [
  {
    id: 1,
    question: "저는 회사원입니다. 저는 공장에서 일합니다. 저는 무엇을 합니까?",
    options: ["학생입니다", "회사원입니다", "의사입니다", "선생님입니다"],
    answer: 1,
    explanation: "회사원 berarti karyawan perusahaan."
  },
  {
    id: 2,
    question: "오늘은 월요일입니다. 내일은 무슨 요일입니까?",
    options: ["일요일", "월요일", "화요일", "수요일"],
    answer: 2,
    explanation: "내일 berarti besok. Setelah 월요일 adalah 화요일."
  },
  {
    id: 3,
    question: "저는 아침 7시에 일어납니다. 몇 시에 일어납니까?",
    options: ["6시", "7시", "8시", "9시"],
    answer: 1,
    explanation: "아침 7시에 berarti pukul 7 pagi."
  },
  {
    id: 4,
    question: "공장에서 일할 때 안전모를 써야 합니다. 무엇을 써야 합니까?",
    options: ["모자", "안경", "안전모", "장갑"],
    answer: 2,
    explanation: "안전모 berarti helm keselamatan."
  },
  {
    id: 5,
    question: "식당에서 밥을 먹습니다. 어디에서 먹습니까?",
    options: ["병원", "식당", "학교", "은행"],
    answer: 1,
    explanation: "식당 berarti restoran atau tempat makan."
  },
  {
    id: 6,
    question: "날씨가 추워서 외투를 입었습니다. 날씨가 어떻습니까?",
    options: ["덥습니다", "춥습니다", "좋습니다", "따뜻합니다"],
    answer: 1,
    explanation: "춥습니다 berarti dingin."
  },
  {
    id: 7,
    question: "약을 먹으려면 물이 필요합니다. 무엇이 필요합니까?",
    options: ["물", "책", "옷", "신발"],
    answer: 0,
    explanation: "물 berarti air."
  },
  {
    id: 8,
    question: "주말에는 친구와 축구를 합니다. 무엇을 합니까?",
    options: ["수영", "축구", "공부", "요리"],
    answer: 1,
    explanation: "축구 berarti sepak bola."
  },
  {
    id: 9,
    question: "버스를 타고 회사에 갑니다. 무엇을 탑니까?",
    options: ["택시", "기차", "버스", "비행기"],
    answer: 2,
    explanation: "버스 berarti bus."
  },
  {
    id: 10,
    question: "손을 깨끗이 씻으세요. 무엇을 씻어야 합니까?",
    options: ["발", "손", "얼굴", "머리"],
    answer: 1,
    explanation: "손 berarti tangan."
  },
  {
    id: 11,
    question: "도서관에서는 조용히 해야 합니다. 어떻게 해야 합니까?",
    options: ["크게 말합니다", "뛰어갑니다", "조용히 합니다", "노래합니다"],
    answer: 2,
    explanation: "조용히 berarti dengan tenang atau tidak berisik."
  },
  {
    id: 12,
    question: "이 기계는 위험합니다. 사용하기 전에 설명서를 읽으세요. 무엇을 해야 합니까?",
    options: ["설명서를 읽습니다", "기계를 버립니다", "바로 사용합니다", "밖에 나갑니다"],
    answer: 0,
    explanation: "설명서를 읽으세요 berarti bacalah buku petunjuk."
  },
  {
    id: 13,
    question: "비가 오면 우산을 씁니다. 무엇을 사용합니까?",
    options: ["장갑", "우산", "안전모", "수건"],
    answer: 1,
    explanation: "우산 berarti payung."
  },
  {
    id: 14,
    question: "은행은 오후 4시에 문을 닫습니다. 몇 시에 문을 닫습니까?",
    options: ["오후 2시", "오후 3시", "오후 4시", "오후 5시"],
    answer: 2,
    explanation: "오후 4시에 berarti pukul 4 sore."
  },
  {
    id: 15,
    question: "쓰레기는 분리해서 버려야 합니다. 무엇을 해야 합니까?",
    options: ["쓰레기를 모읍니다", "쓰레기를 분리합니다", "쓰레기를 먹습니다", "쓰레기를 숨깁니다"],
    answer: 1,
    explanation: "분리해서 버리다 berarti membuang sampah secara terpisah."
  },
  {
    id: 16,
    question: "작업이 끝나면 기계를 끄고 주변을 정리합니다. 작업 후에 무엇을 합니까?",
    options: ["기계를 켭니다", "기계를 끄고 정리합니다", "집에 갑니다", "점심을 먹습니다"],
    answer: 1,
    explanation: "기계를 끄다 berarti mematikan mesin."
  },
  {
    id: 17,
    question: "감기에 걸리면 병원에 가서 진료를 받습니다. 어디에 갑니까?",
    options: ["은행", "시장", "병원", "공원"],
    answer: 2,
    explanation: "병원 berarti rumah sakit."
  },
  {
    id: 18,
    question: "한국에서는 어른에게 두 손으로 물건을 드리는 것이 예의입니다. 무엇이 예의입니까?",
    options: ["한 손으로 줍니다", "두 손으로 드립니다", "던집니다", "바닥에 놓습니다"],
    answer: 1,
    explanation: "두 손으로 드리다 berarti memberikan dengan kedua tangan."
  },
  {
    id: 19,
    question: "근무 시간에 늦으면 안 됩니다. 무엇을 지켜야 합니까?",
    options: ["약속 시간", "휴일", "식사 시간", "운동 시간"],
    answer: 0,
    explanation: "약속 시간 berarti waktu yang telah disepakati."
  },
  {
    id: 20,
    question: "작업장에서는 보호 장비를 착용해야 사고를 예방할 수 있습니다. 보호 장비를 착용하는 이유는 무엇입니까?",
    options: ["빨리 퇴근하려고", "사고를 예방하려고", "친구를 만나려고", "쉬려고"],
    answer: 1,
    explanation: "사고를 예방하다 berarti mencegah kecelakaan."
  },
];

const listeningQuestions: Question[] = [
  {
    id: 1,
    question: "무엇을 마십니까?",
    audioText: "저는 물을 마십니다.",
    options: ["물", "커피", "우유", "주스"],
    answer: 0,
    explanation: "물을 마십니다 berarti minum air."
  },
  {
    id: 2,
    question: "오늘은 무슨 요일입니까?",
    audioText: "오늘은 수요일입니다.",
    options: ["월요일", "화요일", "수요일", "목요일"],
    answer: 2,
    explanation: "수요일 berarti hari Rabu."
  },
  {
    id: 3,
    question: "어디에 갑니까?",
    audioText: "저는 회사에 갑니다.",
    options: ["학교", "회사", "병원", "시장"],
    answer: 1,
    explanation: "회사에 갑니다 berarti pergi ke perusahaan."
  },
  {
    id: 4,
    question: "몇 시에 만납니까?",
    audioText: "오전 아홉 시에 만납시다.",
    options: ["7시", "8시", "9시", "10시"],
    answer: 2,
    explanation: "오전 아홉 시 berarti pukul 9 pagi."
  },
  {
    id: 5,
    question: "날씨가 어떻습니까?",
    audioText: "오늘은 날씨가 춥습니다.",
    options: ["덥습니다", "춥습니다", "비가 옵니다", "맑습니다"],
    answer: 1,
    explanation: "춥습니다 berarti dingin."
  },
  {
    id: 6,
    question: "무엇을 삽니까?",
    audioText: "시장에서 사과를 삽니다.",
    options: ["배", "사과", "바나나", "포도"],
    answer: 1,
    explanation: "사과 berarti apel."
  },
  {
    id: 7,
    question: "어디에서 일합니까?",
    audioText: "저는 공장에서 일합니다.",
    options: ["학교", "식당", "공장", "병원"],
    answer: 2,
    explanation: "공장 berarti pabrik."
  },
  {
    id: 8,
    question: "무엇을 입어야 합니까?",
    audioText: "작업할 때 안전모를 써야 합니다.",
    options: ["안전모", "구두", "외투", "셔츠"],
    answer: 0,
    explanation: "안전모를 써야 합니다 berarti harus memakai helm keselamatan."
  },
  {
    id: 9,
    question: "어디에서 공부합니까?",
    audioText: "저는 도서관에서 공부합니다.",
    options: ["시장", "도서관", "공원", "은행"],
    answer: 1,
    explanation: "도서관 berarti perpustakaan."
  },
  {
    id: 10,
    question: "무엇을 먹습니까?",
    audioText: "점심에 김밥을 먹습니다.",
    options: ["라면", "김밥", "불고기", "빵"],
    answer: 1,
    explanation: "김밥 berarti nasi gulung Korea."
  },
  {
    id: 11,
    question: "왜 병원에 갑니까?",
    audioText: "머리가 아파서 병원에 갑니다.",
    options: ["배가 고파서", "머리가 아파서", "친구를 만나서", "운동하려고"],
    answer: 1,
    explanation: "머리가 아프다 berarti sakit kepala."
  },
  {
    id: 12,
    question: "무엇을 해야 합니까?",
    audioText: "작업을 시작하기 전에 안전 장비를 확인하세요.",
    options: ["점심을 먹습니다", "안전 장비를 확인합니다", "집에 갑니다", "기계를 청소합니다"],
    answer: 1,
    explanation: "안전 장비를 확인하다 berarti memeriksa perlengkapan keselamatan."
  },
  {
    id: 13,
    question: "어디에서 만납니까?",
    audioText: "내일 오후 세 시에 회사 앞에서 만납시다.",
    options: ["회사 앞", "학교 앞", "식당 안", "은행 앞"],
    answer: 0,
    explanation: "회사 앞에서 berarti di depan perusahaan."
  },
  {
    id: 14,
    question: "무엇을 하지 말아야 합니까?",
    audioText: "작업 중에는 휴대전화를 사용하지 마세요.",
    options: ["일하기", "휴대전화 사용하기", "안전모 쓰기", "설명서 읽기"],
    answer: 1,
    explanation: "사용하지 마세요 berarti jangan gunakan."
  },
  {
    id: 15,
    question: "무엇을 먼저 해야 합니까?",
    audioText: "기계를 사용하기 전에 전원을 확인해야 합니다.",
    options: ["기계를 버립니다", "전원을 확인합니다", "퇴근합니다", "식사합니다"],
    answer: 1,
    explanation: "전원을 확인하다 berarti memeriksa sumber listrik."
  },
  {
    id: 16,
    question: "왜 일찍 출발합니까?",
    audioText: "오늘은 길이 막힐 것 같아서 일찍 출발합니다.",
    options: ["날씨가 좋아서", "길이 막힐 것 같아서", "친구가 와서", "시간이 남아서"],
    answer: 1,
    explanation: "길이 막히다 berarti jalan macet."
  },
  {
    id: 17,
    question: "무엇을 준비해야 합니까?",
    audioText: "면접에 가기 전에 신분증과 서류를 준비하세요.",
    options: ["운동화", "신분증과 서류", "음식", "우산"],
    answer: 1,
    explanation: "신분증과 서류 berarti kartu identitas dan dokumen."
  },
  {
    id: 18,
    question: "어떤 행동이 예의입니까?",
    audioText: "어른에게 물건을 드릴 때는 두 손을 사용하세요.",
    options: ["한 손으로 던집니다", "두 손으로 드립니다", "바닥에 놓습니다", "말없이 갑니다"],
    answer: 1,
    explanation: "두 손을 사용하다 berarti menggunakan kedua tangan."
  },
  {
    id: 19,
    question: "작업이 끝난 후 무엇을 합니까?",
    audioText: "작업이 끝나면 주변을 정리하고 손을 씻으세요.",
    options: ["바로 집에 갑니다", "주변을 정리하고 손을 씻습니다", "기계를 켭니다", "잠을 잡니다"],
    answer: 1,
    explanation: "주변을 정리하다 berarti merapikan area sekitar."
  },
  {
    id: 20,
    question: "무엇이 가장 중요합니까?",
    audioText: "공장에서는 규칙을 지키고 안전하게 일하는 것이 중요합니다.",
    options: ["빨리 일하기", "규칙과 안전 지키기", "많이 쉬기", "혼자 일하기"],
    answer: 1,
    explanation: "규칙을 지키고 안전하게 일하다 berarti menaati aturan dan bekerja dengan aman."
  },
];

const readingPack2: Question[] = [
  {
    id: 1,
    question: "저는 매일 아침 6시에 운동합니다. 언제 운동합니까?",
    options: ["아침 6시", "아침 7시", "오후 6시", "저녁 7시"],
    answer: 0,
    explanation: "매일 아침 6시에 berarti setiap pagi pukul 6."
  },
  {
    id: 2,
    question: "동생은 지금 책을 읽고 있습니다. 동생은 무엇을 합니까?",
    options: ["밥을 먹습니다", "책을 읽습니다", "잠을 잡니다", "운동합니다"],
    answer: 1,
    explanation: "책을 읽다 berarti membaca buku."
  },
  {
    id: 3,
    question: "날씨가 더워서 에어컨을 켰습니다. 날씨가 어떻습니까?",
    options: ["춥습니다", "덥습니다", "흐립니다", "눈이 옵니다"],
    answer: 1,
    explanation: "덥습니다 berarti panas."
  },
  {
    id: 4,
    question: "한국어를 배우고 싶어서 학원에 다닙니다. 왜 학원에 갑니까?",
    options: ["한국어를 배우려고", "운동하려고", "잠을 자려고", "일하려고"],
    answer: 0,
    explanation: "배우고 싶어서 berarti karena ingin belajar."
  },
  {
    id: 5,
    question: "아버지는 시장에서 생선을 샀습니다. 무엇을 샀습니까?",
    options: ["고기", "과일", "생선", "옷"],
    answer: 2,
    explanation: "생선 berarti ikan."
  },
  {
    id: 6,
    question: "저는 주말마다 청소를 합니다. 언제 청소합니까?",
    options: ["매일", "주말마다", "월요일마다", "아침마다"],
    answer: 1,
    explanation: "주말마다 berarti setiap akhir pekan."
  },
  {
    id: 7,
    question: "도서관에서 책을 빌릴 수 있습니다. 무엇을 할 수 있습니까?",
    options: ["책을 빌립니다", "음식을 만듭니다", "옷을 삽니다", "운동을 합니다"],
    answer: 0,
    explanation: "빌리다 berarti meminjam."
  },
  {
    id: 8,
    question: "저는 감기에 걸려서 약국에 갔습니다. 어디에 갔습니까?",
    options: ["은행", "약국", "우체국", "시장"],
    answer: 1,
    explanation: "약국 berarti apotek."
  },
  {
    id: 9,
    question: "오늘은 비가 많이 옵니다. 무엇을 준비해야 합니까?",
    options: ["선글라스", "우산", "수영복", "모자"],
    answer: 1,
    explanation: "비가 오다 berarti hujan turun."
  },
  {
    id: 10,
    question: "저는 한국 음식을 좋아합니다. 특히 김치를 좋아합니다. 무엇을 좋아합니까?",
    options: ["김치", "빵", "피자", "햄버거"],
    answer: 0,
    explanation: "특히 berarti terutama."
  },
  {
    id: 11,
    question: "회사까지 지하철로 30분 걸립니다. 얼마나 걸립니까?",
    options: ["10분", "20분", "30분", "40분"],
    answer: 2,
    explanation: "30분 berarti 30 menit."
  },
  {
    id: 12,
    question: "문을 열기 전에 노크하세요. 무엇을 해야 합니까?",
    options: ["문을 닫습니다", "노크합니다", "뛰어갑니다", "기다립니다"],
    answer: 1,
    explanation: "노크하다 berarti mengetuk pintu."
  },
  {
    id: 13,
    question: "이 옷은 너무 작습니다. 어떤 옷입니까?",
    options: ["큽니다", "깁니다", "작습니다", "예쁩니다"],
    answer: 2,
    explanation: "작습니다 berarti kecil."
  },
  {
    id: 14,
    question: "저는 어제 친구와 영화를 봤습니다. 언제 영화를 봤습니까?",
    options: ["오늘", "내일", "어제", "모레"],
    answer: 2,
    explanation: "어제 berarti kemarin."
  },
  {
    id: 15,
    question: "일요일에는 가게가 쉽니다. 가게는 언제 쉽니까?",
    options: ["월요일", "수요일", "금요일", "일요일"],
    answer: 3,
    explanation: "일요일 berarti hari Minggu."
  },
  {
    id: 16,
    question: "작업복을 입고 일을 시작합니다. 무엇을 입습니까?",
    options: ["잠옷", "작업복", "교복", "운동복"],
    answer: 1,
    explanation: "작업복 berarti pakaian kerja."
  },
  {
    id: 17,
    question: "손님이 오면 친절하게 인사해야 합니다. 어떻게 인사해야 합니까?",
    options: ["친절하게", "화내면서", "큰 소리로", "아무 말 없이"],
    answer: 0,
    explanation: "친절하게 berarti dengan ramah."
  },
  {
    id: 18,
    question: "버스 정류장에서 버스를 기다립니다. 어디에서 기다립니까?",
    options: ["기차역", "버스 정류장", "공항", "병원"],
    answer: 1,
    explanation: "버스 정류장 berarti halte bus."
  },
  {
    id: 19,
    question: "일이 끝난 후 샤워를 합니다. 언제 샤워합니까?",
    options: ["일하기 전", "일하는 중", "일이 끝난 후", "점심시간"],
    answer: 2,
    explanation: "일이 끝난 후 berarti setelah pekerjaan selesai."
  },
  {
    id: 20,
    question: "공장에서는 안전 규칙을 반드시 지켜야 합니다. 무엇을 지켜야 합니까?",
    options: ["안전 규칙", "식사 메뉴", "휴일 계획", "운동 시간"],
    answer: 0,
    explanation: "안전 규칙 berarti aturan keselamatan."
  }
];

const listeningPack2: Question[] = [
  {
    id: 1,
    question: "무엇을 합니까?",
    audioText: "저는 아침마다 운동을 합니다.",
    options: ["운동합니다", "요리합니다", "공부합니다", "청소합니다"],
    answer: 0,
    explanation: "운동을 합니다 berarti berolahraga."
  },
  {
    id: 2,
    question: "어디에 갑니까?",
    audioText: "저는 약을 사러 약국에 갑니다.",
    options: ["은행", "약국", "학교", "시장"],
    answer: 1,
    explanation: "약국에 갑니다 berarti pergi ke apotek."
  },
  {
    id: 3,
    question: "무엇을 먹습니까?",
    audioText: "저녁에 가족과 함께 불고기를 먹습니다.",
    options: ["김치", "불고기", "김밥", "라면"],
    answer: 1,
    explanation: "불고기 berarti daging berbumbu khas Korea."
  },
  {
    id: 4,
    question: "몇 시에 출근합니까?",
    audioText: "저는 아침 여덟 시에 출근합니다.",
    options: ["6시", "7시", "8시", "9시"],
    answer: 2,
    explanation: "여덟 시 berarti pukul 8."
  },
  {
    id: 5,
    question: "왜 우산을 씁니까?",
    audioText: "밖에 비가 와서 우산을 씁니다.",
    options: ["눈이 와서", "비가 와서", "더워서", "추워서"],
    answer: 1,
    explanation: "비가 와서 berarti karena hujan."
  },
  {
    id: 6,
    question: "무엇을 샀습니까?",
    audioText: "시장에서 신발을 샀습니다.",
    options: ["옷", "가방", "신발", "모자"],
    answer: 2,
    explanation: "신발 berarti sepatu."
  },
  {
    id: 7,
    question: "어디에서 책을 읽습니까?",
    audioText: "저는 조용한 도서관에서 책을 읽습니다.",
    options: ["식당", "도서관", "공장", "병원"],
    answer: 1,
    explanation: "도서관에서 berarti di perpustakaan."
  },
  {
    id: 8,
    question: "무엇을 마십니까?",
    audioText: "저는 아침에 따뜻한 우유를 마십니다.",
    options: ["물", "커피", "우유", "주스"],
    answer: 2,
    explanation: "우유를 마십니다 berarti minum susu."
  },
  {
    id: 9,
    question: "누구와 영화를 봅니까?",
    audioText: "토요일에 동생과 영화를 봅니다.",
    options: ["친구", "동생", "선생님", "아버지"],
    answer: 1,
    explanation: "동생과 berarti bersama adik."
  },
  {
    id: 10,
    question: "날씨가 어떻습니까?",
    audioText: "오늘은 날씨가 따뜻하고 햇빛이 좋습니다.",
    options: ["춥습니다", "덥습니다", "따뜻합니다", "눈이 옵니다"],
    answer: 2,
    explanation: "따뜻합니다 berarti hangat."
  },
  {
    id: 11,
    question: "얼마나 걸립니까?",
    audioText: "집에서 회사까지 버스로 삼십 분 걸립니다.",
    options: ["10분", "20분", "30분", "40분"],
    answer: 2,
    explanation: "삼십 분 berarti 30 menit."
  },
  {
    id: 12,
    question: "무엇을 해야 합니까?",
    audioText: "문을 열기 전에 먼저 노크하세요.",
    options: ["노크합니다", "노래합니다", "기다립니다", "청소합니다"],
    answer: 0,
    explanation: "노크하세요 berarti silakan mengetuk."
  },
  {
    id: 13,
    question: "언제 쉽니까?",
    audioText: "이 가게는 매주 월요일에 쉽니다.",
    options: ["일요일", "월요일", "수요일", "금요일"],
    answer: 1,
    explanation: "월요일에 쉽니다 berarti libur pada hari Senin."
  },
  {
    id: 14,
    question: "무엇을 입습니까?",
    audioText: "공장에서 일할 때 작업복을 입습니다.",
    options: ["교복", "잠옷", "작업복", "정장"],
    answer: 2,
    explanation: "작업복 berarti pakaian kerja."
  },
  {
    id: 15,
    question: "왜 약을 먹습니까?",
    audioText: "머리가 아파서 약을 먹습니다.",
    options: ["배가 고파서", "머리가 아파서", "목이 말라서", "졸려서"],
    answer: 1,
    explanation: "머리가 아파서 berarti karena sakit kepala."
  },
  {
    id: 16,
    question: "어디에서 버스를 기다립니까?",
    audioText: "저는 버스 정류장에서 버스를 기다립니다.",
    options: ["공항", "기차역", "버스 정류장", "은행"],
    answer: 2,
    explanation: "버스 정류장 berarti halte bus."
  },
  {
    id: 17,
    question: "무엇을 준비해야 합니까?",
    audioText: "출근하기 전에 작업복과 안전화를 준비하세요.",
    options: ["작업복과 안전화", "책과 공책", "음식과 물", "우산과 모자"],
    answer: 0,
    explanation: "작업복과 안전화 berarti pakaian kerja dan sepatu keselamatan."
  },
  {
    id: 18,
    question: "어떻게 행동해야 합니까?",
    audioText: "손님에게 항상 친절하게 인사하세요.",
    options: ["화내면서", "친절하게", "무시하면서", "말없이"],
    answer: 1,
    explanation: "친절하게 인사하다 berarti menyapa dengan ramah."
  },
  {
    id: 19,
    question: "언제 샤워합니까?",
    audioText: "저는 일을 마친 후에 샤워합니다.",
    options: ["일하기 전", "일하는 중", "일을 마친 후", "아침 식사 전"],
    answer: 2,
    explanation: "일을 마친 후 berarti setelah pekerjaan selesai."
  },
  {
    id: 20,
    question: "무엇을 지켜야 합니까?",
    audioText: "공장에서는 안전 규칙을 잘 지켜야 합니다.",
    options: ["안전 규칙", "점심 메뉴", "휴일 계획", "친구 약속"],
    answer: 0,
    explanation: "안전 규칙을 지키다 berarti menaati aturan keselamatan."
  }
];

const readingPack3: Question[] = [
  {
    id: 1,
    question: "저는 매일 아침에 세수를 하고 이를 닦습니다. 아침에 무엇을 합니까?",
    options: ["세수하고 이를 닦습니다", "잠을 잡니다", "저녁을 먹습니다", "운동화를 삽니다"],
    answer: 0,
    explanation: "세수하다 berarti mencuci muka dan 이를 닦다 berarti menggosok gigi."
  },
  {
    id: 2,
    question: "민수 씨는 한국어 수업이 오전 9시에 시작해서 11시에 끝납니다. 수업은 몇 시간입니까?",
    options: ["한 시간", "두 시간", "세 시간", "네 시간"],
    answer: 1,
    explanation: "오전 9시부터 11시까지는 dua jam."
  },
  {
    id: 3,
    question: "가방 안에 책 두 권과 연필 세 자루가 있습니다. 연필은 몇 자루입니까?",
    options: ["한 자루", "두 자루", "세 자루", "네 자루"],
    answer: 2,
    explanation: "세 자루 berarti tiga batang."
  },
  {
    id: 4,
    question: "저는 목이 말라서 물을 마셨습니다. 왜 물을 마셨습니까?",
    options: ["배가 고파서", "목이 말라서", "졸려서", "추워서"],
    answer: 1,
    explanation: "목이 마르다 berarti haus."
  },
  {
    id: 5,
    question: "이 신발은 5만 원입니다. 신발은 얼마입니까?",
    options: ["천 원", "만 원", "삼만 원", "오만 원"],
    answer: 3,
    explanation: "5만 원 berarti 50.000 won."
  },
  {
    id: 6,
    question: "저는 주말에 가족과 공원에 갑니다. 누구와 공원에 갑니까?",
    options: ["친구", "가족", "선생님", "동료"],
    answer: 1,
    explanation: "가족과 berarti bersama keluarga."
  },
  {
    id: 7,
    question: "오늘은 날씨가 흐리고 바람이 많이 붑니다. 날씨가 어떻습니까?",
    options: ["맑습니다", "흐리고 바람이 붑니다", "눈이 옵니다", "덥습니다"],
    answer: 1,
    explanation: "흐리다 berarti mendung dan 바람이 불다 berarti angin bertiup."
  },
  {
    id: 8,
    question: "수업 시간에는 휴대전화를 끄세요. 무엇을 해야 합니까?",
    options: ["전화를 합니다", "휴대전화를 끕니다", "음악을 듣습니다", "사진을 찍습니다"],
    answer: 1,
    explanation: "끄세요 berarti matikanlah."
  },
  {
    id: 9,
    question: "저는 아침을 먹은 후에 회사에 갑니다. 언제 회사에 갑니까?",
    options: ["아침을 먹기 전", "아침을 먹은 후", "저녁을 먹은 후", "밤에"],
    answer: 1,
    explanation: "먹은 후에 berarti setelah makan."
  },
  {
    id: 10,
    question: "우체국에서 편지를 보냅니다. 어디에서 편지를 보냅니까?",
    options: ["은행", "우체국", "병원", "도서관"],
    answer: 1,
    explanation: "우체국 berarti kantor pos."
  },
  {
    id: 11,
    question: "저는 한국 친구에게 생일 선물을 받았습니다. 무엇을 받았습니까?",
    options: ["선물", "편지", "음식", "책"],
    answer: 0,
    explanation: "선물을 받다 berarti menerima hadiah."
  },
  {
    id: 12,
    question: "공장에 들어가기 전에 출입증을 보여 주세요. 무엇을 보여 줘야 합니까?",
    options: ["여권", "출입증", "교통카드", "학생증"],
    answer: 1,
    explanation: "출입증 berarti kartu akses."
  },
  {
    id: 13,
    question: "이 방은 깨끗하고 넓습니다. 방이 어떻습니까?",
    options: ["좁고 더럽습니다", "깨끗하고 넓습니다", "어둡습니다", "시끄럽습니다"],
    answer: 1,
    explanation: "깨끗하다 berarti bersih dan 넓다 berarti luas."
  },
  {
    id: 14,
    question: "저는 어제 시장에서 채소를 샀습니다. 언제 채소를 샀습니까?",
    options: ["오늘", "내일", "어제", "모레"],
    answer: 2,
    explanation: "어제 berarti kemarin."
  },
  {
    id: 15,
    question: "버스가 곧 도착합니다. 버스를 타려면 어디에서 기다려야 합니까?",
    options: ["버스 정류장", "식당", "약국", "은행"],
    answer: 0,
    explanation: "버스 정류장 berarti halte bus."
  },
  {
    id: 16,
    question: "작업을 시작하기 전에 작업복을 입고 안전화를 신습니다. 무엇을 신습니까?",
    options: ["모자", "안전화", "장갑", "안경"],
    answer: 1,
    explanation: "안전화 berarti sepatu keselamatan."
  },
  {
    id: 17,
    question: "점심시간은 12시부터 1시까지입니다. 점심시간은 몇 시에 끝납니까?",
    options: ["12시", "12시 30분", "1시", "2시"],
    answer: 2,
    explanation: "1시에 끝납니다 berarti selesai pukul 1."
  },
  {
    id: 18,
    question: "한국에서는 식사할 때 어른이 먼저 수저를 든 후에 식사를 시작합니다. 무엇을 기다려야 합니까?",
    options: ["친구가 갈 때", "어른이 먼저 수저를 들 때", "음식이 식을 때", "문이 열릴 때"],
    answer: 1,
    explanation: "어른이 먼저 수저를 들다 berarti orang yang lebih tua mengambil alat makan terlebih dahulu."
  },
  {
    id: 19,
    question: "기계가 고장 나면 관리자에게 알려야 합니다. 기계가 고장 나면 누구에게 알려야 합니까?",
    options: ["친구", "관리자", "손님", "학생"],
    answer: 1,
    explanation: "관리자 berarti pengelola atau penanggung jawab."
  },
  {
    id: 20,
    question: "작업장 바닥에 물이 있으면 미끄러질 수 있습니다. 무엇을 조심해야 합니까?",
    options: ["미끄러짐", "배고픔", "졸음", "추위"],
    answer: 0,
    explanation: "미끄러지다 berarti terpeleset."
  }
];

const listeningPack3: Question[] = [
  {
    id: 1,
    question: "무엇을 합니까?",
    audioText: "저는 아침에 일어나서 세수를 합니다.",
    options: ["세수를 합니다", "밥을 먹습니다", "운동을 합니다", "청소를 합니다"],
    answer: 0,
    explanation: "세수를 합니다 berarti mencuci muka."
  },
  {
    id: 2,
    question: "수업은 몇 시에 끝납니까?",
    audioText: "한국어 수업은 오전 아홉 시에 시작해서 열한 시에 끝납니다.",
    options: ["9시", "10시", "11시", "12시"],
    answer: 2,
    explanation: "열한 시 berarti pukul 11."
  },
  {
    id: 3,
    question: "연필은 몇 자루 있습니까?",
    audioText: "가방 안에 연필이 세 자루 있습니다.",
    options: ["한 자루", "두 자루", "세 자루", "네 자루"],
    answer: 2,
    explanation: "세 자루 berarti tiga batang pensil."
  },
  {
    id: 4,
    question: "왜 물을 마십니까?",
    audioText: "목이 말라서 물을 마십니다.",
    options: ["배가 고파서", "목이 말라서", "추워서", "졸려서"],
    answer: 1,
    explanation: "목이 말라서 berarti karena haus."
  },
  {
    id: 5,
    question: "신발은 얼마입니까?",
    audioText: "이 신발은 오만 원입니다.",
    options: ["천 원", "만 원", "삼만 원", "오만 원"],
    answer: 3,
    explanation: "오만 원 berarti 50.000 won."
  },
  {
    id: 6,
    question: "누구와 공원에 갑니까?",
    audioText: "이번 주말에는 가족과 함께 공원에 갑니다.",
    options: ["친구", "가족", "선생님", "동료"],
    answer: 1,
    explanation: "가족과 함께 berarti bersama keluarga."
  },
  {
    id: 7,
    question: "날씨가 어떻습니까?",
    audioText: "오늘은 하늘이 흐리고 바람이 많이 붑니다.",
    options: ["맑습니다", "흐리고 바람이 붑니다", "눈이 옵니다", "덥습니다"],
    answer: 1,
    explanation: "흐리고 바람이 붑니다 berarti mendung dan berangin."
  },
  {
    id: 8,
    question: "무엇을 꺼야 합니까?",
    audioText: "수업이 시작되기 전에 휴대전화를 끄세요.",
    options: ["텔레비전", "휴대전화", "컴퓨터", "전등"],
    answer: 1,
    explanation: "휴대전화를 끄세요 berarti matikan telepon genggam."
  },
  {
    id: 9,
    question: "언제 회사에 갑니까?",
    audioText: "저는 아침을 먹은 후에 회사에 갑니다.",
    options: ["아침을 먹기 전", "아침을 먹은 후", "저녁을 먹은 후", "밤에"],
    answer: 1,
    explanation: "아침을 먹은 후 berarti setelah sarapan."
  },
  {
    id: 10,
    question: "어디에서 편지를 보냅니까?",
    audioText: "저는 우체국에서 친구에게 편지를 보냅니다.",
    options: ["은행", "우체국", "병원", "도서관"],
    answer: 1,
    explanation: "우체국에서 berarti di kantor pos."
  },
  {
    id: 11,
    question: "무엇을 받았습니까?",
    audioText: "생일에 친구에게 선물을 받았습니다.",
    options: ["선물", "편지", "음식", "책"],
    answer: 0,
    explanation: "선물을 받았습니다 berarti menerima hadiah."
  },
  {
    id: 12,
    question: "무엇을 보여 줘야 합니까?",
    audioText: "공장에 들어가기 전에 출입증을 보여 주세요.",
    options: ["여권", "출입증", "교통카드", "학생증"],
    answer: 1,
    explanation: "출입증 berarti kartu akses."
  },
  {
    id: 13,
    question: "방이 어떻습니까?",
    audioText: "우리 방은 아주 깨끗하고 넓습니다.",
    options: ["좁고 더럽습니다", "깨끗하고 넓습니다", "어둡습니다", "시끄럽습니다"],
    answer: 1,
    explanation: "깨끗하고 넓습니다 berarti bersih dan luas."
  },
  {
    id: 14,
    question: "언제 채소를 샀습니까?",
    audioText: "어제 시장에서 신선한 채소를 샀습니다.",
    options: ["오늘", "내일", "어제", "모레"],
    answer: 2,
    explanation: "어제 berarti kemarin."
  },
  {
    id: 15,
    question: "어디에서 버스를 기다립니까?",
    audioText: "저는 버스 정류장에서 버스를 기다립니다.",
    options: ["버스 정류장", "식당", "약국", "은행"],
    answer: 0,
    explanation: "버스 정류장에서 berarti di halte bus."
  },
  {
    id: 16,
    question: "무엇을 신습니까?",
    audioText: "작업을 시작하기 전에 안전화를 신으세요.",
    options: ["모자", "안전화", "장갑", "안경"],
    answer: 1,
    explanation: "안전화를 신으세요 berarti pakailah sepatu keselamatan."
  },
  {
    id: 17,
    question: "점심시간은 몇 시에 끝납니까?",
    audioText: "점심시간은 열두 시부터 한 시까지입니다.",
    options: ["12시", "12시 30분", "1시", "2시"],
    answer: 2,
    explanation: "한 시까지 berarti sampai pukul 1."
  },
  {
    id: 18,
    question: "무엇을 기다려야 합니까?",
    audioText: "식사할 때는 어른이 먼저 수저를 든 후에 식사를 시작하세요.",
    options: ["친구가 갈 때", "어른이 먼저 수저를 들 때", "음식이 식을 때", "문이 열릴 때"],
    answer: 1,
    explanation: "어른이 먼저 수저를 들다 berarti orang yang lebih tua mengambil alat makan terlebih dahulu."
  },
  {
    id: 19,
    question: "기계가 고장 나면 누구에게 알려야 합니까?",
    audioText: "기계가 고장 나면 관리자에게 바로 알려 주세요.",
    options: ["친구", "관리자", "손님", "학생"],
    answer: 1,
    explanation: "관리자에게 알려 주세요 berarti beri tahu pengelola atau penanggung jawab."
  },
  {
    id: 20,
    question: "무엇을 조심해야 합니까?",
    audioText: "작업장 바닥에 물이 있으면 미끄러질 수 있으니 조심하세요.",
    options: ["미끄러짐", "배고픔", "졸음", "추위"],
    answer: 0,
    explanation: "미끄러지다 berarti terpeleset."
  }
];

const readingPack4: Question[] = [
  {
    id: 1,
    question: "저는 매일 아침 7시에 아침을 먹습니다. 언제 아침을 먹습니까?",
    options: ["6시", "7시", "8시", "9시"],
    answer: 1,
    explanation: "아침 7시에 berarti pukul 7 pagi."
  },
  {
    id: 2,
    question: "어머니는 부엌에서 음식을 만듭니다. 어디에서 음식을 만듭니까?",
    options: ["거실", "화장실", "부엌", "방"],
    answer: 2,
    explanation: "부엌 berarti dapur."
  },
  {
    id: 3,
    question: "저는 돈을 찾으러 은행에 갑니다. 어디에 갑니까?",
    options: ["은행", "병원", "학교", "우체국"],
    answer: 0,
    explanation: "은행 berarti bank."
  },
  {
    id: 4,
    question: "동생은 운동장에서 농구를 합니다. 무엇을 합니까?",
    options: ["축구", "농구", "수영", "야구"],
    answer: 1,
    explanation: "농구 berarti bola basket."
  },
  {
    id: 5,
    question: "오늘은 어제보다 날씨가 따뜻합니다. 오늘 날씨가 어떻습니까?",
    options: ["더 춥습니다", "더 따뜻합니다", "비가 옵니다", "눈이 옵니다"],
    answer: 1,
    explanation: "따뜻합니다 berarti hangat."
  },
  {
    id: 6,
    question: "저는 매일 지하철을 타고 학교에 갑니다. 무엇을 탑니까?",
    options: ["버스", "택시", "지하철", "자전거"],
    answer: 2,
    explanation: "지하철 berarti kereta bawah tanah."
  },
  {
    id: 7,
    question: "시장에서 바나나 세 개를 샀습니다. 바나나를 몇 개 샀습니까?",
    options: ["한 개", "두 개", "세 개", "네 개"],
    answer: 2,
    explanation: "세 개 berarti tiga buah."
  },
  {
    id: 8,
    question: "저는 피곤해서 일찍 잠을 잤습니다. 왜 일찍 잤습니까?",
    options: ["배가 고파서", "피곤해서", "목이 말라서", "날씨가 좋아서"],
    answer: 1,
    explanation: "피곤하다 berarti lelah."
  },
  {
    id: 9,
    question: "병원에 가려면 이 길로 똑바로 가세요. 어떻게 가야 합니까?",
    options: ["왼쪽으로 갑니다", "오른쪽으로 갑니다", "똑바로 갑니다", "뒤로 갑니다"],
    answer: 2,
    explanation: "똑바로 가다 berarti berjalan lurus."
  },
  {
    id: 10,
    question: "저는 겨울에 장갑과 목도리를 사용합니다. 언제 사용합니까?",
    options: ["봄", "여름", "가을", "겨울"],
    answer: 3,
    explanation: "겨울 berarti musim dingin."
  },
  {
    id: 11,
    question: "식당에서 음식을 주문하려고 합니다. 무엇을 해야 합니까?",
    options: ["주문합니다", "잠을 잡니다", "운동합니다", "책을 읽습니다"],
    answer: 0,
    explanation: "주문하다 berarti memesan."
  },
  {
    id: 12,
    question: "저는 매주 일요일에 빨래를 합니다. 무엇을 합니까?",
    options: ["청소", "빨래", "요리", "운동"],
    answer: 1,
    explanation: "빨래하다 berarti mencuci pakaian."
  },
  {
    id: 13,
    question: "기차를 타려면 기차역에 가야 합니다. 어디에 가야 합니까?",
    options: ["공항", "버스 정류장", "기차역", "시장"],
    answer: 2,
    explanation: "기차역 berarti stasiun kereta."
  },
  {
    id: 14,
    question: "저는 한국어를 잘하고 싶어서 매일 공부합니다. 왜 공부합니까?",
    options: ["한국어를 잘하고 싶어서", "잠을 자고 싶어서", "여행을 싫어해서", "음식을 먹고 싶어서"],
    answer: 0,
    explanation: "잘하고 싶다 berarti ingin melakukan sesuatu dengan baik."
  },
  {
    id: 15,
    question: "이 가게는 오전 9시에 문을 열고 오후 8시에 닫습니다. 몇 시에 문을 엽니까?",
    options: ["오전 7시", "오전 8시", "오전 9시", "오전 10시"],
    answer: 2,
    explanation: "오전 9시에 문을 엽니다 berarti buka pukul 9 pagi."
  },
  {
    id: 16,
    question: "공장에서 일할 때 장갑을 착용해야 합니다. 무엇을 착용해야 합니까?",
    options: ["장갑", "목도리", "모자", "양말"],
    answer: 0,
    explanation: "장갑 berarti sarung tangan."
  },
  {
    id: 17,
    question: "저는 친구의 생일에 케이크를 선물했습니다. 무엇을 선물했습니까?",
    options: ["꽃", "책", "케이크", "신발"],
    answer: 2,
    explanation: "케이크 berarti kue."
  },
  {
    id: 18,
    question: "한국에서는 식사하기 전에 손을 씻는 것이 좋습니다. 언제 손을 씻습니까?",
    options: ["식사하기 전", "식사한 후", "잠을 잔 후", "퇴근한 후"],
    answer: 0,
    explanation: "식사하기 전 berarti sebelum makan."
  },
  {
    id: 19,
    question: "작업 중에 이상한 소리가 나면 기계를 멈추고 관리자에게 알려야 합니다. 누구에게 알려야 합니까?",
    options: ["손님", "관리자", "친구", "학생"],
    answer: 1,
    explanation: "관리자 berarti pengelola atau penanggung jawab."
  },
  {
    id: 20,
    question: "공장에서는 작업장을 깨끗하게 청소해야 합니다. 무엇을 해야 합니까?",
    options: ["작업장을 청소합니다", "음식을 만듭니다", "노래합니다", "운동합니다"],
    answer: 0,
    explanation: "작업장을 청소하다 berarti membersihkan tempat kerja."
  }
];

const listeningPack4: Question[] = [
  {
    id: 1,
    question: "몇 시에 아침을 먹습니까?",
    audioText: "저는 매일 아침 일곱 시에 아침을 먹습니다.",
    options: ["6시", "7시", "8시", "9시"],
    answer: 1,
    explanation: "일곱 시 berarti pukul 7."
  },
  {
    id: 2,
    question: "어디에서 음식을 만듭니까?",
    audioText: "어머니는 부엌에서 음식을 만드십니다.",
    options: ["거실", "화장실", "부엌", "방"],
    answer: 2,
    explanation: "부엌에서 berarti di dapur."
  },
  {
    id: 3,
    question: "어디에 갑니까?",
    audioText: "저는 돈을 찾으러 은행에 갑니다.",
    options: ["은행", "병원", "학교", "우체국"],
    answer: 0,
    explanation: "은행에 갑니다 berarti pergi ke bank."
  },
  {
    id: 4,
    question: "무엇을 합니까?",
    audioText: "동생은 운동장에서 농구를 합니다.",
    options: ["축구", "농구", "수영", "야구"],
    answer: 1,
    explanation: "농구를 합니다 berarti bermain bola basket."
  },
  {
    id: 5,
    question: "오늘 날씨가 어떻습니까?",
    audioText: "오늘은 어제보다 날씨가 따뜻합니다.",
    options: ["더 춥습니다", "더 따뜻합니다", "비가 옵니다", "눈이 옵니다"],
    answer: 1,
    explanation: "따뜻합니다 berarti hangat."
  },
  {
    id: 6,
    question: "무엇을 타고 학교에 갑니까?",
    audioText: "저는 매일 지하철을 타고 학교에 갑니다.",
    options: ["버스", "택시", "지하철", "자전거"],
    answer: 2,
    explanation: "지하철을 타다 berarti naik kereta bawah tanah."
  },
  {
    id: 7,
    question: "바나나를 몇 개 샀습니까?",
    audioText: "시장에서 바나나 세 개를 샀습니다.",
    options: ["한 개", "두 개", "세 개", "네 개"],
    answer: 2,
    explanation: "세 개 berarti tiga buah."
  },
  {
    id: 8,
    question: "왜 일찍 잤습니까?",
    audioText: "오늘은 너무 피곤해서 일찍 잠을 잤습니다.",
    options: ["배가 고파서", "피곤해서", "목이 말라서", "날씨가 좋아서"],
    answer: 1,
    explanation: "피곤해서 berarti karena lelah."
  },
  {
    id: 9,
    question: "어떻게 가야 합니까?",
    audioText: "병원에 가려면 이 길로 똑바로 가세요.",
    options: ["왼쪽으로 갑니다", "오른쪽으로 갑니다", "똑바로 갑니다", "뒤로 갑니다"],
    answer: 2,
    explanation: "똑바로 가세요 berarti silakan berjalan lurus."
  },
  {
    id: 10,
    question: "언제 장갑과 목도리를 사용합니까?",
    audioText: "날씨가 추운 겨울에는 장갑과 목도리를 사용합니다.",
    options: ["봄", "여름", "가을", "겨울"],
    answer: 3,
    explanation: "겨울에는 berarti pada musim dingin."
  },
  {
    id: 11,
    question: "식당에서 무엇을 합니까?",
    audioText: "식당에서 음식을 주문합니다.",
    options: ["주문합니다", "잠을 잡니다", "운동합니다", "책을 읽습니다"],
    answer: 0,
    explanation: "음식을 주문하다 berarti memesan makanan."
  },
  {
    id: 12,
    question: "매주 일요일에 무엇을 합니까?",
    audioText: "저는 매주 일요일에 빨래를 합니다.",
    options: ["청소", "빨래", "요리", "운동"],
    answer: 1,
    explanation: "빨래를 합니다 berarti mencuci pakaian."
  },
  {
    id: 13,
    question: "기차를 타려면 어디에 가야 합니까?",
    audioText: "기차를 타려면 기차역에 가야 합니다.",
    options: ["공항", "버스 정류장", "기차역", "시장"],
    answer: 2,
    explanation: "기차역에 가야 합니다 berarti harus pergi ke stasiun kereta."
  },
  {
    id: 14,
    question: "왜 매일 공부합니까?",
    audioText: "한국어를 잘하고 싶어서 매일 공부합니다.",
    options: ["한국어를 잘하고 싶어서", "잠을 자고 싶어서", "여행을 싫어해서", "음식을 먹고 싶어서"],
    answer: 0,
    explanation: "잘하고 싶어서 berarti karena ingin bisa melakukannya dengan baik."
  },
  {
    id: 15,
    question: "가게는 몇 시에 문을 엽니까?",
    audioText: "이 가게는 오전 아홉 시에 문을 열고 오후 여덟 시에 닫습니다.",
    options: ["오전 7시", "오전 8시", "오전 9시", "오전 10시"],
    answer: 2,
    explanation: "오전 아홉 시 berarti pukul 9 pagi."
  },
  {
    id: 16,
    question: "무엇을 착용해야 합니까?",
    audioText: "공장에서 일할 때는 장갑을 착용해야 합니다.",
    options: ["장갑", "목도리", "모자", "양말"],
    answer: 0,
    explanation: "장갑을 착용하다 berarti memakai sarung tangan."
  },
  {
    id: 17,
    question: "친구에게 무엇을 선물했습니까?",
    audioText: "친구의 생일에 맛있는 케이크를 선물했습니다.",
    options: ["꽃", "책", "케이크", "신발"],
    answer: 2,
    explanation: "케이크를 선물했습니다 berarti memberikan kue sebagai hadiah."
  },
  {
    id: 18,
    question: "언제 손을 씻는 것이 좋습니까?",
    audioText: "식사하기 전에 손을 깨끗하게 씻으세요.",
    options: ["식사하기 전", "식사한 후", "잠을 잔 후", "퇴근한 후"],
    answer: 0,
    explanation: "식사하기 전에 berarti sebelum makan."
  },
  {
    id: 19,
    question: "누구에게 알려야 합니까?",
    audioText: "작업 중에 기계에서 이상한 소리가 나면 관리자에게 알려 주세요.",
    options: ["손님", "관리자", "친구", "학생"],
    answer: 1,
    explanation: "관리자에게 알려 주세요 berarti beri tahu penanggung jawab."
  },
  {
    id: 20,
    question: "무엇을 해야 합니까?",
    audioText: "작업이 끝나면 작업장을 깨끗하게 청소하세요.",
    options: ["작업장을 청소합니다", "음식을 만듭니다", "노래합니다", "운동합니다"],
    answer: 0,
    explanation: "작업장을 청소하세요 berarti bersihkan tempat kerja."
  }
];

const readingPack5: Question[] = [
  {
    id: 1,
    question: "다음 중 우체국에서 하는 일은 무엇입니까?",
    options: ["편지를 보냅니다", "음식을 만듭니다", "옷을 팝니다", "차를 수리합니다"],
    answer: 0,
    explanation: "우체국은 kantor pos. 편지를 보냅니다 berarti mengirim surat."
  },
  {
    id: 2,
    question: "저는 매일 아침 신문을 ______.",
    options: ["읽습니다", "마십니다", "신습니다", "탑니다"],
    answer: 0,
    explanation: "읽습니다 berarti membaca. Surat kabar dibaca."
  },
  {
    id: 3,
    question: "다음 중 교통수단이 아닌 것은 무엇입니까?",
    options: ["비행기", "기차", "자전거", "냉장고"],
    answer: 3,
    explanation: "냉장고 berarti kulkas, bukan alat transportasi."
  },
  {
    id: 4,
    question: "오늘은 비가 옵니다. 무엇을 준비해야 합니까?",
    options: ["우산", "선글라스", "수영복", "모자"],
    answer: 0,
    explanation: "Saat hujan, kita menyiapkan 우산 (payung)."
  },
  {
    id: 5,
    question: "저는 시장에서 사과 세 개를 ______.",
    options: ["샀습니다", "잤습니다", "걸었습니다", "열었습니다"],
    answer: 0,
    explanation: "샀습니다 berarti sudah membeli."
  },
  {
    id: 6,
    question: "다음 중 병원에서 만날 수 있는 사람은 누구입니까?",
    options: ["의사", "요리사", "운전기사", "경찰관"],
    answer: 0,
    explanation: "의사 berarti dokter yang bekerja di rumah sakit."
  },
  {
    id: 7,
    question: "저는 한국어를 잘하고 싶어서 매일 ______.",
    options: ["공부합니다", "요리합니다", "운전합니다", "청소합니다"],
    answer: 0,
    explanation: "공부합니다 berarti belajar."
  },
  {
    id: 8,
    question: "다음 중 과일은 무엇입니까?",
    options: ["당근", "양파", "포도", "감자"],
    answer: 2,
    explanation: "포도 berarti anggur, termasuk buah-buahan."
  },
  {
    id: 9,
    question: "아버지는 회사에 ______ 갑니다.",
    options: ["버스를 타고", "밥을 먹고", "책을 읽고", "잠을 자고"],
    answer: 0,
    explanation: "버스를 타고 berarti naik bus."
  },
  {
    id: 10,
    question: "도서관에서는 조용히 해야 합니다. 왜 그렇습니까?",
    options: ["사람들이 공부하기 때문입니다", "음식을 만들기 때문입니다", "운동하기 때문입니다", "노래하기 때문입니다"],
    answer: 0,
    explanation: "Di perpustakaan orang belajar, sehingga harus tenang."
  },
  {
    id: 11,
    question: "저는 목이 아픕니다. 어디에 가야 합니까?",
    options: ["병원", "시장", "공원", "은행"],
    answer: 0,
    explanation: "병원 berarti rumah sakit. Kita pergi ke rumah sakit saat sakit."
  },
  {
    id: 12,
    question: "다음 중 겨울에 입는 옷은 무엇입니까?",
    options: ["두꺼운 외투", "반팔 티셔츠", "수영복", "반바지"],
    answer: 0,
    explanation: "두꺼운 외투 berarti mantel tebal untuk musim dingin."
  },
  {
    id: 13,
    question: "저는 친구에게 생일 선물을 ______.",
    options: ["주었습니다", "받았습니다", "씻었습니다", "닫았습니다"],
    answer: 0,
    explanation: "주었습니다 berarti memberikan. Kalimatnya berarti saya memberi hadiah ulang tahun kepada teman."
  },
  {
    id: 14,
    question: "다음 중 주방에서 사용하는 물건은 무엇입니까?",
    options: ["프라이팬", "베개", "구두", "가방"],
    answer: 0,
    explanation: "프라이팬 berarti wajan yang digunakan di dapur."
  },
  {
    id: 15,
    question: "수업이 끝난 후에 학생들은 집에 ______.",
    options: ["돌아갑니다", "출근합니다", "수영합니다", "요리합니다"],
    answer: 0,
    explanation: "돌아갑니다 berarti pulang atau kembali."
  },
  {
    id: 16,
    question: "저는 주말에 가족과 함께 산에 ______.",
    options: ["갑니다", "먹습니다", "마십니다", "입습니다"],
    answer: 0,
    explanation: "산에 갑니다 berarti pergi ke gunung."
  },
  {
    id: 17,
    question: "다음 중 시간을 확인할 때 사용하는 것은 무엇입니까?",
    options: ["시계", "거울", "의자", "냄비"],
    answer: 0,
    explanation: "시계 berarti jam untuk melihat waktu."
  },
  {
    id: 18,
    question: "저는 손이 더러워서 비누로 손을 ______.",
    options: ["씻습니다", "입습니다", "탑니다", "잡니다"],
    answer: 0,
    explanation: "씻습니다 berarti mencuci."
  },
  {
    id: 19,
    question: "회사에 늦을 것 같습니다. 누구에게 연락해야 합니까?",
    options: ["상사", "손님", "학생", "친구의 동생"],
    answer: 0,
    explanation: "상사 berarti atasan. Jika terlambat ke perusahaan, hubungi atasan."
  },
  {
    id: 20,
    question: "작업이 끝났습니다. 이제 무엇을 해야 합니까?",
    options: ["작업장을 정리합니다", "기계를 계속 켭니다", "쓰레기를 바닥에 둡니다", "안전모를 던집니다"],
    answer: 0,
    explanation: "Setelah pekerjaan selesai, area kerja harus dirapikan."
  }
];

const listeningPack5: Question[] = [
  {
    id: 1,
    question: "남자는 아침에 무엇을 합니까?",
    options: ["신문을 읽습니다", "운동을 합니다", "청소를 합니다", "요리를 합니다"],
    answer: 0,
    explanation: "Pria membaca koran pada pagi hari.",
    audioText: "남자는 아침에 신문을 읽습니다."
  },
  {
    id: 2,
    question: "여자는 어디에 갑니까?",
    options: ["우체국", "병원", "학교", "은행"],
    answer: 1,
    explanation: "Wanita pergi ke rumah sakit.",
    audioText: "여자는 병원에 갑니다."
  },
  {
    id: 3,
    question: "남자는 무엇을 타고 회사에 갑니까?",
    options: ["버스", "택시", "자전거", "기차"],
    answer: 2,
    explanation: "Pria pergi ke perusahaan dengan sepeda.",
    audioText: "남자는 자전거를 타고 회사에 갑니다."
  },
  {
    id: 4,
    question: "오늘 날씨가 어떻습니까?",
    options: ["비가 옵니다", "눈이 옵니다", "덥습니다", "춥습니다"],
    answer: 0,
    explanation: "Hari ini hujan.",
    audioText: "오늘은 비가 옵니다."
  },
  {
    id: 5,
    question: "여자는 시장에서 무엇을 삽니까?",
    options: ["사과", "우유", "빵", "고기"],
    answer: 0,
    explanation: "Wanita membeli apel di pasar.",
    audioText: "여자는 시장에서 사과를 삽니다."
  },
  {
    id: 6,
    question: "남자의 직업은 무엇입니까?",
    options: ["의사", "요리사", "경찰관", "운전기사"],
    answer: 1,
    explanation: "Pria bekerja sebagai koki.",
    audioText: "남자는 요리사입니다."
  },
  {
    id: 7,
    question: "여자는 무엇을 공부합니까?",
    options: ["한국어", "영어", "수학", "역사"],
    answer: 0,
    explanation: "Wanita belajar bahasa Korea.",
    audioText: "여자는 한국어를 공부합니다."
  },
  {
    id: 8,
    question: "남자는 어떤 과일을 좋아합니까?",
    options: ["포도", "바나나", "수박", "딸기"],
    answer: 3,
    explanation: "Pria menyukai stroberi.",
    audioText: "남자는 딸기를 좋아합니다."
  },
  {
    id: 9,
    question: "여자는 어디에서 책을 읽습니까?",
    options: ["도서관", "식당", "공원", "시장"],
    answer: 0,
    explanation: "Wanita membaca buku di perpustakaan.",
    audioText: "여자는 도서관에서 책을 읽습니다."
  },
  {
    id: 10,
    question: "남자는 무엇을 마십니까?",
    options: ["물", "커피", "우유", "주스"],
    answer: 1,
    explanation: "Pria minum kopi.",
    audioText: "남자는 커피를 마십니다."
  },
  {
    id: 11,
    question: "여자는 왜 병원에 갑니까?",
    options: ["배가 아파서", "배가 고파서", "졸려서", "목이 말라서"],
    answer: 0,
    explanation: "Wanita pergi ke rumah sakit karena sakit perut.",
    audioText: "여자는 배가 아파서 병원에 갑니다."
  },
  {
    id: 12,
    question: "남자는 겨울에 무엇을 입습니까?",
    options: ["두꺼운 외투", "반팔 옷", "수영복", "반바지"],
    answer: 0,
    explanation: "Pria memakai mantel tebal saat musim dingin.",
    audioText: "남자는 겨울에 두꺼운 외투를 입습니다."
  },
  {
    id: 13,
    question: "여자는 친구에게 무엇을 줍니까?",
    options: ["생일 선물", "책", "꽃", "우산"],
    answer: 0,
    explanation: "Wanita memberikan hadiah ulang tahun kepada temannya.",
    audioText: "여자는 친구에게 생일 선물을 줍니다."
  },
  {
    id: 14,
    question: "남자는 주방에서 무엇을 사용합니까?",
    options: ["프라이팬", "베개", "가방", "거울"],
    answer: 0,
    explanation: "Pria menggunakan wajan di dapur.",
    audioText: "남자는 주방에서 프라이팬을 사용합니다."
  },
  {
    id: 15,
    question: "수업은 몇 시에 끝납니까?",
    options: ["오후 세 시", "오후 두 시", "오전 열 시", "오후 다섯 시"],
    answer: 0,
    explanation: "Pelajaran selesai pukul tiga sore.",
    audioText: "수업은 오후 세 시에 끝납니다."
  },
  {
    id: 16,
    question: "여자는 주말에 누구와 산에 갑니까?",
    options: ["가족", "친구", "선생님", "동료"],
    answer: 0,
    explanation: "Wanita pergi ke gunung bersama keluarga.",
    audioText: "여자는 주말에 가족과 함께 산에 갑니다."
  },
  {
    id: 17,
    question: "남자는 무엇으로 시간을 확인합니까?",
    options: ["시계", "휴대전화", "컴퓨터", "텔레비전"],
    answer: 0,
    explanation: "Pria melihat waktu menggunakan jam.",
    audioText: "남자는 시계로 시간을 확인합니다."
  },
  {
    id: 18,
    question: "여자는 언제 손을 씻습니까?",
    options: ["식사하기 전에", "잠을 잔 후에", "운동하기 전에", "집에 가기 전에"],
    answer: 0,
    explanation: "Wanita mencuci tangan sebelum makan.",
    audioText: "여자는 식사하기 전에 손을 씻습니다."
  },
  {
    id: 19,
    question: "남자는 왜 상사에게 연락합니까?",
    options: ["회사에 늦어서", "일찍 도착해서", "점심을 먹어서", "퇴근해서"],
    answer: 0,
    explanation: "Pria menghubungi atasan karena akan terlambat ke perusahaan.",
    audioText: "남자는 회사에 늦을 것 같아서 상사에게 연락합니다."
  },
  {
    id: 20,
    question: "작업이 끝난 후에 무엇을 합니까?",
    options: ["작업장을 정리합니다", "기계를 켭니다", "음식을 만듭니다", "운동을 합니다"],
    answer: 0,
    explanation: "Setelah pekerjaan selesai, area kerja dirapikan.",
    audioText: "작업이 끝난 후에 작업장을 정리합니다."
  }
];

const readingPack6: Question[] = [
  {
    id: 1,
    question: "공장에서 일하기 전에 작업 지시서를 먼저 확인해야 합니다. 무엇을 확인해야 합니까?",
    options: ["작업 지시서", "점심 메뉴", "버스 시간", "날씨"],
    answer: 0,
    explanation: "Sebelum bekerja di pabrik, pekerja harus memeriksa instruksi kerja."
  },
  {
    id: 2,
    question: "기계가 갑자기 멈추면 어떻게 해야 합니까?",
    options: ["관리자에게 보고합니다", "혼자서 고칩니다", "계속 사용합니다", "전원을 켭니다"],
    answer: 0,
    explanation: "Jika mesin tiba-tiba berhenti, laporkan kepada pengawas."
  },
  {
    id: 3,
    question: "저는 어제 동료와 함께 공장을 청소했습니다. 언제 청소했습니까?",
    options: ["오늘", "내일", "어제", "모레"],
    answer: 2,
    explanation: "어제 berarti kemarin."
  },
  {
    id: 4,
    question: "작업 중에는 휴대전화를 사용하지 않는 것이 좋습니다. 왜 그렇습니까?",
    options: ["안전에 위험할 수 있기 때문입니다", "전화 요금이 비싸기 때문입니다", "배터리가 없기 때문입니다", "화면이 작기 때문입니다"],
    answer: 0,
    explanation: "Menggunakan ponsel saat bekerja dapat membahayakan keselamatan."
  },
  {
    id: 5,
    question: "다음 중 올바른 작업복 착용 방법은 무엇입니까?",
    options: ["단추를 잘 잠급니다", "소매를 길게 늘어뜨립니다", "신발 끈을 풀어 놓습니다", "보호 장비를 착용하지 않습니다"],
    answer: 0,
    explanation: "Pakaian kerja harus dikenakan dengan benar dan dikancingkan dengan baik."
  },
  {
    id: 6,
    question: "비가 많이 와서 도로가 미끄럽습니다. 운전할 때 어떻게 해야 합니까?",
    options: ["속도를 줄입니다", "빨리 운전합니다", "급하게 방향을 바꿉니다", "앞차와 가까이 갑니다"],
    answer: 0,
    explanation: "Saat jalan licin karena hujan, pengemudi harus mengurangi kecepatan."
  },
  {
    id: 7,
    question: "한국에 온 지 6개월이 되었습니다. 얼마나 한국에 있었습니까?",
    options: ["6개월", "1년", "2개월", "3년"],
    answer: 0,
    explanation: "6개월 berarti enam bulan."
  },
  {
    id: 8,
    question: "작업이 끝나면 사용한 도구를 제자리에 놓아야 합니다. 무엇을 해야 합니까?",
    options: ["도구를 정리합니다", "도구를 버립니다", "도구를 숨깁니다", "도구를 빌려줍니다"],
    answer: 0,
    explanation: "Setelah bekerja, alat harus dikembalikan ke tempatnya."
  },
  {
    id: 9,
    question: "어제부터 이가 아파서 음식을 잘 먹지 못합니다. 어디에 가야 합니까?",
    options: ["치과", "은행", "우체국", "도서관"],
    answer: 0,
    explanation: "치과 berarti dokter gigi atau klinik gigi."
  },
  {
    id: 10,
    question: "동료가 무거운 상자를 옮기고 있습니다. 무엇이라고 말하는 것이 좋습니까?",
    options: ["제가 도와드릴까요?", "혼자 하세요", "빨리 가세요", "상자를 버리세요"],
    answer: 0,
    explanation: "제가 도와드릴까요? berarti Bolehkah saya membantu Anda?"
  },
  {
    id: 11,
    question: "오늘은 평소보다 일이 많아서 퇴근 시간이 늦어졌습니다. 왜 늦게 퇴근했습니까?",
    options: ["일이 많아서", "일이 없어서", "휴가를 가서", "일찍 도착해서"],
    answer: 0,
    explanation: "Pekerjaan lebih banyak dari biasanya sehingga pulang terlambat."
  },
  {
    id: 12,
    question: "공장 안에서 화재가 발생하면 먼저 무엇을 해야 합니까?",
    options: ["안전한 장소로 대피합니다", "물건을 정리합니다", "계속 작업합니다", "사진을 찍습니다"],
    answer: 0,
    explanation: "Jika terjadi kebakaran, segera evakuasi ke tempat aman dan ikuti prosedur darurat."
  },
  {
    id: 13,
    question: "저는 한국 음식을 먹어 본 적이 있습니다. 이 문장의 뜻은 무엇입니까?",
    options: ["Saya pernah mencoba makanan Korea", "Saya belum makan makanan Korea", "Saya akan memasak makanan Korea", "Saya tidak suka makanan Korea"],
    answer: 0,
    explanation: "먹어 본 적이 있습니다 menyatakan pengalaman pernah melakukan sesuatu."
  },
  {
    id: 14,
    question: "월급을 받은 후에 생활비와 저축할 돈을 나누었습니다. 무엇을 했습니까?",
    options: ["돈을 계획적으로 관리했습니다", "돈을 모두 사용했습니다", "돈을 빌렸습니다", "월급을 받지 않았습니다"],
    answer: 0,
    explanation: "Membagi uang untuk kebutuhan dan tabungan berarti mengelola keuangan dengan terencana."
  },
  {
    id: 15,
    question: "작업장 바닥에 기름이 떨어져 있습니다. 어떻게 해야 합니까?",
    options: ["주변에 알리고 안전하게 청소합니다", "그냥 지나갑니다", "물을 더 붓습니다", "그 위에서 작업합니다"],
    answer: 0,
    explanation: "Tumpahan minyak harus dilaporkan dan dibersihkan dengan aman karena dapat menyebabkan terpeleset."
  },
  {
    id: 16,
    question: "한국에서는 식사할 때 어른이 먼저 수저를 든 후에 식사를 시작하는 것이 예의입니다. 무엇이 예의입니까?",
    options: ["어른이 먼저 식사를 시작한 후 먹습니다", "먼저 음식을 많이 먹습니다", "식사 중에 큰 소리로 말합니다", "음식을 남기고 갑니다"],
    answer: 0,
    explanation: "Dalam budaya makan Korea, menunggu orang yang lebih tua mulai makan merupakan bentuk sopan santun."
  },
  {
    id: 17,
    question: "작업 중에 이상한 냄새가 나면 어떻게 해야 합니까?",
    options: ["작업을 멈추고 관리자에게 알립니다", "냄새를 무시합니다", "창고에 혼자 들어갑니다", "계속 작업합니다"],
    answer: 0,
    explanation: "Jika muncul bau tidak biasa, hentikan pekerjaan dan laporkan kepada pengawas sesuai prosedur."
  },
  {
    id: 18,
    question: "이번 주 토요일에는 회사에서 안전 교육을 실시합니다. 언제 교육을 합니까?",
    options: ["이번 주 토요일", "이번 주 월요일", "다음 주 금요일", "어제"],
    answer: 0,
    explanation: "이번 주 토요일 berarti hari Sabtu minggu ini."
  },
  {
    id: 19,
    question: "한국어를 잘 이해하지 못하면 어떻게 하는 것이 좋습니까?",
    options: ["다시 설명해 달라고 부탁합니다", "모르는 척합니다", "그냥 대답합니다", "자리를 떠납니다"],
    answer: 0,
    explanation: "Jika tidak memahami bahasa Korea, mintalah orang lain menjelaskan kembali."
  },
  {
    id: 20,
    question: "퇴근하기 전에 기계의 전원을 확인하고 작업장을 정리해야 합니다. 언제 확인해야 합니까?",
    options: ["퇴근하기 전", "출근하기 전날", "점심시간 후에만", "휴일에"],
    answer: 0,
    explanation: "Sebelum pulang kerja, periksa kondisi mesin dan rapikan tempat kerja."
  }
];

const listeningPack6: Question[] = [
  {
    id: 1,
    question: "남자는 작업을 시작하기 전에 무엇을 확인합니까?",
    options: ["작업 지시서", "점심 메뉴", "버스 시간", "날씨"],
    answer: 0,
    explanation: "Pria memeriksa instruksi kerja sebelum mulai bekerja.",
    audioText: "남자는 작업을 시작하기 전에 작업 지시서를 확인합니다."
  },
  {
    id: 2,
    question: "기계가 갑자기 멈추면 남자는 누구에게 보고해야 합니까?",
    options: ["관리자", "친구", "손님", "운전기사"],
    answer: 0,
    explanation: "Jika mesin berhenti tiba-tiba, pria harus melapor kepada pengawas.",
    audioText: "기계가 갑자기 멈추면 관리자에게 보고해야 합니다."
  },
  {
    id: 3,
    question: "여자는 언제 공장을 청소했습니까?",
    options: ["어제", "오늘", "내일", "모레"],
    answer: 0,
    explanation: "Wanita membersihkan pabrik kemarin.",
    audioText: "여자는 어제 동료와 함께 공장을 청소했습니다."
  },
  {
    id: 4,
    question: "작업 중에 휴대전화를 사용하면 왜 위험합니까?",
    options: ["주의가 흐트러질 수 있어서", "전화 요금이 비싸서", "배터리가 없어서", "화면이 작아서"],
    answer: 0,
    explanation: "Penggunaan ponsel dapat mengalihkan perhatian saat bekerja.",
    audioText: "작업 중에 휴대전화를 사용하면 주의가 흐트러질 수 있어서 위험합니다."
  },
  {
    id: 5,
    question: "남자는 작업복을 어떻게 입어야 합니까?",
    options: ["단추를 잘 잠급니다", "소매를 늘어뜨립니다", "신발 끈을 풉니다", "보호 장비를 벗습니다"],
    answer: 0,
    explanation: "Pria harus mengenakan pakaian kerja dengan mengancingkannya secara benar.",
    audioText: "남자는 작업복의 단추를 잘 잠가야 합니다."
  },
  {
    id: 6,
    question: "비가 많이 올 때 운전자는 어떻게 해야 합니까?",
    options: ["속도를 줄입니다", "빨리 운전합니다", "급하게 방향을 바꿉니다", "앞차와 가까이 갑니다"],
    answer: 0,
    explanation: "Saat hujan deras, pengemudi harus mengurangi kecepatan.",
    audioText: "비가 많이 올 때는 속도를 줄여서 운전해야 합니다."
  },
  {
    id: 7,
    question: "남자는 한국에 온 지 얼마나 되었습니까?",
    options: ["6개월", "1년", "2개월", "3년"],
    answer: 0,
    explanation: "Pria sudah tinggal di Korea selama enam bulan.",
    audioText: "남자는 한국에 온 지 6개월이 되었습니다."
  },
  {
    id: 8,
    question: "작업이 끝난 후에 도구를 어디에 놓아야 합니까?",
    options: ["제자리", "바닥", "복도", "식당"],
    answer: 0,
    explanation: "Setelah bekerja, alat harus diletakkan kembali di tempatnya.",
    audioText: "작업이 끝나면 사용한 도구를 제자리에 놓아야 합니다."
  },
  {
    id: 9,
    question: "여자는 왜 치과에 갑니까?",
    options: ["이가 아파서", "배가 고파서", "잠을 못 자서", "목이 말라서"],
    answer: 0,
    explanation: "Wanita pergi ke dokter gigi karena sakit gigi.",
    audioText: "여자는 어제부터 이가 아파서 치과에 갑니다."
  },
  {
    id: 10,
    question: "남자는 동료에게 무엇이라고 말합니까?",
    options: ["제가 도와드릴까요?", "혼자 하세요", "빨리 가세요", "상자를 버리세요"],
    answer: 0,
    explanation: "Pria menawarkan bantuan kepada rekannya.",
    audioText: "제가 도와드릴까요?"
  },
  {
    id: 11,
    question: "여자는 왜 평소보다 늦게 퇴근했습니까?",
    options: ["일이 많아서", "휴가를 가서", "일이 없어서", "일찍 도착해서"],
    answer: 0,
    explanation: "Wanita pulang lebih lambat karena pekerjaannya banyak.",
    audioText: "오늘은 평소보다 일이 많아서 늦게 퇴근했습니다."
  },
  {
    id: 12,
    question: "공장에서 화재가 발생하면 어떻게 해야 합니까?",
    options: ["안전한 장소로 대피합니다", "계속 작업합니다", "물건을 정리합니다", "사진을 찍습니다"],
    answer: 0,
    explanation: "Jika terjadi kebakaran di pabrik, segera evakuasi ke tempat aman.",
    audioText: "공장에서 화재가 발생하면 안전한 장소로 대피해야 합니다."
  },
  {
    id: 13,
    question: "남자는 한국 음식을 먹어 본 적이 있습니까?",
    options: ["네, 있습니다", "아니요, 없습니다", "아직 모릅니다", "먹고 싶지 않습니다"],
    answer: 0,
    explanation: "Pria pernah mencoba makanan Korea.",
    audioText: "남자는 한국 음식을 먹어 본 적이 있습니다."
  },
  {
    id: 14,
    question: "여자는 월급을 받은 후에 무엇을 했습니까?",
    options: ["생활비와 저축할 돈을 나누었습니다", "돈을 모두 사용했습니다", "돈을 빌렸습니다", "월급을 받지 않았습니다"],
    answer: 0,
    explanation: "Wanita membagi gaji untuk biaya hidup dan tabungan.",
    audioText: "여자는 월급을 받은 후에 생활비와 저축할 돈을 나누었습니다."
  },
  {
    id: 15,
    question: "작업장 바닥에 기름이 떨어져 있으면 어떻게 해야 합니까?",
    options: ["주변에 알리고 안전하게 청소합니다", "그냥 지나갑니다", "물을 더 붓습니다", "계속 작업합니다"],
    answer: 0,
    explanation: "Tumpahan minyak harus dilaporkan dan dibersihkan dengan aman.",
    audioText: "작업장 바닥에 기름이 떨어져 있으면 주변에 알리고 안전하게 청소해야 합니다."
  },
  {
    id: 16,
    question: "한국에서는 식사할 때 누가 먼저 수저를 듭니까?",
    options: ["어른", "어린이", "손님만", "주방 직원"],
    answer: 0,
    explanation: "Dalam kebiasaan makan Korea, orang yang lebih tua biasanya mulai makan terlebih dahulu.",
    audioText: "한국에서는 식사할 때 어른이 먼저 수저를 듭니다."
  },
  {
    id: 17,
    question: "작업 중에 이상한 냄새가 나면 어떻게 해야 합니까?",
    options: ["작업을 멈추고 관리자에게 알립니다", "냄새를 무시합니다", "계속 작업합니다", "혼자 창고에 들어갑니다"],
    answer: 0,
    explanation: "Jika tercium bau tidak biasa, hentikan pekerjaan dan laporkan kepada pengawas.",
    audioText: "작업 중에 이상한 냄새가 나면 작업을 멈추고 관리자에게 알려야 합니다."
  },
  {
    id: 18,
    question: "회사의 안전 교육은 언제 실시합니까?",
    options: ["이번 주 토요일", "이번 주 월요일", "다음 주 금요일", "어제"],
    answer: 0,
    explanation: "Pelatihan keselamatan perusahaan dilaksanakan Sabtu minggu ini.",
    audioText: "이번 주 토요일에는 회사에서 안전 교육을 실시합니다."
  },
  {
    id: 19,
    question: "한국어를 잘 이해하지 못하면 어떻게 하는 것이 좋습니까?",
    options: ["다시 설명해 달라고 부탁합니다", "모르는 척합니다", "그냥 대답합니다", "자리를 떠납니다"],
    answer: 0,
    explanation: "Jika tidak memahami bahasa Korea, mintalah penjelasan ulang.",
    audioText: "한국어를 잘 이해하지 못하면 다시 설명해 달라고 부탁하는 것이 좋습니다."
  },
  {
    id: 20,
    question: "남자는 퇴근하기 전에 무엇을 확인합니까?",
    options: ["기계의 전원", "점심 메뉴", "버스 요금", "날씨"],
    answer: 0,
    explanation: "Pria memeriksa daya mesin sebelum pulang kerja.",
    audioText: "남자는 퇴근하기 전에 기계의 전원을 확인합니다."
  }
];

export const examPacks: ExamPack[] = levels.map((level, index) => {
  const readingStart = index * 20;
  const listeningStart = index * 20;

  const reading =
    index === 1
      ? readingPack2
      : index === 2
        ? readingPack3
        : index === 3
          ? readingPack4
          : index === 4
            ? readingPack5
            : index === 5
              ? readingPack6
              : readingQuestions.map((q) => ({
                  ...q,
                  id: q.id + readingStart,
                }));

  const listening =
    index === 1
      ? listeningPack2
      : index === 2
        ? listeningPack3
        : index === 3
          ? listeningPack4
          : index === 4
            ? listeningPack5
            : index === 5
              ? listeningPack6
              : listeningQuestions.map((q) => ({
                  ...q,
                  id: q.id + listeningStart,
                }));

  return {
    id: index + 1,
    title: `Paket ${String(index + 1).padStart(2, "0")}`,
    level,
    description: `Latihan EPS-TOPIK tingkat ${level.toLowerCase()}.`,
    reading,
    listening,
  };
});
