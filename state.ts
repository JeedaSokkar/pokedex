import { type Interface , type Interface } from "readline";
import { getCommands } from "./commands.js";
import { Pokemon } from "./pokeapi.js";
export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State) => void;
};
export type State = {

  rl: Interface;

  commands: Record<string, CLICommand>;

  pokeAPI: PokeAPI;

  nextLocationsURL?: string;

  prevLocationsURL?: string;


  pokedex: Record<string, Pokemon>;

};
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  const commands = getCommands();

  return {
    rl,
    commands,
  };
