// console.log("Running javascript");

// 1. Variable
// 2. Data Type

//  var
//  let
//  const

var a1 = 10; // older version of js
var a1 = "Hello"; // redeclaration is allowed in var
console.log(a1);
// redeclaration is allowed in var
var a1 = "Jayesh";
console.log(a1);

let age = 22; // ES6 version of js
console.log(age);
// redeclaration is not allowed in let
// reinitialization is allowed in let

var a1 = 50;
console.log(a1);

age = 30;
console.log(age);

const country = "India";

// country = "USA"; // reinitialization is not allowed in const
console.log(country);

//------------------------------------------------------
//Data Types in JS

//1. Primitives types
//String
let name = "Jayesh";
var name1 = "Jayesh";
//Number
let age1 = 22;
//Boolean
let isAdult = true;
//Undefined
let city;
//Null
let salary = null;
//Symbol
let id = Symbol("id");
//BigInt
let bigNumber = 1234567n;

console.log(typeof name1);

//2. Non-Primitives types
//Object;
//Array;
//Function;

let student = {
  name: "Jayesh",
  age: 22,
  city: "Ahmedabad",
  pin: 380015,
  rollNo: 123,
  fatherName: "Ramesh",
  motherName: "Sita",
};

//console.log(student.fatherName);

// Array
let marks = [90, 80, 70, 60, 50];
//length /indexes
console.log(marks[2]);
console.log(marks.length);