import { Cache } from "./pokecache.js";

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";

    #pokeCache = new Cache(10000);

    constructor() {}

    async fetchLocations(pageURL?: string | null): Promise<ShallowLocations> {
        const url = pageURL ?? `${PokeAPI.baseURL}/location-area/`;
        const cached = this.#pokeCache.get(url)
        if (cached) {
          return cached as ShallowLocations;
        } else {
          const response = await fetch(url);
          const result = await response.json() as ShallowLocations;
          this.#pokeCache.add(url, result);
          return result;
        }
    }

    async fetchLocation(locationName: string): Promise<LocationArea> {
        const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
        const cached = this.#pokeCache.get(url)
        if (cached) {
          return cached as LocationArea;
        } else {
          const response = await fetch(url);
          const result = await response.json() as LocationArea;
          this.#pokeCache.add(url, result);
          return result;
        }
    }

    async fetchPokemon(pokemonName: string): Promise<Pokemon> {
        const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
        const cached = this.#pokeCache.get(url)
        if (cached) {
          return cached as Pokemon;
        } else {
          const response = await fetch(url);
          const result = await response.json() as Pokemon;
          this.#pokeCache.add(url, result);
          return result;
        }
    }
}

export type GenericApiResponse = {
  name: string
  url: string
}

export type ShallowLocations = {
    count: number
    next: string | null
    previous: string | null
    results: GenericApiResponse[]
}

export type LocationArea = {
  encounter_method_rates: EncounterMethodRate[]
  game_index: number
  id: number
  location: GenericApiResponse
  name: string
  names: Name[]
  pokemon_encounters: PokemonEncounter[]
}

export type EncounterMethodRate = {
  encounter_method: GenericApiResponse
  version_details: VersionDetail[]
}

export type VersionDetail = {
  rate: number
  version: GenericApiResponse
}

export type Name = {
  language: GenericApiResponse
  name: string
}

export type PokemonEncounter = {
  pokemon: GenericApiResponse
  version_details: VersionDetail2[]
}

export type VersionDetail2 = {
  encounter_details: EncounterDetail[]
  max_chance: number
  version: GenericApiResponse
}

export type EncounterDetail = {
  chance: number
  condition_values: any[]
  max_level: number
  method: GenericApiResponse
  min_level: number
}

export type Pokemon = {
  id: number
  name: string
  base_experience: number
  height: number
  is_default: boolean
  order: number
  weight: number
  abilities: Ability[]
  forms: GenericApiResponse[]
  game_indices: Index[]
  held_items: HeldItem[]
  location_area_encounters: string
  moves: Mfe[]
  species: GenericApiResponse
  sprites: Sprites
  cries: Cries
  stats: Stat[]
  types: Type[]
  past_types: PastType[]
  past_abilities: PastAbility[]
}

export type Ability = {
  is_hidden: boolean
  slot: number
  ability: GenericApiResponse
}

export type Index = {
  game_index: number
  version: GenericApiResponse
}

export type HeldItem = {
  item: GenericApiResponse
  version_details: RarityVersionDetail[]
}

export type RarityVersionDetail = {
  rarity: number
  version: GenericApiResponse
}

export type Mfe = {
  move: GenericApiResponse
  version_group_details: VersionGroupDetail[]
}

export type VersionGroupDetail = {
  level_learned_at: number
  version_group: GenericApiResponse
  move_learn_method: GenericApiResponse
  order: number
}

export type Sprites = {
  back_default: string
  back_female: any
  back_shiny: string
  back_shiny_female: any
  front_default: string
  front_female: any
  front_shiny: string
  front_shiny_female: any
  other: Other
  versions: Versions
}

export type Other = {
  dream_world: DreamWorld
  home: Home
  "official-artwork": OfficialArtwork
  showdown: Showdown
}

export type DreamWorld = {
  front_default: string
  front_female: any
}

export type Home = {
  front_default: string
  front_female: any
  front_shiny: string
  front_shiny_female: any
}

export type OfficialArtwork = {
  front_default: string
  front_shiny: string
}

export type Showdown = {
  back_default: string
  back_female: any
  back_shiny: string
  back_shiny_female: any
  front_default: string
  front_female: any
  front_shiny: string
  front_shiny_female: any
}

