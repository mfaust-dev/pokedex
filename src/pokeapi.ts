import { Cache } from "./pokecache.js";

export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";
    private cache: Cache;

    constructor(cacheInterval: number) {
        this.cache = new Cache(cacheInterval);
    }

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const url = pageURL ?? PokeAPI.baseURL + "/location-area/";
        const cacheEntry = this.cache.get<ShallowLocations>(url);
        if (cacheEntry) {
            return cacheEntry;
        }
        const response = await fetch(url, {method: "GET"});
        const parsed = await response.json();
        this.cache.add<ShallowLocations>(url, parsed);
        return parsed;
    }

    async fetchLocation(locationName: string): Promise<Location> {
        const url = PokeAPI.baseURL + `/${locationName}`;
        const response = await fetch(url, {method: "GET"});
        return response.json();
    }

    closeCache(): void {
        this.cache.stopReapLoop();
    }
}

export type ShallowLocations = {
    count: number;
    next: string;
    previous: string;
    results: Location[];
};

export type Location = {
    name: string;
    url: string;
};