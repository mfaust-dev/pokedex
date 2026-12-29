export function cleanInput(input: string): string[] {
    const splitWords = input.trim().split(" ")
    const result: string[] = [];
    for (const word of splitWords) {
        const trimmedWord = word.trim();
        if (trimmedWord) {
            result.push(trimmedWord)
        }
    }
    return result;
}
