// for - print even numbers
for (i = 1; i <= 10; i++){
    if(i%2 == 0){
        console.log(i);
    }
}

// while - sum of numbers
let sum = 0;
let j = 1;
while (j <= 5){
    sum+=j;
    j++;
}
console.log("Sum of numbers 1 to 5:", sum);

// do... while - password check
let password;
do {
    password = prompt("Enter a password");
} while (password !== "1234");

alert("Access granted!")
console.log("Access granted");