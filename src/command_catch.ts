import { Pokemon } from "./pokeapi.js";
import { State } from "./state.js";

export async function commandCatch(state: State, name: string): Promise<void> {
    const pokemon = await state.pokeAPI.fetchPokemon(name) as Pokemon;
    const catchRate = pokemon.base_experience / 1000.0;
    const catchAttempt = Math.random();
    console.log(`Throwing a Pokeball at ${name}...`);
    if (catchAttempt >= catchRate) {
        console.log(`${name} was caught!`);
        state.pokedex[pokemon.name] = pokemon;
    } else {
        console.log(`${name} escaped!`);
    }
}