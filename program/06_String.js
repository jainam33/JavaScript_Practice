// 06_String.js
// str.length is a numeric property, not a function

let str = "Hello";
let substring = new String("jainam"); // treated as object

str[0] = 'h'; // error, string are immutable
console.log(str[0]); // doesn't work
substring[0] = 'J'; // error, string are immutable
console.log(str1.at(-1)); // square brackets always return undefined for negative indexes
console.log(str.at(-6)); // undefined, as there are not enough characters
console.log(`${str}, my name is ${substring}`);
console.log(substring.length); // 5
console.log(substring.toUpperCase()); // JAINAM
console.log(substring.charAt(4));
console.log(substring.indexOf("a")); // 1
console.log(substring.lastIndexOf("a")); // 3
// substring vs slice vs split
// replace, include, concat, trim, convert


function sum(a, b) {
    return a + b;
}
console.log(`1 + 2 = ${sum(1, 2)}.`); // 1 + 2 = 3.

let guestList = `Guests:
 * John
 * \tPete
 * Mary
`;
console.log(guestList); // a list of guests, multiple lines
console.log('I\'m the Walrus!'); // I'm the Walrus!

let str1 = 'Widget with id';
console.log(str1.indexOf('Widget')); // 0, because 'Widget' is found at the beginning
console.log(str1.indexOf('widget')); // -1, not found, the search is case-sensitive
console.log(str1.indexOf("id")); // 1, "id" is found at the position 1 (..idget with id)
console.log(str1.indexOf('id', 2)) // The optional second parameter allows us to start searching from a given position
