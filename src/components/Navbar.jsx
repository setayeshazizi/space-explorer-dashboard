export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-[#0a0c1a] to-[#1b1e35] p-4 flex justify-between items-center shadow-lg">
      <h1 className="text-2xl font-bold text-cyan-400 neon-text">
        🌌 Space Explorer Dashboard
      </h1>
      <ul className="flex gap-4 text-gray-300">
        <li className="hover:text-cyan-300 transition">Home</li>
        <li className="hover:text-cyan-300 transition">Crew</li>
        <li className="hover:text-cyan-300 transition">Missions</li>
      </ul>
    </nav>
  );
}
