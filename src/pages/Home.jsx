import { useNavigate } from "react-router-dom";
import Card from "../components/Card";

const lessons = [
  { emoji: "📍", title: "Wo & Woher", desc: "Dimana & dari mana" },
  { emoji: "😊", title: "Wie", desc: "Bagaimana / Nama" },
  { emoji: "👤", title: "Wer", desc: "Siapa dia" },
  { emoji: "⏰", title: "Was & Wann", desc: "Apa & Kapan" },
  { emoji: "❓", title: "W-Fragen", desc: "Pertanyaan dasar" },
  { emoji: "📚", title: "Verben", desc: "Kata kerja tidak beraturan" },
  { emoji: "🔢", title: "Zahlen", desc: "Angka" },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-pink-100 via-pink-50 to-white p-10 overflow-hidden">
      <div className="absolute top-10 left-10 w-72 h-72 bg-yellow-200 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-pink-200 rounded-full blur-3xl opacity-20"></div>
      <h1 className="text-5xl font-bold text-center text-yellow-800 mb-3">
        Deutsch für Acha 🌻
      </h1>

      <p className="text-center text-gray-500 italic mb-10">
        Catatan kecil Bahasa Jerman 🌻
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {lessons.map((lesson) => (
          <div
            key={lesson.title}
            className="cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:scale-105"
            onClick={() =>
              navigate(`/lesson/${encodeURIComponent(lesson.title)}`)
            }
          >
            <Card {...lesson} />
          </div>
        ))}
      </div>
      <footer className="mt-20 text-center text-gray-400 text-sm">
        <p>Made with 💛 by dicky </p>

        <p className="mt-2 italic">Keep going, one word at a time🌻</p>
      </footer>
    </div>
  );
}
