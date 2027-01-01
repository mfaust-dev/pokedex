export class PokeAPI {
    private static readonly baseURL = "https://pokeapi.co/api/v2";

    constructor() {}

    async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
        const url = pageURL ?? PokeAPI.baseURL + "/location-area/";
        const response = await fetch(url, {method: "GET"});
        return response.json();
    }

    async fetchLocation(locationName: string): Promise<Location> {
        const url = PokeAPI.baseURL + `/${locationName}`;
        const response = await fetch(url, {method: "GET"});
        return response.json();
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