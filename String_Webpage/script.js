function getInput() {
  return document.getElementById("inputpara").value;
}

function setResult(text) {
  document.getElementById("result").textContent = text;
}

function toCapitalize() {
  setResult(getInput().toUpperCase());
}

function toSmallCase() {
  setResult(getInput().toLowerCase());
}

function toTitleCase() {
  const str = getInput();
  let result = "";
  let capitalizeNext = true;

  for (let i = 0; i < str.length; i++) {
    if (str[i] === " " || str[i] === "\n") {
      result += str[i];
      capitalizeNext = true;
    } else if (capitalizeNext) {
      result += str[i].toUpperCase();
      capitalizeNext = false;
    } else {
      result += str[i].toLowerCase();
    }
  }
  setResult(result);
}

function countSpaces() {
  const str = getInput();
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (str[i] === " ") count++;
  }
  setResult(`Spaces: ${count}`);
}

function replaceSpacesWithHyphen() {
  const str = getInput();
  let result = "";
  for (let i = 0; i < str.length; i++) {
    result += str[i] === " " ? "-" : str[i];
  }
  setResult(result);
}

function countLines() {
  const str = getInput();
  if (str.length === 0) {
    setResult("Lines: 0");
    return;
  }
  const lines = str.split(/\r?\n/).length;
  setResult(`Lines: ${lines}`);
}

function countVowels() {
  const str = getInput();
  const vowels = "aeiouAEIOU";
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if (vowels.includes(str[i])) count++;
  }
  setResult(`Vowels: ${count}`);
}

function countConsonants() {
  const str = getInput();
  const vowels = "aeiouAEIOU";
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (((ch >= "a" && ch <= "z") || (ch >= "A" && ch <= "Z")) && !vowels.includes(ch)) {
      count++;
    }
  }
  setResult(`Consonants: ${count}`);
}

function reverseString() {
  const str = getInput();
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  setResult(reversed);
}

function checkPalindrome() {
  const str = getInput();
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!cleaned) {
    setResult("Not a palindrome");
    return;
  }
  const reversed = cleaned.split("").reverse().join("");
  setResult(cleaned === reversed ? "Palindrome: true" : "Palindrome: false");
}

function sortString() {
  const str = getInput();
  const sorted = str.split("").sort().join("");
  setResult(sorted);
}

function reverseSentenceKeepWords() {
  const str = getInput().trim();
  if (!str) {
    setResult("");
    return;
  }
  const words = str.split(/\s+/);
  setResult(words.reverse().join(" "));
}