
async function getPokemonImage(){
    const pokemonImg = document.getElementById("pokemonImg");
    
    try{
        const pokemon = document.getElementById("pokemon").value;
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`);
        if(!response.ok){
            throw new Error("Could not fetch data");
        }
        const data = await response.json();
        let pokemonSprite = data.sprites.front_default;
        pokemonImg.src = pokemonSprite;
    }
    catch(error){
        console.error(error);
    }
}
const searchBtn = document.getElementById("searchBtn").addEventListener('click', getPokemonImage);