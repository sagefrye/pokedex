import { State } from "./state.js";

export async function commandExplore(state: State, name: string): Promise<void> {
    const location = await state.pokeAPI.fetchLocation(name);
    console.log(`Exploring ${name}...`);
    console.log('Found Pokemon:')
    location.pokemon_encounters.forEach(pokemonEncounter => {
        console.log(` - ${pokemonEncounter.pokemon.name}`)
    })
}