// check array
// const arr = [1, 2.3, 4, 5];
// console.log((arr.length = 0));
// console.log(arr);

//check integer
//console.log(12.5 % 1 === 0);

//reverse the number
// const numberReverse = (num) => {
//   let revNum = 0;
//   while (num > 0) {
//     revNum = revNum * 10 + (num % 10);
//     num = Math.floor(num / 10);
//   }
//   return revNum;
// };
// console.log(numberReverse(3215));

//digit sum
// const digitSum = (num) => {
//   let sum = 0;
//   while (num > 0) {
//     sum = sum + (num % 10);
//     num = Math.floor(num / 10);
//   }
//   return sum;
// };
// console.log(digitSum(123455));

//check palindrome
// const isPalindrome = (str) => {
//   const cleanedStr = str.toLowerCase().replace(/[^\w]/g, "");
//   const reversed = cleanedStr.split("").reverse().join("");
//   return reversed === cleanedStr;
// };
// console.log(isPalindrome("Hello Hello"));
// console.log(isPalindrome("madam"));
// console.log(isPalindrome("A man a plan a canal Panama"));

//alphabetical order
// const alphaOrder = (str) => {
//   const strArray = str.split("");

//   strArray.forEach(() => {
//     strArray.forEach((_, index) => {
//       if (
//         strArray[index + 1] &&
//         strArray[index].toLowerCase() > strArray[index + 1].toLowerCase()
//       ) {
//         let temp = strArray[index];
//         strArray[index] = strArray[index + 1];
//         strArray[index + 1] = temp;
//       }
//     });
//   });
//   return strArray.join("");
// };
// console.log(alphaOrder("Harsh"));

//Convert first character into uppercase
// const toUppercase = (str) => {
//   const strArray = str.split(" ").map((word) => {
//     return word[0].toUpperCase() + word.slice(1);
//   });
//   return strArray.join(" ");
// };
// console.log(toUppercase("harsh bhai kaise ho"));

//Get number of occurrences of each letter
// const getOccurrences = (str) => {
//   const occurrences = {};
//   const strArray = str.split("").sort((a, b) => a.localeCompare(b));
//   strArray.forEach((char) => {
//     occurrences[char] = (occurrences[char] || 0) + 1; //something like x = x + 1;
//   });

//   return occurrences;
// };
// console.log(getOccurrences("Missippi"));

//get most frequent element
// const getFrequent = (arr) => {
//   const freq = {};
//   arr.forEach((item) => {
//     if (freq.hasOwnProperty(item) === false) freq[item] = 1;
//     else freq[item]++;
//   });
//   const ans = Object.keys(freq).reduce((acc, key) => {
//     return freq[acc] > freq[key] ? acc : key;
//   });
//   return ans;
// };
// console.log(getFrequent([1, 2, 3, 12, 2, 3, 12, 1, 2, 3, 3, 2]));
//BETTER APPROACH
// const getFrequent = (arr, topN = 1) => {
//   const frequent = {};
//   arr.forEach((item) => {
//     frequent[item] = (frequent[item] || 0) + 1;
//   });
//   return Object.entries(frequent)
//     .sort((a, b) => b[1] - a[1])
//     .slice(0, topN)
//     .map(([key]) => key)
//     .sort((a, b) => b - a);
// };
// console.log(getFrequent([1, 2, 3, 12, 2, 3, 12, 12, 12, 1, 2, 3, 3, 2], 3));

//Shuffle the array
// const arrayShuffle = (arr) => {
//   let shuffleArea = arr.length;
//   while (shuffleArea > 0) {
//     const randomIndex = Math.floor(Math.random() * shuffleArea);
//     shuffleArea--;
//     [arr[shuffleArea], arr[randomIndex]] = [arr[randomIndex], arr[shuffleArea]];
//   }
//   return arr;
// };
// console.log(arrayShuffle([10, 2, 35, 42, 5, 6, 7]));

//Union of array
// const union = (arr1, arr2) => {
//   return [...new Set(arr1.concat(arr2))].sort();
// };
// console.log(union([1, 2, 3, 4, 6], [2, 3, 4, 5, 6]));

//strong number
// const strongNumber = (num) => {
//   const copy = num;
//   const fact = (digit, acc = 1) => {
//     if (digit === 0) return acc;
//     return fact(digit - 1, acc * digit);
//   };
//   let sum = 0;
//   while (num > 0) {
//     let rem = num % 10;
//     sum = sum + fact(rem);
//     num = Math.floor(num / 10);
//   }
//   return sum === copy;
// };
// console.log(strongNumber(145));

//pattern printing
let prompt = require("prompt-sync")();
let n = Number(prompt("Enter a number "));
// for (let row = 1; row <= n; row++) {
//   for (let col = 1; col <= row; col++) {
//     process.stdout.write(col + " ");
//   }
//   console.log();
// }
// for (let row = 1; row <= n; row++) {
//   let ascii = 65;
//   for (let col = 1; col <= row; col++) {
//     process.stdout.write(String.fromCharCode(ascii) + " ");
//     ascii++;
//   }
//   console.log();
// }
// for (let row = 1; row <= n; row++) {
//   for (let col = 1; col <= n + 1 - row; col++) {
//     process.stdout.write("* ");
//   }
//   console.log();
// }
// for (let row = 1; row <= n; row++) {
//   if (row === 1) {
//     for (let col = 1; col <= n - row; col++) {
//       process.stdout.write("  ");
//     }
//     for (let col = 1; col <= row; col++) {
//       process.stdout.write(" *");
//     }
//     console.log();
//   }

//   for (let col = 1; col <= n - row; col++) {
//     process.stdout.write("  ");
//   }
//   for (let col = 1; col <= row; col++) {
//     process.stdout.write("* ");
//   }
//   for (let col = 1; col <= row; col++) {
//     process.stdout.write("^ ");
//   }
//   console.log();
// }
// for (let row = 1; row <= n; row++) {
//   if (n % 2 === 0) {
//     if (row === n / 2) continue;
//     for (let col = 1; col <= n; col++) {
//       if (col === row || col === n + 1 - row) process.stdout.write("* ");
//       else process.stdout.write("  ");
//     }
//   } else {
//     for (let col = 1; col <= n; col++) {
//       if (col === row || col === n + 1 - row) process.stdout.write("* ");
//       else process.stdout.write("  ");
//     }
//   }
//   console.log();
// }
// for (let row = 1; row <= n; row++) {
//   for (let col = 1; col <= 2 * n - 1; col++) {
//     if (col === row || col === 2 * n - row) process.stdout.write("* ");
//     else process.stdout.write("  ");
//   }
//   console.log();
// }
