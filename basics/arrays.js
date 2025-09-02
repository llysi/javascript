// ------ Add & Remove Elements -----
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