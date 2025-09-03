// EXERCISES
const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// ------ Using map() ------
const numbers = nums.slice(0, 5);
const squares = numbers.map(x => x**2);

console.log("Squares from 1-5: ", squares);


// ------ filter() Even Numbers ------
const numbies = [...nums, 11, 12, 13, 14, 15];
const evens = numbies.filter(x => x % 2 == 0);

console.log("Evens from 1-15: ", evens);


// ------ Accumulate w/ reduce() ------
const product = nums.reduce((total, x) => total*x, 1);

console.log("Product from 1-10: ", product);


// LESSON
/*// ------ Add & Remove Elements -----
const favFoods = ["pasta", "kimchi jjigae", "guobao rou"];
favFoods.push("white wine mussels");
favFoods.push("butter chicken");
favFoods.shift();
favFoods.forEach(food => console.log(food));

favFoods.unshift("seafood pasta");
console.log(favFoods);


// ------ Slice & Splice -----
const numbers = [1, 2, 3, 4, 5];
const slice = numbers.slice(1, 4);
console.log(slice);

numbers.splice(2, 1); // (start index, number to remove, elements to add,..)
console.log(numbers);


// ------ Loop through Array -----
const countries = ["USA", "Canada", "Mexico"];
for (const country of countries) {
    console.log(country);
}

//-----
//map
console.log(countries.length);
console.log(countries[2].length);
const countriesCopy = countries.map(x => x);
console.log(countriesCopy);
countriesCopy[1] = "Vietnam";
console.log(countriesCopy);

//filter
const evens = numbers.filter(x => x%2 == 0);
console.log(evens);

//reduce
const product = numbers.reduce((prod, num) => prod*num, 1);
console.log(numbers, product);


//spread
const ogArr = [1, 2, 3];
const newArr = [0, ...ogArr, 4, "5"];
console.log(newArr);

let person = {name: "Alice", age: 25};
person = {...person, city: 'NYC'};
console.log(person);

//rest
//function w/ unknown # of parameters
function sum(...numbers) {
    return numbers.reduce((total, num) => total+num, 0);
}
console.log('Sum: ', sum(1, 2, 3));

//array methods w/ separate arguments
const nums = [1, 2, 3, 4, 5, 6];

const max_bad = Math.max(nums);
console.log('Max: ', max_bad);  //Output: NaN

const max = Math.max(...nums);
console.log('Max: ', max); //Output: 6

//array destructuring
const[, ,head, ...tail] = nums;
console.log("head: ", head);
console.log("tail: ", tail);


//object destructuring
person = {...person, country: 'USA'};
//extracts properties, then collects 'rest' is in details object
const {age, ...details} = person; 
console.log(age, typeof age);
console.log(details, typeof details);*/





