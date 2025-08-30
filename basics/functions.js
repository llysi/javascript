// regular function
function areaOfRectangle(length, width){
    return length * width;
}

console.log(areaOfRectangle(10, 5));

//function w/ default
greet() //works b/c function is hoisted to top

function greet(name = "Guest"){
    console.log(`Hello, ${name}!`);
}

//anonymous function
// product(2, 3); //doesn't work b/c function expression not hoisted
let product = function (a, b){
    console.log(a*b);
};

product(5, 6);