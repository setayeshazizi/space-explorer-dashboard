import Navbar from "./components/Navbar";
import AstronautCard from "./components/AstronautCard";
import { astronauts } from "./data/astronauts";
import "./index.css";

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0f111a]">
      <Navbar />

      <main className="p-8 flex flex-wrap gap-6 justify-center">
        {astronauts.map((astronaut, idx) => (
          <AstronautCard key={idx} astronaut={astronaut} />
        ))}
      </main>
    </div>
  );
}

export default App;
