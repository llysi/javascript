// regular function
function areaOfRectangle(length, width){
    return length * width;
}

console.log(areaOfRectangle(10, 5));

//function w/ default
function greet(name = "Guest"){
    console.log(`Hello, ${name}!`);
}
greet();

//anonymous function
let product = function (a, b){
    console.log(a*b);
};

product(5, 6);