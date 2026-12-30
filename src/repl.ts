import { createInterface } from "node:readline";
import { CLICommand } from "./command.js";
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";

export function getCommands(): Record<string, CLICommand> {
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
        }
    };
}

export function cleanInput(input: string): string[] {
    const splitWords = input.trim().split(" ")
    const result: string[] = [];
    for (const word of splitWords) {
        const trimmedWord = word.trim();
        if (trimmedWord) {
            result.push(trimmedWord.toLowerCase())
        }
    }
    return result;
}

export function startREPL() {
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > "
    });
    rl.prompt();
    rl.on("line", (input: string) => {
        const tokens = cleanInput(input);
        if (tokens.length > 0) {
            const commandName = tokens[0];
            const command = getCommands()[commandName];
            if (command) {
                command.callback(getCommands());
            } else {
                console.log("Unknown command");
            }
        }
        rl.prompt();
    });
}
