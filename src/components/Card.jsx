import { useEffect, useState } from "react"

export function Card() {
  const [pokemon, setPokemon] = useState([]);

  //ID MAY BE A WAY TO RANDOMIZE POKEMON RECIEVED FROM API

  useEffect(() => {
    const fetchPoke = async () => {
      try {
        const num = Math.floor(Math.random() * 1028 + 1)
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${num}`)
        const data = await response.json();
        const pokemonData = {
          id: data.id,
          name: data.name,
          image: data.sprites.other["official-artwork"].front_default
        }
        setPokemon((prev) => ([
          ...prev, 
          pokemonData
        ]))
      }   
      catch {
        console.log('Unable to fetch pokemon :(')
      }
    }
    fetchPoke();
  }, [])



  return (
    <>
    {pokemon && pokemon.map((item) => (
      <div key={item.id} className="poke-card">
        <img src={item.image} alt="" />
        <h3>{item.name}</h3>
      </div>

    ))}
  
    </>

  )
}