import { useParams, useNavigate } from "react-router-dom";

const data = {
  "Wo & Woher": {
    title: "Wo & Woher (Dimana & Dari mana)",
    memo: [
      "Wo = dimana (tanpa R)",
      "Woher = dari mana (pakai R)",
      "Wer = siapa (orang)",
      "Wie = bagaimana",
      "Was = apa",
      "Wann = kapan",
    ],
    material: [
      {
        q: "Wo wohnst du?",
        a: "Ich wohne in Bangkalan.",
        id: "Dimana kamu tinggal?",
      },
      {
        q: "Woher kommst du?",
        a: "Ich komme aus Pagaralam.",
        id: "Dari mana kamu berasal?",
      },
    ],
  },

  Wie: {
    title: "Wie (Bagaimana / Nama)",
    memo: [
      "Wie heißt du? = siapa nama kamu",
      "Ich bin = saya adalah",
      "Wie = cara / bagaimana / nama",
    ],
    material: [
      {
        q: "Wie heißt du?",
        a: "Ich heiße Acha.",
        id: "Siapa nama kamu?",
      },
    ],
  },

  Wer: {
    title: "Wer ist das? (Siapa dia)",
    memo: [
      "Wer = siapa (orang)",
      "Er = laki-laki",
      "Sie = perempuan",
      "Es = benda/netral",
      "Subjek = pelaku dalam kalimat",
    ],
    material: [
      {
        q: "Wer ist sie?",
        a: "Sie ist meine Freundin.",
        id: "Dia adalah teman perempuan saya.",
      },
      {
        q: "Wer bist du?",
        a: "Ich bin Acha.",
        id: "Siapa kamu?",
      },
    ],
  },

  "Was & Wann": {
    title: "Was & Wann",
    memo: [
      "Was = apa",
      "Wann = kapan",
      "Was + verb = menanyakan aktivitas",
      "Wann + waktu = menanyakan waktu",
    ],
    material: [
      {
        q: "Was lernst du?",
        a: "Ich lerne Deutsch.",
        id: "Apa yang kamu pelajari?",
      },
      {
        q: "Was machst du?",
        a: "Ich lese ein Buch.",
        id: "Apa yang kamu lakukan?",
      },
      {
        q: "Wann kommt er?",
        a: "Er kommt morgen.",
        id: "Kapan dia datang?",
      },
    ],
  },

  "W-Fragen": {
    title: "W-Fragen (Pertanyaan dasar)",
    memo: [
      "Wo = dimana",
      "Woher = dari mana",
      "Wie = bagaimana",
      "Wer = siapa",
      "Was = apa",
      "Wann = kapan",
      "Semua verb berubah sesuai subjek (konjugasi)",
    ],
    material: [
      {
        q: "wo = dimana",
        a: "",
        id: "Tempat",
      },
      {
        q: "woher = dari mana",
        a: "",
        id: "Asal",
      },
      {
        q: "wie = bagaimana",
        a: "",
        id: "Cara / nama",
      },
      {
        q: "wer = siapa",
        a: "",
        id: "Orang",
      },
      {
        q: "was = apa",
        a: "",
        id: "Benda / aktivitas",
      },
      {
        q: "wann = kapan",
        a: "",
        id: "Waktu",
      },
    ],
  },

  Verben: {
    title: "Unregelmäßige Verben (Kata kerja tidak beraturan)",
    memo: [
      "Kata kerja berubah sesuai subjek (konjugasi)",
      "Contoh: ich lese, du liest, er liest",
      "ich = bentuk dasar + e (kadang berubah)",
      "du / er = bentuk berubah (sering ada i / ie)",
    ],
    material: [
      {
        q: "lesen",
        a: "ich lese | du liest | er liest | wir lesen",
        id: "membaca",
      },
      {
        q: "sprechen",
        a: "ich spreche | du sprichst | er spricht | wir sprechen",
        id: "berbicara",
      },
      {
        q: "sehen",
        a: "ich sehe | du siehst | er sieht | wir sehen",
        id: "melihat",
      },
      {
        q: "sein",
        a: "ich bin | du bist | er ist | wir sind",
        id: "kata kerja 'to be'",
      },
    ],
  },

  Zahlen: {
    title: "Zahlen (Angka)",
    memo: [
      "0–12 harus dihafal",
      "13–19 = tambah -zehn",
      "20+ pakai pola puluhan",
      "21–99 = satuan + und + puluhan",
      "Contoh: 21 = ein und zwanzig",
      "60/70/80/90 = -zig",
      "hundert = 100",
      "tausend = 1000",
    ],
    material: [
      { q: "eins", a: "1", id: "1" },
      { q: "zwei", a: "2", id: "2" },
      { q: "drei", a: "3", id: "3" },
      { q: "vier", a: "4", id: "4" },
      { q: "fünf", a: "5", id: "5" },
      { q: "sechs", a: "6", id: "6" },
      { q: "sieben", a: "7", id: "7" },
      { q: "acht", a: "8", id: "8" },
      { q: "neun", a: "9", id: "9" },
      { q: "zehn", a: "10", id: "10" },
      { q: "elf", a: "11", id: "11" },
      { q: "zwölf", a: "12", id: "12" },
      { q: "dreizehn", a: "13", id: "13" },
      { q: "vierzehn", a: "14", id: "14" },
      { q: "fünfzehn", a: "15", id: "15" },
      { q: "sechzehn", a: "16", id: "16" },
      { q: "siebzehn", a: "17", id: "17" },
      { q: "achtzehn", a: "18", id: "18" },
      { q: "neunzehn", a: "19", id: "19" },
      { q: "zwanzig", a: "20", id: "20" },
      { q: "einundzwanzig", a: "21", id: "21" },
      { q: "zweiundzwanzig", a: "22", id: "22" },
      { q: "dreiundzwanzig", a: "23", id: "23" },
      { q: "vierundzwanzig", a: "24", id: "24" },
      { q: "fünfundzwanzig", a: "25", id: "25" },
      { q: "dreißig", a: "30", id: "30" },
      { q: "vierzig", a: "40", id: "40" },
      { q: "fünfzig", a: "50", id: "50" },
      { q: "sechzig", a: "60", id: "60" },
      { q: "siebzig", a: "70", id: "70" },
      { q: "achtzig", a: "80", id: "80" },
      { q: "neunzig", a: "90", id: "90" },
      { q: "hundert", a: "100", id: "100" },
    ],
  },
};

