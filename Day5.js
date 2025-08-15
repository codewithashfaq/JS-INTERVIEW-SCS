// const largest = (arr) => {
//   let max = arr[0];
//   for (let i = 1; i < arr.length; i++) {
//     max = arr[i] > max ? arr[i] : max;
//   }
//   return max;
// };

const largest = (arr) => {
  let max = 0;
  for (let i = 1; i < arr.length; i++) {
    max = arr[i] > arr[max] ? i : max;
  }

  return arr[max];
};
console.log(largest([5, 10, 2, 15, 8, 9]));
