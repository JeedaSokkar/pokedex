import readline from "node:readline";
export function startREPL() {
const rl=readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "Pokedex > ",
});
rl.prompt();
rl.on("line", (input)=>{
const cleanInput=cleanInput(input);
if(cleanInput.length === 0){
rl.prompt();
return;
}
console.log(`Your command was: ${cleanInput[0]}`);

rl.prompt();
})

}
