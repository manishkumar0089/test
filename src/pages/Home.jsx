import { useEffect, useState } from "react";

export default function Home() {
  const [memes, setMemes] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://api.imgflip.com/get_memes")
      .then((res) => res.json())
      .then((data) => setMemes(data.data.memes));
  }, []);

  const filtered = memes.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-blue-100 to-purple-200 pt-28 pb-16">

      {/* Title */}
      <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">
        Meme Search
      </h1>

      {/* Search Bar (centered, exam-width) */}
      <div className="flex justify-center mb-12 px-4">
        <div className="flex w-[700px] max-w-[95%] bg-white rounded-xl shadow border">
          <input
            type="text"
            placeholder="Search memes..."
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 p-4 rounded-l-xl focus:outline-none text-lg"
          />
          <button className="bg-black text-white px-6 rounded-r-xl text-xl flex items-center justify-center">
            🔍
          </button>
        </div>
      </div>

      {/* Card Grid – centered like exam */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-10">
          {filtered.map((m) => (
            <div
              key={m.id}
              className="bg-white p-5 rounded-xl shadow hover:shadow-xl transition"
            >
              <img
                src={m.url}
                alt={m.name}
                className="h-40 w-full object-cover rounded-lg"
              />

              <h2 className="font-semibold mt-3 text-center text-gray-800">
                {m.name}
              </h2>

              <p className="text-xs text-gray-500 mt-1 text-center">
                {m.width} × {m.height} px
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
