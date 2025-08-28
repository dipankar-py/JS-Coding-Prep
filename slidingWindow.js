//code to find the largest sum of 4 consecutive numbers of an array
let arr = [2, 8, 1, 13, 6, 2, 19, 5, 3]

function clacSum(arr, maxlen) {
  let maxSum = 0;
  for (i = 0; i <= arr.length - maxlen; i++) {
    let tempSum = 0;
    for (j = i; j < i + maxlen; j++) {
      tempSum = tempSum + arr[j];
    }
    if (tempSum > maxSum) {
      maxSum = tempSum;
    }
    console.log(tempSum, maxSum);
  }
  return maxSum;
}

// console.log(clacSum(arr, 4));
// Same implementation using sliding window

let arr1 = [2, 8, 1, 13, 5, 6, 2, 19, 5, 3, 23, 12, 4, 7]
function calcSumSlidingWndow(arr, num) {
  let maxSum = 0;
  for (let i = 0; i < num; i++) {
    maxSum = maxSum + arr[i]
  }
  console.log(maxSum);

  let tempSum = 0;
  for (i = num; i < arr.length - num; i++) {
    tempSum = maxSum + arr[i] - arr[i - num];
    console.log(tempSum, maxSum);
    if (tempSum > maxSum) {
      maxSum = tempSum;
    }
  }
  return maxSum;
}
// console.log(calcSumSlidingWndow(arr1, 4))

// let arr = [2, 8, 1, 13, 5, 6, 2, 19, 5, 3, 23,47, 12, 4, 7]

// function slidingWindow(arr, maxlen){
//     let initsum = 0;
//     for(let i=0;i<maxlen;i++){
//         initsum+=arr1[i];
//     }
//     let maxSum = initsum;
//     let tempSum = initsum;
//     for(let i=maxlen;i<arr.length;i++){
//         tempSum = tempSum+arr[i]-arr[i-maxlen];
//         if(tempSum>maxSum){
//             maxSum = tempSum;
//         }
//     }

//     return maxSum; 
// }

// console.log(slidingWindow(arr, 4));