// Weather report
let isRaining = true;
let weather = isRaining ? "It is raining" : "It is not raining";
console.log(weather)

//Grade checker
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
console.log(`Letter grade: ${letterGrade}`)