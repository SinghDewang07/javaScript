// var let const

// Var is part of ES5
// let & const is the part of ES6 javascript

// Var let const are the container used to store data.

// a = 14;

// var a =1;

// let a = 12;

// const a = 34;


// Declaration & Initialization

let a;  // declare krna
a = 25;  // Initialization


// Problem with Var:
// 1. var b 25; => It's itself add in the window
// 2. var is always function scoped
// 3. app firse re-declare kr skte ho same name se and erro nhi aaye g



// Scope (Global, Block, Function)


var b = 12;   // Global Scope

function abcd() {
    var b = 25;   // Block Scope
}


let s = 24;

{
    s = 67;
}

console.log(s);