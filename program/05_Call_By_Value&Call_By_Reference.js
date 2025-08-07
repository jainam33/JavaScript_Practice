// 05_Call_By_Value&Call_By_Reference.js

// The Value types are stored on the stack and reference types are stored on the heap
// Call by Reference(for Non - Primitive Data Types: Object, Array, function, dates, custom types), reference means memory address

let num = 10;
function modifyPrimitive(val) {
    val = 20; // Modifies the local copy, not the original num
    console.log("Inside function:", val); // Output: Inside function: 20
}
modifyPrimitive(num);
console.log("Outside function:", num); // Output: Outside function: 10


let person = { name: "Alice", age: 30 };
function modifyObject(obj) {
    obj.age = 31; // Modifies the original object through the shared reference
    console.log("Inside function:", obj.age); // Output: Inside function: 31
}
modifyObject(person);
console.log("Outside function:", person.age); // Output: Outside function: 31


console.log('---custom data types---');
console.log(typeof new Object() === typeof new Array()); //true as it’s an object
console.log(typeof new Object() === typeof new Date()); //true
console.log(typeof new Array() === typeof new Date()); //true


console.log("comparing value type");
let num1 = 10;
let num2 = num1;
console.log(num1 === num2); // true, as both are equal
num2 = 10;
console.log(num1 === num2); // true, as both are still equal
num1 = 30;
console.log(num1 === num2); // false, as num1 has changed to 30


console.log("comparing reference type");
const array1 = [10];
const array2 = [10];
console.log(array1 === array2); // false
console.log(array1 === [10]); // false
const array11 = array1;
console.log(array1 === array11); // true
console.log(array1 === array1); // true


console.log('---Unboxes the primitive types---');
var number = 100;
number.strValue = "Hundred in words";
console.log(number.strValue); // undefined, as primitive types do not have properties


console.log('---Primitive types have a reference type wrapper---');
var number = 5; // holds a primitive value of 5
var numberObj = new Number(5); // holds a reference value of 5
console.log('(number == numberObj) = ' + (number == numberObj));
console.log('(number === numberObj) = ' + (number === numberObj));
console.log('typeof number = ' + typeof number);
console.log('typeof numberObj = ' + typeof numberObj);
console.log('(typeof number === typeof numberObj) = ' + (typeof number === typeof numberObj));


console.log('---Primitive types are passed by value---');
var fname = 'Shagufta';
var lname = 'Angel';
var human = {
    firstName: fname,
    lastName: lname,
    toString: function humanToString() {
        return this.firstName + " " + this.lastName
    }
};
console.log(human);
console.log('Changing the last name to Doe');
lname = 'Doe';
console.log(human)


console.log('---JavaScript Objects---');
let fruit = { name: 'Mango' }
let fruitJuice = { name: 'Mango' }
console.log(fruit === fruitJuice) // return false
let anotherFruit = fruit;
console.log(anotherFruit === fruit)//return true
fruit.name = 'apple'
console.log(anotherFruit)// {name: ‘apple’}


console.log('---JavaScript Objects, reference types---');
function printStudentDetails(student) {
    console.log('<strong>' + student.name + '</strong>');
    for (var i in marks) {
        console.log('<strong>' + marks[i].subject + '</strong>' + ' : ' + marks[i].score);
    }
    console.log('--------------------------');
}
var marks = [
    { subject: 'JavaScript', score: 5.50 },
    { subject: 'OOP', score: 5.00 },
    { subject: 'Java', score: 6.00 },
    { subject: 'C#', score: 4.00 }];
var student = { name: 'Maria Anthony', marks: marks };
printStudentDetails(student);
marks[2].score = 5.50;
printStudentDetails(student);


console.log('---JavaScript Objects, JavaScript passing objects as arguments---');
const originMarks = 80;
const OriginStudent = { name: 'Angel' };
const changeTheDetails = (marks, obj) => {
    marks = 95;
    obj.name = 'John';
};
changeTheDetails(originMarks, OriginStudent);
console.log(originMarks); // Will output 80 since integers are passed by value.
console.log(OriginStudent.name); // Will output 'John' since objects are passed by reference and are therefore mutable.


console.log('---JavaScript Objects, JavaScript Pass by Reference---');
function callByReference(object) {
    object.name = 'Kathy';
    console.log(object);
}
var obj = { name: 'JavaScript' };
console.log(obj); //{ name: 'JavaScript' };
callByReference(obj); //{ name: 'Kathy' };
console.log(obj); //{ name: 'Kathy' };

console.log('---JavaScript Objects, object cloning by shared object---');
var angel = { name: 'Angel', age: 20 };
var maria = angel;
maria.name = 'Maria';
console.log('maria object: ', maria);
console.log('angel object: ', angel);

console.log('---JavaScript Objects, object cloning by cloned objects---');
var angel = { name: 'Angel', age: 20 };
var maria = JSON.parse(JSON.stringify(angel));
maria.name = 'Maria';
console.log('maria object: ', maria);
console.log('angel object: ', angel);