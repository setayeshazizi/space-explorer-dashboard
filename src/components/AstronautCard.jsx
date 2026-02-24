import MissionTag from "./MissionTag";

export default function AstronautCard({ astronaut }) {
  const {
    name,
    country,
    rank,
    missions,
    stats: { flights, hoursInSpace, awards },
  } = astronaut;

  return (
    <div className="AstronautCard bg-gradient-to-br from-[#1b1e35] to-[#0f111a] border border-cyan-400 rounded-xl p-6 shadow-lg hover:scale-105 hover:shadow-2xl transition-transform flex flex-col gap-2 w-72">
      <h2 className="text-cyan-400 text-xl font-bold neon-text">{name}</h2>
      <p className="text-gray-300">
        {rank} – {country}
      </p>

      <div className="flex flex-wrap mt-2">
        {missions.map((mission, idx) => (
          <MissionTag key={idx} mission={mission} />
        ))}
      </div>

      <div className="text-gray-300 mt-2 text-sm">
        <p>Flights: {flights}</p>
        <p>Hours in Space: {hoursInSpace}</p>
        <p>Awards:</p>
        <ul className="list-disc list-inside">
          {awards.map((award, idx) => (
            <li key={idx}>{award}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
