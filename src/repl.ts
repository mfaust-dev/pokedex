import { initState } from "./state.js";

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
    const state = initState();
    state.rl.prompt();
    state.rl.on("line", (input: string) => {
        const tokens = cleanInput(input);
        if (tokens.length > 0) {
            const commandName = tokens[0];
            const command = state.commands[commandName];
            if (command) {
                command.callback(state);
            } else {
                console.log("Unknown command");
            }
        }
        state.rl.prompt();
    });
}
