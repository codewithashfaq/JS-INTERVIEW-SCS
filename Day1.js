// sort an array in ascending order

let arr = [11, 24, 36, 4, 5, -10, 0];

// let arr = ["banana", "apple", "grape", "cherry", "zebra", "cat", "rihno"];

console.log(arr);

for (let pass = 0; pass < arr.length - 1; pass++) {
  for (let i = 0; i < arr.length - 1 - pass; i++) {
    if (arr[i] > arr[i + 1]) {
      let temp = arr[i];
      arr[i] = arr[i + 1];
      arr[i + 1] = temp;
    }
  }
}

console.log(arr);
