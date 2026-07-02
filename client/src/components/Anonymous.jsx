import { useEffect, useState } from "react";
import API from "../API/API.mjs";
import { PhaseThree } from "./PhaseThree";

export const AnonymousPage = () => {
  const [phase, setPhase] = useState(null);
  useEffect(() => {
    API.currentPhase().then((phase) => {
      setPhase(phase.phase_number);
    });
  }, []);
  return (
    <div>
      <h1>AnonymousPage</h1>
      {(phase === 0 || phase === 1 || phase === 2) && (
        <div>
          <h2>Phase {phase}</h2>
          <p>Phase {phase} is currently active.</p>
        </div>
      )}
      {phase === 3 && <PhaseThree />}
    </div>
  );
};
