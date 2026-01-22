const name = "Shubham Sharma";
const greeting = "Good Morning";

// Concatenation
console.log("Hello " + name + ", " + greeting);
// But in mode modern way we use template literals (Template Strings), We do not use this concatenation method now a days

// A term called string interpolation is used to refer to the process of embedding expressions within string literals.
console.log(`Hello ${name}, ${greeting}`); // Using Template Literals

// String Properties and Methods
const gameName = new String("GTA V"); // String Object
const name_2  = "Shubham Sharma"; // Behind this scene this is also a string object, but no differnece in usage
console.log("Accessing char at index 0-> ",gameName[0]);

const url = "https://hitesh.com/hitesh%20choudhary"

console.log(url.replace('%20', '-'))

console.log("True or False -> ",url.includes('sundar'))
console.log("->>>>>",url);

console.log(gameName.split('-'));