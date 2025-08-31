// ------ block scope ------
let a = true;
if (a) {
    var b = 2; //should print outside if (b/c function scoped)
    let c = 3; //should not print outside if (block-scoped to if statement)
}
console.log(b);
//console.log(c); //causes ReferenceError: c is not defined :)))


// ------ closure counter ------
const createCounter = () => {
    let count = 0
    return () => {
        count++;
        console.log(`Count: ${count}`);
    }
}

const counter = createCounter();
counter(); //prints `Count: 1`
counter(); //prints `Count: 2` :D


// ------ global vs local scope ------
let msg1 = "global_1";
let msg2 = "global_2"

function showMsg () {
    let msg1 = "local_1"; //creates another variable in memory w/ name msg1
    msg2 = "local_2";  //msg2 memory updated to "local_2" from "global_2"
    console.log(`Inside: msg1=${msg1}, msg2=${msg2}`);
}

showMsg();
console.log(`Outside: msg1=${msg1}, msg2=${msg2}`);
/* prints:
Inside: msg1=local_1, msg2=local_2
Outside: msg1=global_1, msg2=local_2
*/