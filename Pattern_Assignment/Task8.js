const readline = require("readline");

function printHollowSquare(n) {
  for (let row = 1; row <= n; row++) {
    let line = "";
    for (let col = 1; col <= n; col++) {
      if (row === 1 || row === n || col === 1 || col === n) {
        line += "* ";
      } else {
        line += "  ";
      }
    }
    console.log(line.trimEnd());
  }
}

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Enter value of n: ", (input) => {
  const n = Number(input);
  if (n > 0) printHollowSquare(n);
  else console.log("Please enter a positive number.");
  rl.close();
});