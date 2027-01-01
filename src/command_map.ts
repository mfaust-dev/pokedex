import { State } from "./state.js";

export async function commandMap(state: State): Promise<void> {
    const locResponse = await state.pokeapi.fetchLocations(state.nextLocationsURL);
    state.nextLocationsURL = locResponse.next;
    state.prevLocationsURL = locResponse.previous;
    for (const location of locResponse.results) {
        console.log(location.name);
    }
}

export async function commandMapb(state: State): Promise<void> {
    if (!state.prevLocationsURL) {
        console.log("you're on the first page");
        return;
    }
    const locResponse = await state.pokeapi.fetchLocations(state.prevLocationsURL);
    state.nextLocationsURL = locResponse.next;
    state.prevLocationsURL = locResponse.previous;
    for (const location of locResponse.results) {
        console.log(location.name);
    }
}