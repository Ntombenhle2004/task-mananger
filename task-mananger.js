// console.log("welcome to Task-mananger❤️");

// let foods = ["pazza", "pie", "vetkoek"];
// console.log(foods[1]);

// let nextId = 1;

// foods.forEach((food) => {
//   console.log(food);
// });

// for (food of foods) {
//   console.log(food);
// }

// function sayHi(name) {
//   console.log('Hi' + name);
// }
// sayHi(' Msizi');



const { create } = require('domain');
let process = require('process'); //importing node module
let nextId = 1;


console.log(process.argv);

console.log("Action", process.argv[3]);

