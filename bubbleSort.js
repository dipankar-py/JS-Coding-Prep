let arr = [6, 3, 7, 13, 5, 1, 19];
let arr1 = [19, 13, 7, 6, 5, 3, 1];
let arr2 = [1, 2, 3, 4, 5];
function bubbleSort(arr) {
  console.log(`Bubble Sort starts for array: ${arr}.`);
  let noSwaps;
  for (let i = 0; i < arr.length - 1; i++) {
    console.log(`Outer loop ${i + 1} started.`);
    noSwaps = true;
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] < arr[j + 1]) {
        [arr[j + 1], arr[j]] = [arr[j], arr[j + 1]];
        noSwaps = false;
        console.log(`Updated Array: ${JSON.stringify(arr)}. Swapped items (${arr[j + 1]}, ${arr[j]})`);
      }
    }
    if (noSwaps) {
      console.log('Breaking out of loop because of no swap identified');
      break;
    }

  }
  return arr;
}

console.log(bubbleSort(arr2));