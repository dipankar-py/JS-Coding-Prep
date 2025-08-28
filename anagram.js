let str1 = 'cinemana';
let str2 = 'icemanna';

function checkAnagram(str1, str2) {
  if (str1.length != str2.length) {
    return false;
  }

  let str1Obj = {};
  let str2Obj = {};

  for (let i = 0; i < str1.length; i++) {
    if (Object.keys(str1Obj).includes(str1[i])) {
      str1Obj[str1[i]] += 1;
    } else {
      str1Obj[str1[i]] = 1;
    }
  }

  console.log(str1Obj);


  for (let i = 0; i < str2.length; i++) {
    if (Object.keys(str2Obj).includes(str2[i])) {
      str2Obj[str2[i]] += 1;
    } else {
      str2Obj[str2[i]] = 1;
    }
  }

  console.log(str1Obj);

  for (let i of Object.keys(str1Obj)) {
    if (!(Object.keys(str2Obj).includes(i) && str1Obj[i] == str2Obj[i])) {
      return false;
    }
  }

  return true;

}

console.log(checkAnagram(str1, str2));