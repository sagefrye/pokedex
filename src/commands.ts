import { commandCatch } from './command_catch.js';
import { commandExit } from './command_exit.js';
import { commandExplore } from './command_explore.js';
import { commandHelp } from './command_help.js';
import { commandInspect } from './command_inspect.js';
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_mapb.js";
import { commandPokedex } from './command_pokedex.js';

import type { CLICommand } from './state.js';

export function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exits the pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        map: {
            name: "map",
            description: "Prints next 20 location areas",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Prints previous 20 location areas",
            callback: commandMapb,
        },
        explore: {
            name: "explore",
            description: "Prints pokemon encountered in area",
            callback: commandExplore,
        },
        catch: {
            name: "catch",
            description: "Attempt to catch, prints result",
            callback: commandCatch,
        },
        inspect: {
            name: "inspect",
            description: "Shows stats of a pokemon from the pokedex",
            callback: commandInspect,
        },
        pokedex: {
            name: "pokedex",
            description: "Shows the list of pokemon in the pokedex",
            callback: commandPokedex,
        },
    };
}