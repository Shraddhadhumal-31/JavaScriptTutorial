const readline = require("readline");

function printHourglass(n) {
  for (let i = 0; i < n; i++) {
    let spaces = " ".repeat(i);
    let stars = "*".repeat(2 * (n - i) - 1);
    console.log(spaces + stars);
  }
  for (let i = n - 2; i >= 0; i--) {
    let spaces = " ".repeat(i);
    let stars = "*".repeat(2 * (n - i) - 1);
    console.log(spaces + stars);
  }
}

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question("Enter value of n: ", (input) => {
  const n = Number(input);
  if (n > 0) printHourglass(n);
  else console.log("Please enter a positive number.");
  rl.close();
});