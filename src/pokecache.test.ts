import { Location } from "./pokeapi.js";
import { Cache } from "./pokecache.js";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";

describe("Cache", () => {
    let cache: Cache;

    beforeEach(() => {
        vi.useFakeTimers();
        cache = new Cache(1000);
    });

    afterEach(() => {
       cache.stopReapLoop();
       vi.useRealTimers();
    });

    test("retrieves a previously added value", () => {
        cache.add<number>("test", 42);
        const actual = cache.get<number>("test");
        expect(actual).toBe(42);
    });

    test("returns undefined for a missing key", () => {
       const actual = cache.get<number>("DNE");
       expect(actual).toBeUndefined();
    });

    test("overwrite an existing key", () => {
       cache.add<number>("test", 42);
       cache.add<number>("test", 82);
       const actual = cache.get<number>("test");
       expect(actual).toBe(82);
    });

    test("store and retrieve an object", () => {
        const loc: Location = {
            name: "test",
            url: "https://www.test.com"
        };
       cache.add<Location>("testObj", loc);
       const actual = cache.get<Location>("testObj");
       expect(actual).toEqual(loc);
    });

    test("store multiple keys", () => {
        const loc: Location = {
            name: "test",
            url: "https://www.test.com"
        };
       cache.add<number>("test1", 10);
       cache.add<number>("test2", 20);
       cache.add<Location>("test3", loc);
       expect(cache.get<number>("test1")).toBe(10);
       expect(cache.get<number>("test2")).toBe(20);
       expect(cache.get<Location>("test3")).toEqual(loc);
    });

    test("fresh entries stay in the cache", () => {
       cache.add<number>("test1", 10);
       vi.advanceTimersByTime(500);
       const actual = cache.get<number>("test1");
       expect(actual).toBe(10);
    });

    test("old entries are removed from the cache", () => {
       cache.add<number>("test1", 10);
       vi.advanceTimersByTime(2000);
       const actual = cache.get<number>("test1");
       expect(actual).toBeUndefined();
    });
});
