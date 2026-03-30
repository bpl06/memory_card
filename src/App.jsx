import './App.css'
import { useState } from 'react'
import { Card } from './components/Card'
import { Scoreboard } from './components/Scoreboard'

function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  return (
    <>
    <div className='header-container'>
      <h1 className='game-title'>REMEMBER THEM ALL</h1>
      <p className='game-description'>Get points by clicking on an image but don't click on any more than once!</p>
      <Scoreboard
        score={score}
        highScore={highScore}
      />
    </div>
    <Card
      score={score}
      setScore={setScore}
      highScore={highScore}
      setHighScore={setHighScore}
    />
    </>
  )
}

export default App
