//accept two array in a function
//return true only if every component in one is available in the other in squared form

let arr1 = [1, 2, 3, 6];
let arr2 = [1, 4, 23, 36];

function compareArray(arr1, arr2) {
  for (let i of arr1) {
    if (!arr2.includes(i * i)) {
      return false;
    }
  }
  return true;
}

compareArray(arr1, arr2);

// function compareArr(arr1, arr2) {
//   if (arr1.length != arr2.length) {
//     return false;
//   }

//   let sumFrstArr = 0;
//   let sumSecArr = 0;
//   let smallerArr;
//   let biggerArr;

//   for (let item of arr1) {
//     sumFrstArr += item;
//     console.log(`sumFrstArr=${sumFrstArr}`);
//   }

//   for (let item of arr2) {
//     sumSecArr += item;
//     console.log(`sumSecArr=${sumSecArr}`);
//   }

//   if (sumFrstArr < sumSecArr) {
//     smallerArr = arr1;
//     biggerArr = arr2;
//     console.log(`smallerArr=${smallerArr} biggerArr=${biggerArr}`);
//   } else {
//     smallerArr = arr2;
//     biggerArr = arr1;
//     console.log(`smallerArr=${smallerArr} biggerArr=${biggerArr}`);
//   }

//   let smallArrSqrd = smallerArr.map(a => a * a);
//   console.log(`smallArrSqrd=${smallArrSqrd}`);

//   for (let item of smallArrSqrd) {
//     if (!biggerArr.includes(item)) {
//       return false;
//     }
//   }
//   return true;
// }

// let result = compareArr([1, 4, 11], [1, 2, 3]);
// console.log(result);

function sameSquared(arr1, arr2) {
  console.log("**********Starting Comparison****************");
  if (arr1.length != arr2.length) {
    console.log('Array length different!!');
    return false
  };

  let freq1 = {};
  let freq2 = {};

  for (let num of arr1) {
    freq1[num] = (freq1[num] || 0) + 1;
  }

  for (let num of arr2) {
    freq2[num] = (freq2[num] || 0) + 1;
  }

  console.log("freq1: " + JSON.stringify(freq1));
  console.log("freq2: " + JSON.stringify(freq2));


  for (let key in freq1) {
    console.log("key: " + key);
    let keySqrd = key * key;
    console.log("keySqrd: " + keySqrd);
    if (!(keySqrd in freq2)) return false;
    if (freq2[keySqrd] != freq1[key]) { return false; }
  }
  return true;

}

console.log(sameSquared([1, 2, 3], [1, 4, 9])); // true
// console.log(sameSquared([1, 2, 2], [1, 4, 4])); // true
// console.log(sameSquared([1, 2, 3], [1, 9]));    // false
// console.log(sameSquared([1, 2, 1], [4, 4, 1])); // false