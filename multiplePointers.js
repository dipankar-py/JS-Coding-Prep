//write a function called sumZero which accepts sorted array of integers
//Function should find the first pair where the sum is zero
//Return an array that includes both values that sum to zero or undefined if a pair doesn't exist


console.log(sumZero([-3, -2, -1, 0, 1, 2, 3]))
console.log(sumZero([-4, -2, 0, 1, 2, 3]))
console.log(sumZero([1, 2, 3]))


function sumZero(arr) {
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    let sum = arr[left] + arr[right];
    if (sum === 0) {
      return [arr[left], arr[right]];
    } else if (sum > 0) {
      right--;
    } else {
      left++;
    }
  }
}