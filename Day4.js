// const stringReverse = (str) => {
//   return str.split("").reverse().join("");
// };
// console.log(stringReverse("Harsh"));

const stringReverse = (str) => {
  const srtArray = str.split("");

  for (let pass = 0; pass < srtArray.length - 1; pass++)
    for (let i = 0; i < srtArray.length - 1 - pass; i++) {
      if (srtArray[i] > srtArray[i + 1]) {
        const temp = srtArray[i];
        srtArray[i] = srtArray[i + 1];
        srtArray[i + 1] = temp;
      }
    }

  return srtArray.join("");
};

console.log(stringReverse("harshvardhan"));
