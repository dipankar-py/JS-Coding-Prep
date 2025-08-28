// let inputStr = 'MADAM';

// function isPallindrome(inpStr) {
//   let strLen = inpStr.length;
//   let mid = Math.floor((strLen) / 2);
//   for (let i = 0; i <= mid; i++) {
//     if (inpStr[i] != inpStr[strLen - i - 1]) {
//       return false;
//     }
//   }
//   return true;
// }

// console.log(isPallindrome(inputStr));

//inputStr.split('').reverse().join('')

//Write a function that checks if a given string is a palindrome, considering only alphanumeric characters and ignoring case
let inputStr = 'Sig!gil';
function checkPallindrome(inpStr) {

  let cleanStr = inputStr.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
  // const cleanStr = str.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
  console.log(`Clean string : ${cleanStr}`);

  let cleanStrRev = cleanStr.split('').reverse().join('');
  if (cleanStr === cleanStrRev) {
    return true;
  } else {
    return false;
  }
}

console.log(checkPallindrome(inputStr));