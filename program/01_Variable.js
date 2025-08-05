const accountId= 12345;
let accountName = "John Doe";
accoubtCity = "New York";
let accountBalance = 1000.50;
var accountStatus = true;
let userEmail = "jainmbhavsar33@gmail.com"
var userPassword = "password123";
let accountType;

console.log(`Account ID: ${accountId}`);
console.table([accountName]);
console.table({"Account City": accoubtCity, "Account Balance": accountBalance, "Account Status": accountStatus, "User Email": userEmail, "User Password": userPassword, "Account Type": accountType});


// var
var name = "John";
var name = "Doe"; // ✅ Allowed
name = "Mike";    // ✅ Allowed

// let
let age = 30;
// let age = 35; // ❌ SyntaxError can't be redeclared in the same scope
age = 31;         // ✅ Allowed

// const
const city = "London";
// const city = "Paris"; // ❌ SyntaxError
// city = "Delhi";       // ❌ TypeError

// lent & const Redeclaration in different scopes is allowed
let fname = "John";
if (true) {
    let fname = "Doe"; // ✅ Allowed — different block scope
    console.log("Inside block:", fname); // Output: "Doe"
}
console.log("Outside block:", fname); // Output: "John"

// const only prevents reassignment of the variable reference, not the contents (for objects/arrays)
const user = {name: "Alice"};
user.name = "Jainam"; // ✅ Allowed

// var - can be declared without initialization
var a;
console.log(a); // undefined

// let - can also be declared without initialization
let b;
console.log(b); // undefined

// const - ✅ MUST be initialized at the time of declaration
// const c;       // ❌ SyntaxError: Missing initializer
const c = 10;
console.log(c); // 10

// Hoisting: Both let and const are hoisted but kept in a temporal dead zone from the start of the block until the line where they're declared.
console.log(x); // undefined (not error)
var x = 5;
// console.log(y); // ❌ ReferenceError
let y = 10;
// console.log(z); // ❌ ReferenceError
const z = 20;