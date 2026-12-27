const readline = require("readline");

function printPascalsTriangle(n) {
  let prevRow = [];

  for (let row = 0; row < n; row++) {
    let currentRow = [];
    for (let col = 0; col <= row; col++) {
      if (col === 0 || col === row) {
        currentRow.push(1);
      } else {
        currentRow.push(prevRow[col - 1] + prevRow[col]);
      }
    }

    let spaces = " ".repeat(n - row - 1);
    console.log(spaces + currentRow.join(" "));
    prevRow = currentRow;
  }
}

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Enter value of n: ", (input) => {
  const n = Number(input);
  if (n > 0) printPascalsTriangle(n);
  else console.log("Please enter a positive number.");
  rl.close();
});