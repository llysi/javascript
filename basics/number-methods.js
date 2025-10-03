/* Random Number Generator */
function getRandomInt() {
    return Math.floor(Math.random() * 100) + 1
}
console.log(`random number: ${getRandomInt()}`)

/* Ceiling and floor */
const num = 7.5
const ceil = Math.ceil(num)
const floor = Math.floor(num)
console.log(`ceiling of ${num}: ${ceil}; floor of ${num}: ${floor}`)

/* Parsing numbers */
const val = "123.45abc"
const intval = parseInt(val)
const floatval = parseFloat(val)
console.log(`string: ${val}; int version: ${intval}; float version: ${floatval}`)