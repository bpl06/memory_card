import { useEffect, useState } from "react"

export function Card() {
  const [pokemon, setPokemon] = useState([]);

  //ID MAY BE A WAY TO RANDOMIZE POKEMON RECIEVED FROM API

  useEffect(() => {
    const fetchPoke = async () => {
      for (let i = 0; i < 11; i++) {
        try {
          const num = Math.floor(Math.random() * 1028 + 1) //This can lead to duplicate numbers
          const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${num}`)
          const data = await response.json();
          const pokemonData = {
            id: data.id,
            name: data.name.charAt(0).toUpperCase() + data.name.slice(1),
            image: data.sprites.other["official-artwork"].front_default,
            clicked: false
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
    }
    fetchPoke();
    
  }, [])

  const handleClick = (id) => {
    const pokeId = Number(id)
    const temp = [...pokemon];
    const shuffledArray = temp.map(x => x.id === pokeId ? {...x, clicked: true} : x)
    for (let i = shuffledArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]]
    }
    setPokemon(shuffledArray);
    console.log(pokemon)
  }

  return (
    <div className="card-grid">
    {pokemon && pokemon.map((item) => (
      <div key={item.id} id={item.id} className="poke-card"
        onClick={(event) => (handleClick(event.target.parentNode.id))} >
        <img 
        src={item.image} 
        alt="" 
        width={240}
        height={300}
        loading="lazy"
        />

          <span className="card-title">{item.name}</span>

      </div>

    ))}
  
    </div>

  )
}