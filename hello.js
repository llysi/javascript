let age = 30;
let Age = 10;

console.log("Hello, world from Node.js!")
console.log(age)
console.log(Age)

// comment
/* 
also comment 
*/

let x = 10; //"let" declares  variables
const y = "ten";
console.log(`${x} 
${y}`);

console.log(typeof x, typeof y);

x = 5
console.log(x++);
console.log(x);
console.log(++x);

let person = {
    youtube: "mrbeast",
    age: 5,
    partner: "none"
};

console.log(person.age);

let rainbow = [[["red", ["green"]], [true], false], person.age];

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("What is your name? ", function(name2) {
    console.log(`Hello, ${name2}`);
    rl.close();
});

