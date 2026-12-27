const readline = require("readline");

function printZigZag(n) {
  const waves = 2;
  const cols = waves * (n - 1) * 2 + 1;

  for (let row = 1; row <= n; row++) {
    let line = "";
    for (let col = 1; col <= cols; col++) {
      const cycle = (n - 1) * 2;
      const pos = (col - 1) % cycle;

      const isUpSlope = pos < n - 1 && row === n - pos;
      const isDownSlope = pos >= n - 1 && row === pos - (n - 1) + 1;

      if (isUpSlope || isDownSlope) {
        line += "*";
      } else {
        line += " ";
      }
    }

    console.log(line.trimEnd());
  }
}

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Enter value of n: ", (input) => {
  const n = Number(input);
  if (n > 1) printZigZag(n);
  else console.log("Please enter a number greater than 1.");
  rl.close();
});