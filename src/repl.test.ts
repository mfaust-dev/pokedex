import { cleanInput } from "./repl.js";
import { describe, expect, test } from "vitest";

describe.each([
    {
        input: "  hello, world  ",
        expected: ["hello,", "world"]
    },
    {
        input: "testing  testing ",
        expected: ["testing", "testing"]
    },
    {
        input: " first space",
        expected: ["first", "space"]
    },
    {
        input: " ",
        expected: []
    }
])("cleanInput($input)", ({ input, expected }) => {
    test(`Expected: ${expected}`, () => {
        const actual = cleanInput(input);
        expect(actual).toEqual(expected);
    });
});
