// if else else if
// switch case
// early return pattern


// if else control flow

if(12>13){
    console.log("True")
}
else{
    console.log("False")
}



// else if control flow 
if(2 > 3){
    console.log("true");
}
else if(3>4){
    console.log("true")
} 
else{
    console.log("heheheheh")
}


// switch control flow

switch(2){

    case 1: 
    console.log("true")
    break;

    case 2:
    console.log("true")
    break;

    case 3:
    console.log("True")
    break;

    default:

}



    // early return pattern


    function getval(val){
        if(val < 100) return 'a';
        else if (val < 76) return 'b';
        else if (val < 90) return 'c';
        else return 'z';
    }





    let v = (2>1)? "Yes u r true" : "No u r wrong"
    console.log(v)