  const numbers = new Set(); //Used set to avoid duplicates

  while (numbers.size < 12) {
    const num = Math.floor(Math.random() * 1028 + 1);
    numbers.add(num); 
  }
  
  export const pokedex = [...numbers];

  
  export const shuffleArray = (arr) => {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled
  }

 
