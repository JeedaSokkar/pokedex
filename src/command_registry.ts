import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_mapb.js";
import { commandExplore } from "./command_explore.js";
import { commandExit } from "./command_exit.js";
import { commandCatch } from "./command_catch.js";

import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";
export const commands = {

pokedex: {

  name: "pokedex",

  description: "show caught pokemon",

  callback: commandPokedex

},
inspect: {

  name: "inspect",

  description: "inspect a caught pokemon",

  callback: commandInspect

},
catch:{
  name:"catch",
  description:"catch a pokemon",
  callback:commandCatch
},
  exit: {
    name: "exit",
    description: "Exit the Pokedex",
    callback: commandExit
  },


  map: {
    name: "map",
    description: "Show next locations",
    callback: commandMap
  },


  mapb: {
    name: "mapb",
    description: "Show previous locations",
    callback: commandMapb
  },


  explore: {
    name: "explore",
    description: "Explore a location area",
    callback: commandExplore
  }

};
