// 03_DataType_conversion.js

//  Falsy Values: false, 0, -0, 0n, "", null, undefined, NaN
//  Truthy Values: " ", [], {}, function(){}, "0"


let x = null
let y = undefined;
let z = "33avc";
let p = "";
let q = "    33  ";
let r = 33;
let s = "Jainam";

let a= Number(x); // converts null to 0
let b = Number(y); // converts undefined to NaN
let c = Number(z); // converts string to number
let d = Number(p); // converts empty string to 0
let e = Boolean(p); // converts empty string to false
let f = Boolean(q); // converts non-empty string to true
let g = Boolean(r); // converts number to true
let h = Boolean(s); // converts non-empty string to true
let i = Boolean(x); // converts null to false
let j = Number(p); // converts empty string to 0

console.log(a); // 0
console.log(b); // NaN
console.log(c); // NaN
console.log(d); // 0
console.log(e); // false
console.log(f); // true
console.log(g); // true
console.log(h); // true
console.log(i); // false
console.log(j); // 0
console.log(Boolean("0")); // true
console.log(Boolean(" ")); // spaces, also true (any non-empty string is true)
console.log("6" / "2"); // 3, strings are converted to numbers
console.log(2**4);
console.log(1+"3"); // "13", string concatenation
console.log("1" + 3); // "13", string concatenation
console.log("1"+2+2); // "122", string concatenation
console.log(2+2+"1"); // "41", string concatenation
console.log(true + true); // 2, true is converted to 1
console.log(+true); // 1, unary plus converts true to 1
console.log(+""); // 0, empty string is converted to 0
console.log(+null); // 0, null is converted to 0
console.log((123).toString());  // "123"
console.log(Number("123")); // 123, converts string to number
console.log(parseInt("123.45")); // 123, reads until it hits a non-digit character
console.log(parseFloat("123.45")); // 123.45
console.log(+"123"); // 123, unary plus converts string to number
console.log(!!"Hello"); // true, double negation converts string to boolean
console.log(!!0); // false, double negation converts number to boolean
console.log(undefined+1); // NaN, undefined is converted to NaN
console.log(null+1); // 1, null is converted to 0
console.log("5" == 5); // true, string is converted to number
console.log("5" === 5); // false, strict equality does not perform type conversion
console.log([] == 0); // true, empty array is converted to 0
console.log([] == ""); // true, empty array is converted to empty string
console.log(null==undefined); // true, null and undefined are loosely equal
console.log([]==![]); // true, empty array is converted to false, ![] is true, so it becomes 0
console.log(1-false); // 1, false is converted to 0
console.log([] + []); // "", empty array is converted to empty string
console.log(" " == 0); // false, non-empty string is not equal to 0
console.log(Boolean([])); // false, empty array is falsy
console.log(Boolean({})); // true, non-empty object is true


