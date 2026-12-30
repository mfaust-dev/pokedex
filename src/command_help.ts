import { getCommands } from "./repl.js";

export function commandHelp(): void {
    console.log("Welcome to the Pokedex!");
    console.log("Usage:\n");
    for (const command of Object.values(getCommands())) {
        console.log(`${command.name}: ${command.description}`)
    }
}
