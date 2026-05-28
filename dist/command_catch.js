export async function commandCatch(state, name) {
    const pokemon = await state.pokeAPI.fetchPokemon(name);
    const catchRate = pokemon.base_experience / 1000.0;
    const catchAttempt = Math.random();
    console.log(`Throwing a Pokeball at ${name}...`);
    if (catchAttempt >= catchRate) {
        console.log(`${name} was caught!`);
        state.pokedex[pokemon.name] = pokemon;
    }
    else {
        console.log(`${name} escaped!`);
    }
}
