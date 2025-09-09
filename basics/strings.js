// EXERCISES

// ------ Extracting w/ slice() ------
const sentence = "Javascript is awesome";
const word = sentence.slice(14, 21);
console.log(word);


// ------ split() Sentence ------
const sent = "HTML, CSS, Javascript"
const arr = sent.split(", ")
console.log(arr)

// ------ Use Template Literals------
const firstName = "Alice"
const lastName = "Smith"
console.log(`Hello, ${firstName} ${lastName}!`)


/*
//length
const nums = [1, 2, 3, 4];
const word = "hello";
console.log(nums.length, word.length);
console.log(word.toUpperCase().indexOf("E"));
console.log(word.indexOf("e"));

const smallWord = word.slice(0, 3);
console.log(smallWord);
console.log(word.split("e"));

//template literals
const name = "Alice";
const greeting = `Hello ${name}! Welcome to Javascript`;
console.log(greeting);

const msg = `this
is a Long 
msg`;
console.log(msg);
*/