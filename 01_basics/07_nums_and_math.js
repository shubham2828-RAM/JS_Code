const score = 400;
console.log("Score:", score);

const number = new Number(23);
console.log("Number Object:", number);
console.log(number.toString().length); // Converts number to string and then checks length
console.log(number.toFixed(2)); // Method of Number object to format number to 2 decimal places

const otherNumber = 34.56789;
console.log(otherNumber.toPrecision(4)); // Formats number to specified precision

const newOtherNumber = 100000;
console.log(newOtherNumber, "and type of -> ", typeof newOtherNumber);
const formatedNumber = newOtherNumber.toLocaleString('en-IN');
console.log("-> ",typeof formatedNumber);
console.log(newOtherNumber.toLocaleString('en-IN')); // Formats number according to locale (Indian in this case)


// Math Object
console.log(Math);
console.log(Math.floor(4.9),"Rounds down"); // Rounds down
console.log(Math.ceil(4.2),"Rounds up");  // Rounds up
console.log(Math.round(4.5),"Rounds to nearest integer"); // Rounds to nearest integer

console.log(Math.max(1, 3, 5, 7, 9, 2, 4, 6, 8, 0),"Finds maximum"); // Finds maximum
console.log(Math.min(1, 3, 5, 7, 9, 2, 4, 6, 8, 0),"Finds minimum"); // Finds minimum

console.log((Math.random().toFixed(2))*10 +1); // Generates random number between 0 and 1

const min = 10
const max = 20

console.log(Math.floor(Math.random() * (max - min + 1)) + min)