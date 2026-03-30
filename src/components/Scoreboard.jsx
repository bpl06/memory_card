

export function Scoreboard({ score, highScore }) { //this may need to be lifted up

  return (
    <div className="scoreboard">
      <span className="scores">Score: {score}</span>
      <span className="scores">High Score: {highScore}</span>
    </div>
    
  )
}