const readline = require("readline");

function printPyramid(n) {
  for (let row = 1; row <= n; row++) {
    let line = "";
    for (let s = 1; s <= n - row; s++) line += " ";
    for (let star = 1; star <= row; star++) line += "* ";
    console.log(line.trimEnd());
  }
}

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Enter value of n: ", (input) => {
  const n = Number(input);
  if (n > 0) printPyramid(n);
  else console.log("Please enter a positive number.");
  rl.close();
});