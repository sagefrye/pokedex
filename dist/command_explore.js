export async function commandExplore(state, name) {
    const location = await state.pokeAPI.fetchLocation(name);
    console.log(`Exploring ${name}...`);
    console.log('Found Pokemon:');
    location.pokemon_encounters.forEach(pokemonEncounter => {
        console.log(` - ${pokemonEncounter.pokemon.name}`);
    });
}
