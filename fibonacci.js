//find all numbers below 60 that are part of fibonacci series

// function findSum(a,b){return a+b;}

// function findFibboSeriesNums(limit){
//     let arr = [0, 1];
//     let a = 0;
//     let b = 1;
//     let next = 1;

//     while(next<limit){
//         arr.push(next);
//         [a,b]=[b,next];
//         next = findSum(a, b)
//     }
//     return arr;
// }

// let fibboNumArr = findFibboSeriesNums(60);
// console.log(fibboNumArr);
// let sumFibboNums = 0;
// for(let i of fibboNumArr){
//     sumFibboNums+=i
// }
// console.log(sumFibboNums);

function retSum(a, b) {
  return a + b;
}

function fibonacciSer(totTermCnt) {
  if (totTermCnt === 0) { return []; }
  if (totTermCnt === 1) { return [0]; }

  let arr = [0, 1];
  let a = 0;
  let b = 1;
  let count = 2;
  while (count < totTermCnt) {
    let next = retSum(a, b);
    count++;
    arr.push(next);
    [a, b] = [b, next];

  }
  return arr;
}

console.log(fibonacciSer(10));
