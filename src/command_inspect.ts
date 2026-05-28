import { Pokemon } from "./pokeapi.js";
import { State } from "./state.js";

export async function commandInspect(state: State, name: string): Promise<void> {
    const pokemon = state.pokedex[name] as Pokemon;
    if (pokemon) {
        console.log(`Name: ${pokemon.name}`);
        console.log(`Height: ${pokemon.height}`);
        console.log(`Weight: ${pokemon.weight}`);
        console.log('Stats:');
        pokemon.stats.forEach(stat => console.log(` -${stat.stat.name}: ${stat.base_stat}`));
        console.log('Types:');
        pokemon.types.forEach(type => console.log(` -${type.type.name}`));
    } else {
        console.log('you have not caught that pokemon');
    }
}