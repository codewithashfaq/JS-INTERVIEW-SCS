//Given a string, reverse each word in the sentence

const reverseWord = (str) => {
  const strArray = str
    .split(" ")
    .map((word) => word.toLowerCase().split("").reverse().join(""))
    .reverse();

  return strArray.join(" ");
};

console.log(reverseWord("Harsh Bhai Kaise Ho"));
