import { State } from "./state.js";


export async function commandExit(
  state: State
): Promise<void> {

  state.rl.close();

}
