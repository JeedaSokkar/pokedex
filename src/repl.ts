import { State } from "./state.js";
import readline from "node:readline";


export async function repl(
  state: State
): Promise<void> {


  while (true) {


    const input: string =
      await new Promise((resolve) => {

        state.rl.question(
          "Pokedex > ",
          resolve
        );

      });



    const cleanInput =
      input.trim();



    const words =
      cleanInput.split(" ");



    const commandName =
      words[0];



    const args =
      words.slice(1);



    const command =
      state.commands[commandName];



    if (!command) {

      console.log(
        "Unknown command"
      );

      continue;

    }



    try {


      await command.callback(
        state,
        ...args
      );


    } catch (error) {


      console.log(
        "Error:",
        error
      );


    }


  }

}
