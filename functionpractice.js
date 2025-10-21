// Question 1 : What's is the difference between the function declaration and the function expression in terms of hoisting?



// This is called function declaration

hello()


function hello(){
    console.log("heheheh")
}


// This is called the function expression

// let hello = function(){
//     console.log("Hello")
// }




// Question 2 : Convert this function into the arrow function

// function multiply(a,b){
//     console.log(a*b)
// }


// This is called the fat arrow Function
let multiply=(a,b) =>{
    console.log(a*b)
}


multiply(2,3)