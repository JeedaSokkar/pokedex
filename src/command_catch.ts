import { State } from "./state.js";


export async function commandCatch(
  state: State,
  ...args:string[]
):Promise<void>{


  if(args.length === 0){

    console.log(
      "Please provide a pokemon name"
    );

    return;

  }



  const pokemonName =
    args[0];



  console.log(
    `Throwing a Pokeball at ${pokemonName}...`
  );



  const pokemon =
    await state.pokeAPI.fetchPokemon(
      pokemonName
    );



  const chance =
  Math.max(
    10,
    100 - pokemon.base_experience / 3
  );


const roll =
  Math.random() * 100;



  if(roll < chance){


    console.log(
      `${pokemonName} was caught!`
    );


    state.pokedex[pokemonName] =
      pokemon;


  }
  else{


    console.log(
      `${pokemonName} escaped!`
    );


  }


}
