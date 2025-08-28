//Implement function called countUniqueValues, which accepts a sorted array,
//and counts the unique values in the array
//there can be negative numbers in the array , but it will always be sorted

console.log(countUniqueValues([1, 2, 3, 4, 4, 4, 7, 7, 12, 12, 13]));
// console.log(countUniqueValues([1, 1, 1, 1, 2]));
// console.log(countUniqueValues([-2, -1, -1, 0, 1]));

//using fequency approach

function countUniqueValues(arr) {
  let freqObj = {};
  for (let item of arr) {
    Object.keys(freqObj).includes(item) ? freqObj[item] += 1 : freqObj[item] = 1;
  }

  return Object.keys(freqObj).length;

}






