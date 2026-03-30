import { useEffect, useState } from "react"
import { pokedex, shuffleArray } from "../shuffle";
export function Card({ score, setScore, highScore, setHighScore }) {
  const [pokemon, setPokemon] = useState([]);

  useEffect(() => {
   const fetchPoke = async () => {
      for (let i = 0; i < 12; i++) {
        try {
          const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokedex[i]}`)
          const data = await response.json();
          console.log(data)
          const pokemonData = {
            id: data.id,
            name: data.name.charAt(0).toUpperCase() + data.name.slice(1),
            image: data.sprites.other["official-artwork"].front_default,
            type: data.types[0].type.name.charAt(0).toUpperCase() + data.types[0].type.name.slice(1),
            height: data.height / 10, //converting decimeters to meters
            weight: data.weight / 10, //converting hectograms to kilograms
            clicked: false
          }
          setPokemon((prev) => ([
            ...prev, 
            pokemonData
          ]))
        }   
        catch (error) {
          console.log(`An error occurred: ${error}`)
        }
      }
    }
    fetchPoke();
  }, [])

  const handleClick = (id) => { 
    const selected = pokemon.find(x => x.id === Number(id));

    setPokemon(prev =>
      shuffleArray(prev.map(x => x.id === Number(id) ? {...x, clicked: true} : x)));
    
    if (!selected.clicked) {
      const newScore = score + 1;
      setScore(newScore)
      if (newScore > highScore) setHighScore(newScore);
      if (highScore === 11) {
        alert(`HOLY SHIT YOU'RE SO FUCKING AWESOME!!!`)
        setScore(0);
        setPokemon(prev => prev.map(x => ({...x, clicked: false})));
      }
    }
    else {
      alert('YOU FUCKING SUCK');
      setScore(0);
      setPokemon(prev => prev.map(x => ({...x, clicked: false})));
    }
  }

  return (
    <div className="card-grid">
    {pokemon && pokemon.map((item) => (
      <div key={item.id} id={item.id} className="poke-card"
        onClick={(event) => (handleClick(event.target.parentNode.id))} >
        <img 
        src={item.image} 
        alt="" 
        width={220}
        height={260}
        loading="lazy"
        />
        <div className="card-div">
          <span className="card-title">{item.name}</span>
          <span className="card-data">Type: {item.type}</span>
          <span className="card-data">Height: {item.height} m</span>
          <span className="card-data">Weight: {item.weight} kg</span>
        </div>
      </div>

    ))}
  
    </div>

  )
}