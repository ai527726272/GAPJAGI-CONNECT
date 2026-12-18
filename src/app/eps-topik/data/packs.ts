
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
  "Lanjutan", "Lanjutan", "Lanjutan", "Lanjutan", "Lanjutan",
  "Campuran", "Campuran", "Campuran", "Campuran", "Campuran",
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

export const examPacks: ExamPack[] = levels.map((level, index) => ({
  id: index + 1,
  title: `Paket ${String(index + 1).padStart(2, "0")}`,
  level,
  description: `Latihan EPS-TOPIK tingkat ${level.toLowerCase()}.`,
  reading: readingQuestions.map((q) => ({ ...q })),
  listening: listeningQuestions.map((q) => ({ ...q })),
}));
