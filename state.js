import { getCommands } from "./commands.js";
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
