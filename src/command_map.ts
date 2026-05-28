import type { State } from './state.js';

export async function commandMap(state: State) {
    const locations = await state.pokeAPI.fetchLocations(state.nextLocationsURL);
    locations.results.forEach(shallowLocation => {
        console.log(shallowLocation.name);
    })
    state.nextLocationsURL = locations.next;
    state.prevLocationsURL = locations.previous;
};