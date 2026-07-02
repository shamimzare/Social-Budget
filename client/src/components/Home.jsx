import { useEffect, useState } from "react";
import API from "../API/API.mjs";
import { PhaseZero } from "./PhaseZero";
import { PhaseOne } from "./PhaseOne";
import { PhaseTwo } from "./phaseTwo";
import { PhaseThree } from "./PhaseThree";
import PropTypes from "prop-types";
export const Home = (props) => {
  const [phase, setPhase] = useState(null);
  useEffect(() => {
    API.currentPhase().then((phase) => {
      setPhase(phase.phase_number);
    });
  }, []);
  const phaseCheck = () => {
    API.currentPhase().then((phase) => {
      setPhase(phase.phase_number);
    });
  };
  const changePhase = () => {
    API.changePhase().then((phase) => {
      setPhase(phase.phase_number);
    });
  };
  return (
    <div>
      <h1>Home</h1>
      {phase === 0 && <PhaseZero user={props.user} phaseCheck={phaseCheck} />}
      {phase === 1 && <PhaseOne user={props.user} changePhase={changePhase} />}
      {phase === 2 && <PhaseTwo user={props.user} changePhase={changePhase} />}
      {phase === 3 && <PhaseThree user={props.user} phaseCheck={phaseCheck} />}
    </div>
  );
};

Home.propTypes = {
  user: PropTypes.oneOfType([PropTypes.object, PropTypes.oneOf([null])]),
};
