// 02_DataType.js
"use strict"; // treat all js code as newer ECMAScript version
// alert(3+3); // we are using node.js not browser
// console.log(3+3) console.log("Hello World!");

/* Primitive Data Types in JavaScript
number
string
BigInt
Boolean
Symbol
Object
undefined // let x; => Here value is not assigned , reserved as a default data type
null // let y = null; => Here, Intentional absence of value, reference to a non-existing object

Non - Primitive(Reference) Data Types
Object: key-value pairs
Array:  ordered list of values
function: a block of code designed to perform a particular task
date: Date and time function
RegExp: Regular Expression
Map: Key-value pairs with any key types
Set: Unique collection of values */

// typeof is an operator, not a function
console.log(typeof null); // object
console.log(typeof undefined); // undefined
console.log(typeof Date); // function
console.log(typeof []); // object
console.log(Array.isArray([])); // true
console.log(typeof NaN); // represent something that isn’t a valid number though it is of type number
console.log(typeof Infinity); // number
console.log(typeof undefined); // "undefined"
console.log(typeof 0); // "number"
console.log(typeof 10n); // "bigint"
console.log(typeof true); // "boolean"
console.log(typeof "foo"); // "string"
console.log(typeof Symbol("id")); // "symbol"
console.log(typeof Math); // "object"
console.log(typeof alert); // "function"
console.log(0 / 0);               // NaN
console.log(Math.sqrt(-1));       // NaN (imaginary number)
console.log(parseFloat("123abc")); // 123, reads until it hits a non-digit character
console.log(parseFloat("abc123")); // NaN, starts with non-digit character
console.log(Number(undefined));   // NaN
console.log(NaN === NaN);       // ❌ false, NaN is the only value in JavaScript that is not equal to itself
console.log(NaN == NaN);        // ❌ false
console.log(Object.is(NaN, NaN)); // ✅ true
console.log("abc" - 10);          // NaN (invalid arithmetic)
console.log(isNaN("Hello"));     // true
console.log(isNaN("3"));    // false, "3" is a valid number
console.log(Number.isNaN("3"));    // false
console.log(Number.isNaN("hello"));    // false ✅
console.log(Number.isNaN(NaN));        // true
console.log(Number.isNaN(undefined));  // false, Number.isNaN() checks if the value is NaN and also ensures that the value is of type number
console.log(isNaN(undefined));     // true, isNaN() converts the argument to a number, so it returns true for undefined, null, and other non-numeric values
console.log(NaN + 1); // NaN
console.log(3 * NaN); // NaN
console.log("not a number" / 2 - 1); // NaN
console.log(NaN ** 0); // 1

function safeDivide(a, b) {
    let result = a / b;
    if (Number.isNaN(result)) {
        return "Invalid division";
    }
    return result;
}
console.log(safeDivide(10, 0));     // Infinity
console.log(safeDivide("abc", 5));  // "Invalid division"

let str = "string";
let phrase = `can embed another ${str}`;
console.log(phrase); // allow us to embed variables and expressions into a string

let age = 100;
age = undefined; // change the value to undefined
console.log(age); // "undefined"

let sname = "Ilya";
console.log(`hello ${1}`); // hello 1
console.log(`hello ${"sname"}`); // hello sname
console.log(`hello ${sname}`); // hello Ilya
