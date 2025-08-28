function mergeArr(arr1, arr2) {
  let res = [];
  let i = 0, j = 0;
  while (i < arr1.length && j < arr2.length) {
    if (arr1[i] <= arr2[j]) {
      res.push(arr1[i]);
      i++;
    } else {
      res.push(arr2[j]);
      j++;
    }
  }
  while (i < arr1.length) {
    res.push(arr1[i]);
    i++;
  }
  while (j < arr2.length) {
    res.push(arr2[j]);
    j++;
  }
  console.log(`Returned value from mergeArr: ${res}`);
  return res;
}

function mergeSort(arr) {
  console.log(`Array before splitting: ${arr}`);
  while (arr.length <= 1) return arr;
  let mid = Math.floor(arr.length / 2);
  console.log(`Calling mergeSort on left arr: ${arr.slice(0, mid)}`);
  let left = mergeSort(arr.slice(0, mid));
  console.log(`Calling mergeSort on right arr: ${arr.slice(mid)}`);
  let right = mergeSort(arr.slice(mid));
  console.log(`mergeArr called for arrays:${left} ${right}`);
  return mergeArr(left, right);
}

console.log(mergeArr([1, 3, 11, 27], [2, 7, 16, 22]));

// console.log(mergeSort([11,27,1,3,2, 16,22,7]));