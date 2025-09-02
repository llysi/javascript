const person = {
  name: "Alice",
  age: 25,
  isStudent: true,
  greet: function () {
    console.log("Hello!");
  },
  "last name": `Bob` 
};

//value can be any data type, even functions and other objects
console.log(person.name);

//properties can be objects w/ 
console.log(person["name"]);
console.log(person["last name"]);


// add property
person.hobby = "reading";
person["hobby2"] = "reading2";

console.log(person);

//modify properties
person.hobby = 20;
person["hobby2"] = "biking";

console.log(person);

//delete properties
delete person.hobby;

console.log(person.hobby); //output: undefined


//nested objects
const groceryCart = {
    color: "silver",
    details: {
        quantity: 5,
        totalPrice: 500,
        discount: 0.2,
        clothingItems: {
            sweaters: 1,
            trousers: 2,
            shirts: 4
        }
    },
    availability: true
};

console.log(groceryCart);
console.log(groceryCart.details);
console.log(groceryCart["details"].clothingItems); // works, but use dot notation instead

groceryCart.details = 5;
console.log(groceryCart);