export type Versions = {
  "generation-i": GenerationI
  "generation-ii": GenerationIi
  "generation-iii": GenerationIii
  "generation-iv": GenerationIv
  "generation-v": GenerationV
  "generation-vi": GenerationVi
  "generation-vii": GenerationVii
  "generation-viii": GenerationViii
}

export type GenerationI = {
  "red-blue": RedBlue
  yellow: Yellow
}

export type RedBlue = {
  back_default: string
  back_gray: string
  front_default: string
  front_gray: string
}

export type Yellow = {
  back_default: string
  back_gray: string
  front_default: string
  front_gray: string
}

export type GenerationIi = {
  crystal: Crystal
  gold: Gold
  silver: Silver
}

export type Crystal = {
  back_default: string
  back_shiny: string
  front_default: string
  front_shiny: string
}

export type Gold = {
  back_default: string
  back_shiny: string
  front_default: string
  front_shiny: string
}

export type Silver = {
  back_default: string
  back_shiny: string
  front_default: string
  front_shiny: string
}

export type GenerationIii = {
  emerald: Emerald
  "firered-leafgreen": FireredLeafgreen
  "ruby-sapphire": RubySapphire
}

export type Emerald = {
  front_default: string
  front_shiny: string
}

export type FireredLeafgreen = {
  back_default: string
  back_shiny: string
  front_default: string
  front_shiny: string
}

export type RubySapphire = {
  back_default: string
  back_shiny: string
  front_default: string
  front_shiny: string
}

export type GenerationIv = {
  "diamond-pearl": DiamondPearl
  "heartgold-soulsilver": HeartgoldSoulsilver
  platinum: Platinum
}

export type DiamondPearl = {
  back_default: string
  back_female: any
  back_shiny: string
  back_shiny_female: any
  front_default: string
  front_female: any
  front_shiny: string
  front_shiny_female: any
}

export type HeartgoldSoulsilver = {
  back_default: string
  back_female: any
  back_shiny: string
  back_shiny_female: any
  front_default: string
  front_female: any
  front_shiny: string
  front_shiny_female: any
}

export type Platinum = {
  back_default: string
  back_female: any
  back_shiny: string
  back_shiny_female: any
  front_default: string
  front_female: any
  front_shiny: string
  front_shiny_female: any
}

export type GenerationV = {
  "black-white": BlackWhite
}

export type BlackWhite = {
  animated: Animated
  back_default: string
  back_female: any
  back_shiny: string
  back_shiny_female: any
  front_default: string
  front_female: any
  front_shiny: string
  front_shiny_female: any
}

export type Animated = {
  back_default: string
  back_female: any
  back_shiny: string
  back_shiny_female: any
  front_default: string
  front_female: any
  front_shiny: string
  front_shiny_female: any
}

export type GenerationVi = {
  "omegaruby-alphasapphire": OmegarubyAlphasapphire
  "x-y": XY
}

export type OmegarubyAlphasapphire = {
  front_default: string
  front_female: any
  front_shiny: string
  front_shiny_female: any
}

export type XY = {
  front_default: string
  front_female: any
  front_shiny: string
  front_shiny_female: any
}

export type GenerationVii = {
  icons: Icons
  "ultra-sun-ultra-moon": UltraSunUltraMoon
}

export type Icons = {
  front_default: string
  front_female: any
}

export type UltraSunUltraMoon = {
  front_default: string
  front_female: any
  front_shiny: string
  front_shiny_female: any
}

export type GenerationViii = {
  icons: Icons2
}

export type Icons2 = {
  front_default: string
  front_female: any
}

export type Cries = {
  latest: string
  legacy: string
}

export type Stat = {
  base_stat: number
  effort: number
  stat: GenericApiResponse
}

export type Type = {
  slot: number
  type: GenericApiResponse
}

export type PastType = {
  generation: GenericApiResponse
  types: Type3[]
}

export type Type3 = {
  slot: number
  type: GenericApiResponse
}

export type PastAbility = {
  generation: GenericApiResponse
  abilities: Ability3[]
}

export type Ability3 = {
  ability: any
  is_hidden: boolean
  slot: number
}