// ------ arrow sum function ------
const sum = (a, b) => a + b;
console.log(sum(1, 2)); // returns 3 :D

// ------ correct "this" binding in object ------
const fruit = {
    name: "apple",
    describe: function () {
        const showDescription = () => {
            console.log(`This is an ${this.name}.`);
        };
        showDescription();
    }
};
fruit.describe();

let dog = {
    name: "Buddy",
    breed: "golden retriever",
    show: function () {
        const showBreed = () => {
            console.log(`${this.name} is a ${this.breed}`);
        };
        showBreed();
    }
};
dog.show();

// ------ arrow function callbacks ------
let celsiusTemps = [10, 20, 30, 40];
let fahrenheitTemps = celsiusTemps.map((x) => (x * 9/5) + 32);
console.log(fahrenheitTemps); //Outputs: [ 50, 68, 86, 104 ]

const colors = ["red", "orange", "yellow", "green", "blue"];
colors.forEach(x => console.log(`${x}`));
/* Outputs:
red
orange
yellow
green
blue
*/

