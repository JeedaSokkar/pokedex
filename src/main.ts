import readline from "node:readline";
import { PokeAPI } from "./pokeapi.js";
import { State } from "./state.js";
import { repl } from "./repl.js";
import { commands } from "./command_registry.js";


const rl =
  readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });



const state: State = {

  rl,

  commands,


  pokeAPI: new PokeAPI(),


  nextLocationsURL: undefined,


  prevLocationsURL: undefined,


  pokedex: {},

};



repl(state);
