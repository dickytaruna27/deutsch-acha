export default function Card({ emoji, title, desc }) {
  return (
    <div className="bg-white/80 backdrop-blur-md border border-yellow-100 rounded-3xl shadow-md p-6 cursor-pointer transition hover:-translate-y-2 hover:shadow-xl">
      <div className="text-5xl mb-2">{emoji}</div>

      <h2 className="text-xl font-bold text-yellow-800">{title}</h2>

      <p className="text-gray-500 text-sm mt-2">{desc}</p>

      <div className="h-1 w-0 hover:w-full transition-all bg-yellow-300 mt-4 rounded-full"></div>
    </div>
  );
}
