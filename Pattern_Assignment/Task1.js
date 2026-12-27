const readline = require("readline");

function printSquare(n) {
  for (let row = 1; row <= n; row++) {
    let line = "";
    for (let col = 1; col <= n; col++) {
      line += "* ";
    }
    console.log(line.trim());
  }
}

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Enter value of n: ", (input) => {
  const n = Number(input);
  if (n > 0) printSquare(n);
  else console.log("Please enter a positive number.");
  rl.close();
});