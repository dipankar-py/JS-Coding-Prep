//find the index of 19 from the giver array using binary search algo


let arr = [2, 3, 6, 7, 8, 11, 15, 16, 19, 23, 33]

function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  while (left <= right) {
    mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else if (arr[mid] > target) {
      right = mid - 1;
    }
  }
  return "Number not present in array";

}
console.log(binarySearch(arr, 18));

console.log(binSearchAlgo(arr, 11));

// function binarySearch(arr, num) {
//   let max = arr.length - 1;
//   let min = 0;

//   while (min < max) {
//     mid = Math.floor((max + min) / 2);
//     if (arr[mid] < num) {
//       min = mid + 1;
//     } else if (arr[mid] > num) {
//       max = mid - 1;
//     } else {
//       return mid;
//     }
//   }
// }

