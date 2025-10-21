// what is function why is fucntion and why we create the function ?

// function dance(d){                         = > this is called fucntion declaration
// console.log(`mai dance ${d} barr kru g`)
// }

// dance(6);




// let val  = function(){                     =>  This is called fucntion expression 
//     console.log("Zhehehehhehehe")
// };


// function declaration 

// =====================================================================================================

function sum(){
    // This is called function declaration
}

let fun = function(){
    // This is called function expression
}


// fat arrow function 
let fuc = () => {
      // This is called the fat arrow function
};



// =====================================================================================================


// Difference between argument and parameters

function add(value1, value2){           // Now here value1 and value 2 are called the parameters
    console.log(value1+value2);
}


add(10,122);                 // Now here value1, value2 are called the arguments




// Default, rest and spread parameters

function adding(v1 = 0 , v2 = 0){                  // Now here we can provide the defaut value v1 and v2.
        console.log(v1 + v2)
}




function add(...value){                   // This is called rest operator(... function ke parameter 
                                            // space me lge to vo rest operator hai)
    console.log(value)
}




function add(a,b,c,d,...val){
    console.log(a,b,c,d,val);
}


add(1,2,3,4,5,6,7,8,9,10);



// ++++++++++++++++++++++++++=====================================+++++++++++++++++++++++


// return => jaha se aaye ho vhi daal du g
function fnc(a){
    return 12+a;
}

let abc  = fnc(10)
console.log(abc)





// first class function => function ko value ke tarah treat krna is called first class function

    function abcde(val){
        val()
    }

    abcde(function () {
        console.log("hey")
    });




//  Higher Order Function => Higher Order Function are the function that return or accept the function in their parameters

function abcd(){
    return function(){
        console.log("heyeyye")

    }
}

// abcd()();



//  =================================  PURE vs IMPURE Function =================================

//  Pure Function: => function which don't the change the outer value is called pure function

function abcd(){
    console.log("heheheheh")
}

//  Impure Function => Function which change the outer values is called the impure fucntion
let ah = 1
function hue(){
    ah++
}

hue();

console.log(ah)




//  Closure Function => function which return the one another  function and that always use the variable of parent function 

function abcdf(){
    let a  = 12
    return function(){
        console.log(a)
    }
}

abcdf()();



//  Lexical Scoping => Lexical Scoping is defiend as the scoping in which you can use the varibal ein that function only

function z(){
    let z  = 9
    function y(){
        let y = 8 
        function x(){
            let x = 8
        }
    }
}


// (IIFE)Immediately Invoked Function Expressions

(function(){
    console.log("jhdhkskda")
})();


// Hoisting difference betweeen declaration & expression


abc()


function abc(){
    console.log("hello this is function declaration")
}

let abc = function(){
    console.log("This is called function expression")
}