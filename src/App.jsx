import './App.css'
import { useState } from 'react'
import { Card } from './components/Card'
import { Scoreboard } from './components/Scoreboard'
//POKE API SPRITES FOR IMAGES https://pokeapi.co/docs/v2#pokemon-section

function App() {
  return (
    <>
    <h1>REMEMBER THEM ALL</h1>
    <Scoreboard/>
    <Card/>
    </>
  )
}

export default App
