// reversed string
let str = "hello";
let reversed = "";

for (let i = str.length - 1; i >= 0; i--) {
  reversed = reversed + str[i];
}

console.log(reversed);

// count vowel

let str = "programming";
let vowel = 0;

for (var i = 0; i < str.length; i++) {
  const v = str[i];
  if (v == "a" || v == "e" || v == "i" || v == "o" || v == "u") {
    vowel = vowel + 1;
  }
}
console.log(vowel);

//palindrome or not

let str = "madam";

var reverse = "";

for (var i = str.length - 1; i >= 0; i--) {
  reverse = reverse + str[i];
}
if (str === reverse) {
  console.log(true);
} else {
  console.log(false);
}

console.log(str);

//find the maximum number
let arr = [5, 1, 9, 3];
let max = arr[0];

for(let i =1; i<arr.length; i++){
    if(arr[i] > max){
        max = arr[i];
    }
}

console.log(max);

//Remove Duplicates from an Array

let arr = [1, 2, 2, 3, 4, 4];
let result = [];

for (let i = 0; i < arr.length; i++) {
  let found = false; 

  for (let j = 0; j < result.length; j++) {
    if (arr[i] === result[j]) {
      found = true;
      break;
    }
  }

  if (!found) {        
    result.push(arr[i]);
  }
}

console.log(result);

//sum of all array
let arr = [1, 2, 3, 4]
let sum = 0;

for(let i = 0; i< arr.length; i++){
    sum = sum+arr[i];
}
console.log(sum);

//Find Even Numbers in an Array
let arr = [1,2,3,4,5,6];
let evenNumbers = [];

for(let i =0; i<arr.length; i++){
    if(arr[i]%2 === 0){
        evenNumbers.push(arr[i])
    }
}
console.log(evenNumbers);

//Capitalize First Letter of Each Word
let str = 'hello world';
let words = str.split(" ");

for (let i = 0; i < words.length; i++) {
  words[i] = words[i][0].toUpperCase() + words[i].slice(1);
}

console.log(words.join(" "));

//factorial
let num = 5;
let factorial = 1;

for(let i =1; i<=num; i++){
    factorial= factorial*i;
}
console.log(factorial)

//ping pong 
for(let i =1; i<=16; i++){
    if(i%3 === i%5 === 0){
        console.log('PingPond')
    }
    else if(i%3 === 0){
        console.log('Ping');
    }
    else if(i%5===0){
        console.log('Pong');
    }
    else{
        console.log(i)
    }
}