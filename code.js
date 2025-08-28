//Sum of two numbers

// let a = 5;
// let b = 7;
// let sum = (a, b)=>{return a+b};
// console.log(`Sum is= ${sum(a,b)}`);

//---------------------

//Maximum number in an array
/*
let a = [9, 3, 7, 11, 22, 13, 47];

let l= a.length;
let max= a[0];
console.log(a[0]);

for (i=0; i<l-1; i++){
    if(a[i]<a[i+1]){
        max= a[i+1];
    }
};

console.log(`Max val in arr is = ${max}`)
*/
let a = [9, 3, 7, 11, 22, 13, 47];

let max = 0;
for (let item of a) {
    if (item > max) {
        max = item;
    }
}
console.log(max);

//Check pallindrome

/*
let s = 'FARAF';
let isPallindrome = true;

l=s.length;
for(i=0;i<Math.floor(l/2);i++){
    if(s[i]!= s[l-i-1]){
        isPallindrome = false;
    }
}

console.log(`Pallindrome status=${isPallindrome}`);

const isPallindrome = (s)=>{
    if (s === s.split('').reverse().join('')){
        console.log('Pallindrome String');
    }
    else{console.log('Non Pallindrome String')}
}

isPallindrome(s);
*/
/*
//Return only evens from an array
let arr = [1, 4, 7, 12, 33];

const retEvens = (arr)=>{
    return arr.filter(num => num%2 == 0)
};

let resArr = retEvens(arr);
console.log(resArr);


//Factorial of a number

const findFactorial = (num) => {
    if( num == 0 || num == 1){
        return 1;
    }else {
        return num * findFactorial(num - 1);
    }
};

console.log(findFactorial(5));



const evalPrime = (num) => {
    for(i=2;i<=num/2;i++){
        if(num%i == 0) {return 'Non Prime'};
    }
    return 'Prime';
};

console.log(`Number is ${evalPrime(293)}`);
*/

//Find max number or value from nested array
//var favMovies = ['Begin Again', 'Soul', ['Matrix', 'Matix Reloaded', 'Matrix Revolutions'],['Frozen', 'Frozen 2', ['Tangled', 'Alladin']]];

var favMovies = [6, 9, [5, 22, 17], [9, 37, [8, 43]]];

//console.log(favMovies.flat().flat());

// const findMax = (nstdArr)=>{
//     let max = 0;
//     for(let arr of nstdArr){
//         // console.log(arr);
//         if(typeof(arr) == 'object' && arr.length > 1){
//             for(let subArr of arr){
//                 if(typeof(subArr) == 'object' && subArr.length > 1){
//                     for(let semiSubArr of subArr){
//                         if(semiSubArr > max){
//                             max =  semiSubArr;
//                         }
//                     }
//                 }
//                 else{
//                     if(typeof(subArr) == 'number' && subArr > max){
//                         max = subArr;
//                     } 
//                 }
//             }
//         }else{
//             max = arr;
//         }

//     }
//     return max;
// };



// function findLargestElement(nestedArray) {
//     let flattenedArr = nestedArray.flat().flat();
//     let max = flattenedArr[0];
//     console.log(flattenedArr);
//     for (let num of flattenedArr) {
//         console.log(`curr-num =${num}`);
//         if (num > max) {
//             max = num;
//             console.log(`Max =${max}`);
//         }
//     }
//     return max;
// }

// console.log(findLargestElement(favMovies));





