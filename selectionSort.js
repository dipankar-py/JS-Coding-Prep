let arr = [6, 3, 7, 13, 5, 1, 19];
let arr1 = [19, 13, 7, 6, 5, 3, 1];

function selectionSort(arr) {
  console.log(`Selection sort starts for array: ${arr}`);
  for (let i = 0; i < arr.length; i++) {
    console.log(`********************Outer Loop Relay: ${i + 1}. Sorted array before relay ${i + 1}: ${arr}. ***************** `);
    let noSwaps = true;
    for (let j = i + 1; j <= arr.length; j++) {
      if (arr[j] > arr[i]) {
        console.log(`Array before swap: ${JSON.stringify(arr)}.Items to swap(${arr[i]},${arr[j]})`);
        [arr[i], arr[j]] = [arr[j], arr[i]];
        console.log(`Updated array post swap: ${JSON.stringify(arr)}.`);
        noSwaps = false;
        // let temp = arr[i];
        // arr[i] = arr[j];
        // arr[j] = temp;
      }
    }
    if (noSwaps) {
      console.log(`Breaking loop because of no swap`);
      break;
    }
  }
  return JSON.stringify(arr);
}

console.log(selectionSort(arr));