export default function Lesson() {
  const { title } = useParams();
  const navigate = useNavigate();

  const lesson = data[decodeURIComponent(title)];

  if (!lesson) {
    return (
      <div className="p-10">
        <p>Materi tidak ditemukan</p>
        <button onClick={() => navigate(-1)}>Kembali</button>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-pink-100 via-pink-50 to-white p-10 overflow-hidden">
      <div className="absolute top-10 left-10 w-72 h-72 bg-yellow-200 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-pink-200 rounded-full blur-3xl opacity-20"></div>

      <button
        onClick={() => navigate(-1)}
        className="mb-8 bg-white px-5 py-2 rounded-xl shadow-sm hover:shadow-md transition-all"
      >
        ← Kembali
      </button>

      <h1 className="text-5xl font-bold text-yellow-800 mb-3">
        {lesson.title}
      </h1>

      <p className="text-gray-600 italic mb-6">
        Catatan kecil Bahasa Jerman 🌻
      </p>

      {/* MEMO */}
      <div className="mb-8 bg-white/70 p-4 rounded-xl shadow">
        <h3 className="font-semibold mb-2">📝 Memo</h3>
        <ul className="list-disc pl-5 text-sm text-blue-700 space-y-1">
          {lesson.memo.map((m, i) => (
            <li key={i}>{m}</li>
          ))}
        </ul>
      </div>

      {/* MATERIAL */}
      <div className="space-y-4">
        {lesson.material.map((item, i) => (
          <div key={i} className="bg-white p-4 rounded-xl shadow">
            <p className="text-gray-400 text-sm">{item.id}</p>
            <p className="font-bold text-lg">{item.q}</p>
            {item.a && <p className="text-green-600 mt-1">{item.a}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
