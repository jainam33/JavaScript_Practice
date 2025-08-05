// 04_Comparisons.js
// js is dynamically typed language, so js automatically converts types when comparing values, this is called type coercion
// equality sign == means the equality test
// strict equality sign === means the strict equality test
// single one a = b means an assignment

// strings are compared letter - by - letter, lexicographical order
console.log('Z' > 'A'); // true
console.log('Glow' > 'Glee'); // true
console.log('Bee' > 'Be'); // true
console.log('a' > 'A'); // true, // A capital letter "A" is not equal to the lowercase "a".Which one is greater ? The lowercase "a".Why ? Because the lowercase character has a greater index in the internal encoding table JavaScript uses(Unicode)
console.log('01' == 1); // true, string '01' becomes a number 1
console.log(null == undefined); // true, null becomes 0, while undefined becomes NaN
console.log(true < 2); // true (true → 1)

let a = 0;
console.log(Boolean(a)); // false
let b = "0";
console.log(Boolean(b)); // true, any non empty string converted to true
console.log(a == b); // true
console.log(a === b); // false, strict equality does not perform type conversion

console.log(null > 0); // false
console.log(null == 0); // false, equality check don't do any conversion
console.log(null >= 0); // true, Comparison operator convert null to a number
console.log(undefined ==undefined); // true
console.log(undefined == 0); // false, NaN == number

console.log("apple" > "pineapple"); // false, "apple" is less than "pineapple" in lexicographical order
console.log("2" > "12"); // true, "2" is greater than "1" in lexicographical order
console.log(undefined == null); // true, both are loosely equal
console.log(undefined === null); // false, strict equality does not perform type conversion
console.log(null == "\n0\n"); // true, null is loosely equal to a string that converts to 0
console.log(null === +"\n0\n"); // false, +"\n0\n" → this becomes 0
console.log(Number("\n0\n") === 0);  // true (the string with newlines is trimmed and parsed as 0)

console.log(NaN == NaN); // false
console.log(Object.is(NaN, NaN)); // true (use Object.is)
console.log(undefined < 0); // false
console.log(null < 1); // true (null → 0)
console.log([] == false);    // true ( [] → "" → false )
console.log([0] == false);   // true ( [0] → "0" → 0 )
console.log([''] == false);  // true ( [''] → "" → false )
console.log([1] == true);    // true ( [1] → "1" → 1 )
console.log([1, 2] == true); // false ( [1, 2] → "1,2" → NaN )

let p = { x: 1 };
let q = { x: 1 };

console.log(p == q);   // false
console.log(p === q);  // false

let r = p;
console.log(p === r);  // true (same reference)

