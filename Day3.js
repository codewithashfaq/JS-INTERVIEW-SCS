const fact = (num, acc = 1) => {
  if (num === 0) return acc;
  return fact(num - 1, num * acc);
};

console.log(fact(5));
