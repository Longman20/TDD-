function calculate(a, b, operator) {
  if (operator === "+") {
    return a + b;
  }
  if (operator === "-") {
    return a - b;
  }
  if (operator === "*") {
    return a * b;
  } else if (operator === "/") {
    if (b === 0) {
      throw new Error("Denominator cannot be zero");
    } else {
      return a / b;
    }
  }
}

function capitalize(str) {
  return str
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function reverseString(str) {
  return str
    .split("")
    .map((word) => word)
    .reverse()
    .join("");
}

function cipher(str, shift) {
  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  return str
    .split("")
    .map((char) => {
      const index = alphabet.indexOf(char.toLowerCase());
      if (index === -1) return char;
      const isUpperCase = char === char.toUpperCase();
      const newIndex = (index + shift) % 26;
      if (isUpperCase) {
        return alphabet[newIndex].toUpperCase();
      }
      return alphabet[newIndex];
    })
    .join("");
}

const object = analyzeArray([]);
object ==
  {
    average: analyzeArray([]).average,
    min: analyzeArray([]).min,
    max: analyzeArray([]).max,
    length: analyzeArray([]).length,
  };
function analyzeArray(arr) {
  const length = arr.length;
  const max = Math.max(...arr);
  const min = Math.min(...arr);
  const average = arr.reduce((prev, curr) => prev + curr, 0) / length;
  return { average, min, max, length };
}

export default calculate;
export { capitalize, reverseString, cipher, analyzeArray };
