//arrays

const numbers = [1, 2, 3];
numbers.shift();
console.log(numbers);

numbers.unshift("hi");
console.log(numbers);

numbers.push(4);
console.log(numbers);

numbers.splice(1, 2, 1);
console.log(numbers);

const part = numbers.slice(1, 4);
console.log(part);

//loops:
//for... of
const fruits = ["apple", "banana", "cherry"];
for (const fruit of fruits) {
    console.log(fruit);
}

fruits.forEach(f => console.log(f));