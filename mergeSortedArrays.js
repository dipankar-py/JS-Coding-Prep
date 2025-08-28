let arr1 = [13, 9, 7, 5, 3];
let arr2 = [23, 19, 11, 6, 2];

console.log('Ascending Sort : ' + [...arr1, ...arr2].sort((a, b) => a - b));

console.log('Descending Sort : ' + [...arr1, ...arr2].sort((a, b) => b - a));