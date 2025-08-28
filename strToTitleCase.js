//Write a JavaScript program to convert a string to title case (capitalize the first letter of each word)

let str = "hello world, this IS a tItLe CaSe tEsT!";

//str.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')


function toTitleCase(str) {
  return str
    .toLowerCase()                       // make whole string lowercase first
    .split(' ')                          // split into words
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))  // capitalize each
    .join(' ');                          // join back into a string
}

// Example usage:
const sentence = "hello world, this IS a tItLe CaSe tEsT!";
const result = toTitleCase(sentence);
console.log(result);  // "Hello World, This Is A Title Case Test!"


//Using Regex
str.toLowerCase().replace(/\b\w/g, char => char.toUpperCase())