import type { State } from './state.js';

export async function commandMapb(state: State) {
    if (state.prevLocationsURL != null) {
        const locations = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
        locations.results.forEach(shallowLocation => {
            console.log(shallowLocation.name);  
        });
        state.nextLocationsURL = locations.next;
        state.prevLocationsURL = locations.previous;
    } else {
        console.log("you're on the first page");
    }
};