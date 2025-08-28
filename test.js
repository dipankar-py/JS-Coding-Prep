let arr = [2, 8, 1, 13, 5, 6, 2, 19, 5, 3, 23, 12, 44, 10];

function calcSlidingWndw(arr, nums) {
  let maxSum = 0;
  for (let i = 0; i < nums; i++) {
    maxSum = maxSum + arr[i];
  }
  console.log(`Initial maxSum: ${maxSum}`);
  for (let i = nums; i < arr.length - nums; i++) {
    console.log(`Curr Val for i: ${i} `);
    let currSum = maxSum + arr[i] - arr[i - nums];
    console.log(`currSum: ${currSum}`);
    if (currSum > maxSum) {
      maxSum = currSum;
      console.log(`Updated maxSum: ${maxSum}`);
    }
  }

  return maxSum;

}

console.log(calcSlidingWndw(arr, 3));



// function countUniqueValues(arr) {
//   let freqCalc = {};
//   for (let item of arr) {
//     Object.keys(freqCalc).includes(item) ? freqCalc[item] += 1 : freqCalc[item] = 1;
//   }
//   return Object.keys(freqCalc).length;
// }
// console.log(countUniqueValues([1, 2, 3, 4, 4, 4, 7, 7, 12, 12, 13]));


// let arr = [6, 3, 7, 13, 5, 1, 19];
// let arr1 = [13, 7, 19, 6, 5, 3, 1];
// let arr2 = [1, 2, 3, 4, 5];

// function bubbleSort(arr) {
//   let swapped;
//   for (let i = 0; i < arr.length - 1; i++) {
//     swapped = false;
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[i] < arr[j]) {
//         [arr[i], arr[j]] = [arr[j], arr[i]];
//         swapped = true;
//       }
//     }
//     if (swapped === false) {
//       console.log('No Swaps Detected. Returning sorted array.');
//       return arr;
//     }
//   }
//   return arr;
// }

// console.log(`Sorted arr: ${bubbleSort(arr1)}`);



// //anagram
// let str1 = 'cinemana';
// let str2 = 'icemanea';
// //icemanna
// function anagram(str1, str2) {
//   if (str1.length !== str2.length) {
//     return false;
//   }

//   let str1obj = {};
//   let str2obj = {};

//   for (let i = 0; i < str1.length; i++) {
//     if (Object.keys(str1obj).includes(str1[i])) {
//       str1obj[str1[i]] += 1;
//     } else {
//       str1obj[str1[i]] = 1;
//     }
//   }
//   console.log(str1obj);

//   for (let i = 0; i < str2.length; i++) {
//     if (Object.keys(str2obj).includes(str2[i])) {
//       str2obj[str2[i]] += 1;
//     } else {
//       str2obj[str2[i]] = 1;
//     }
//   }
//   console.log(str2obj);

//   for (let key of Object.keys(str1obj)) {
//     if (str1obj[key] != str2obj[key]) {
//       return false;
//     }
//   }
//   return true;

// }

// console.log("Strings are anagrams: " + anagram(str1, str2));