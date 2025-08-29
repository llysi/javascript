// Weather report
let isRaining = true;
let weather = isRaining ? "It is raining" : "It is not raining";
console.log(weather)

// Grade checker
let grade = 97;
let letterGrade;
if (grade > 90) {
    letterGrade = "A";
} else if (grade > 80) {
    letterGrade = "B";
} else if (grade > 70) {
    letterGrade = "C";
} else {
    letterGrade = "Fail";
}
console.log(`Letter grade: ${letterGrade}`);

// Weekend or weekday
let day = "Tuesday";
switch (day){
    case "Monday":
    case "Tuesday":
    case "Wednesday":
    case "Thursday":
    case "Friday":
        console.log("It's a weekday :(");
        break;
    case "Saturday":
    case "Sunday":
        console.log("It's a weekend! :D");
        break;
    default:
        console.log("Error");
}

//Animal sounds
let animal="Dog"
switch (animal){
    case "Dog":
        console.log("Woof");
        break;
    case "Cat":
        console.log("Meow");
        break;
    default:
        console.log("Unknown sound");
}