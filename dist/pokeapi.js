import { Cache } from "./pokecache.js";
export class PokeAPI {
    static baseURL = "https://pokeapi.co/api/v2";
    #pokeCache = new Cache(10000);
    constructor() { }
    async fetchLocations(pageURL) {
        const url = pageURL ?? `${PokeAPI.baseURL}/location-area/`;
        const cached = this.#pokeCache.get(url);
        if (cached) {
            return cached;
        }
        else {
            const response = await fetch(url);
            const result = await response.json();
            this.#pokeCache.add(url, result);
            return result;
        }
    }
    async fetchLocation(locationName) {
        const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
        const cached = this.#pokeCache.get(url);
        if (cached) {
            return cached;
        }
        else {
            const response = await fetch(url);
            const result = await response.json();
            this.#pokeCache.add(url, result);
            return result;
        }
    }
    async fetchPokemon(pokemonName) {
        const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
        const cached = this.#pokeCache.get(url);
        if (cached) {
            return cached;
        }
        else {
            const response = await fetch(url);
            const result = await response.json();
            this.#pokeCache.add(url, result);
            return result;
        }
    }
}
