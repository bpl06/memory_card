import { use, useState } from "react";

export function Scoreboard() { //this may need to be lifted up
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  return (
    <div className="scoreboard">
      <span>Score {score}</span>
      <span>HighScore {highScore}</span>
    </div>
    
  )
}