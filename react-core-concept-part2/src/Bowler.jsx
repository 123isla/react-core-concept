import { useState } from "react";

export default function Bowler() {
  const [totalBall, setTotalBall] = useState(0);
  const [wideBall, setWideBall] = useState(0);
  const [noBall, setNoBall] = useState(0);

  // একটি বৈধ বল
  const handleBall = () => {
    setTotalBall(totalBall + 1);
  };

  // Wide Ball
  const handleWide = () => {
    setWideBall(wideBall + 1);
  };

  // No Ball
  const handleNoBall = () => {
    setNoBall(noBall + 1);
  };

  // Over হিসাব
  const over = Math.floor(totalBall / 6);
  const ball = totalBall % 6;

  return (
    <div style={{ border: "2px solid blue", padding: "20px" }}>
      <h2>Bowler</h2>

      <h3>Overs: {over}.{ball}</h3>
      <h3>Total Balls: {totalBall}</h3>
      <h3>Wide Balls: {wideBall}</h3>
      <h3>No Balls: {noBall}</h3>

      <button onClick={handleBall}>Legal Ball</button>
      <button onClick={handleWide}>Wide</button>
      <button onClick={handleNoBall}>No Ball</button>
    </div>
  );
}