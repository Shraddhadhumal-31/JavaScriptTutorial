const readline = require("readline");

function printInvertedTriangle(n) {
  for (let row = n; row >= 1; row--) {
    let line = "";
    for (let col = 1; col <= row; col++) {
      line += "* ";
    }
    console.log(line.trim());
  }
}

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Enter value of n: ", (input) => {
  const n = Number(input);
  if (n > 0) printInvertedTriangle(n);
  else console.log("Please enter a positive number.");
  rl.close();
});