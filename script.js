// JavaScript Assignment #3
// Operators & Expressions

// Step 2: Arithmetic Operators

let a = 20;
let b = 5;

console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
console.log("Modulus:", a % b);

// Step 3: Assignment Operators

let num = 10;

console.log("Initial Value:", num);

num += 5;
console.log("After += :", num);

num -= 3;
console.log("After -= :", num);

num *= 2;
console.log("After *= :", num);

num /= 4;
console.log("After /= :", num);

// Step 4: Comparison Operators

let x = 20;
let y = 10;

console.log("Equal:", x == y);
console.log("Strict Equal:", x === y);
console.log("Not Equal:", x != y);
console.log("Greater Than:", x > y);
console.log("Less Than:", x < y);
console.log("Greater Than or Equal:", x >= y);
console.log("Less Than or Equal:", x <= y);

// Step 5: Expressions

// Total Price
let price = 100;
let quantity = 3;

let totalPrice = price * quantity;

console.log("Total Price:", totalPrice);

// Final Score
let marks1 = 80;
let marks2 = 75;
let marks3 = 90;

let finalScore = marks1 + marks2 + marks3;

console.log("Final Score:", finalScore);

// Step 6: Practice Task

let number = 10;
let string = "10";

console.log("Using == :", string == number);
console.log("Using === :", string === number);

// Observation:
// == compares values after type conversion if needed.
// === compares both value and data type.
// Therefore == returns true and === returns false.
