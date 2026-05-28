import type { State } from './state.js';

export async function commandHelp(state: State) {
    console.log("Welcome to the Pokedex!");
    console.log("Usage:");
    console.log("");
    for (const command in state.commands) {
        console.log(`${state.commands[command].name}: ${state.commands[command].description}`)
    }
}