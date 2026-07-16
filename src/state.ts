import { Interface } from "node:readline";
import { CLICommand } from "./commands.js";
import { PokeAPI, Pokemon } from "./pokeapi.js";


export type State = {

  rl: Interface;


  commands: Record<string, CLICommand>;


  pokeAPI: PokeAPI;


  nextLocationsURL?: string;


  prevLocationsURL?: string;


  pokedex: Record<string, Pokemon>;

};
