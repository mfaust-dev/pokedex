import { createInterface, type Interface } from "readline";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap, commandMapb } from "./command_map.js";
import { PokeAPI } from "./pokeapi.js";

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  pokeapi: PokeAPI;
  nextLocationsURL?: string;
  prevLocationsURL?: string;
};

type CLICommand = {
    name: string;
    description: string;
    callback: (state: State) => Promise<void>;
};

function getCommands(): Record<string, CLICommand> {
    return {
        exit: {
            name: "exit",
            description: "Exit the Pokedex",
            callback: commandExit
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp
        },
        map: {
            name: "map",
            description: "Displays the names of the next 20 location areas",
            callback: commandMap
        },
        mapb: {
            name: "mapb",
            description: "Displays the names of the previous 20 location areas",
            callback: commandMapb
        }
    };
}

export function initState(): State {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > "
    });
    const commands = getCommands();
    const pokeapi = new PokeAPI(300_000);

    return {
        rl: rl,
        commands: commands,
        pokeapi: pokeapi
    };
}
