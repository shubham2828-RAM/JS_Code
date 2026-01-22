// Stack and Heap Memory in JavaScript

// Primitive Data Types are stored in Stack Memory
// Non-Primitive Data Types (Objects, Arrays) are stored in Heap Memory

// Example with Primitive Data Types
let user_1 = "shubham";

let user_2 = user_1;
console.log("Before updating");
console.log("user_1:", user_1);
console.log("user_2:", user_2);


user_2 = "hitesh";
console.log("After updating");
console.log("user_1:", user_1);
console.log("user_2:", user_2);

// Example with Non-Primitive Data Types
//Non-Primitive Data Types are stored in Heap Memory and their reference is stored in Stack Memory
let obj_1 = {
    name: "shubham",
    age: 21
};

let obj_2 = obj_1;
console.log("Before updating");
console.log("obj_1:", obj_1);
console.log("obj_2:", obj_2);

obj_2.age = 22;
console.log("After updating");
console.log("obj_1:", obj_1);
console.log("obj_2:", obj_2);

obj_2.name = "Navneet";
console.log("-> ",obj_1);
console.log("-> ",obj_2);

// To create a copy of an object instead of a reference, we can use Object.assign or spread operator
Object.assign(obj_1, {name: "Shubham"});

// In stack memory we got copy of value but in heap memory we got reference of the object.
