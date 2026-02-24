export default function MissionTag({ mission }) {
  return (
    <span className="MissionTag bg-gradient-to-r from-pink-500 to-yellow-400 text-black px-2 py-1 rounded-full text-sm font-bold m-1 transition-transform hover:scale-110">
      {mission.name} ({mission.year})
    </span>
  );
}
