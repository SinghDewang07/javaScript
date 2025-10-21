// for loops => start end change

for(let i = 1 ;i <=10 ;i++){
    console.log(i)
}


// while loops => end
let i = 0
while(i<10){
    console.log(i)
    i++
}



// Question 1. Print the ven number between 1 to 20 using the for loop

console.log("____________________________")
let num = 1;
for(let n = 1 ; n<=20 ;n++){
    if(n%2 === 0){
        console.log(n)
    }
}


// Question 2. Print the odd number between 1 to 15 using the while loop
console.log("____________________________")

let n =1
while(n <=15){
    if(n%2 === 1){
        console.log(n)
    }
    n++

}


// Question 3 : print the multiplication of the 5


console.log("___________________")
let table = 1
while(table <=10){
    console.log(table+" X " + " 5 " + " = "+ table*5)
    table++;
}


// Question 4: Print the sum of the number between 1 to 100 using a loop

console.log("________________________")
let sum = null
for(let i  = 1 ;i <=100;i++){
    sum+=i;
}
console.log(sum)



// Question 5: Print all the number betweeen 1 to 50 which are divisible by 3

for(let i = 1; i<=50;i++){
    if(i%3 === 0){
        console.log(i)
    }
    i++;
}


// Question 6: Take the input from the user and print all the number between  1 to that input is number is even or odd

//  Question 7: Print all the number that are divisble by 3 and 5 from 1 to 100


// Number divisible by 3 are = 3 6 9 12 15 18 21 24 27 30 33 36 39 42 45 48 51 54 57 60 63 66 69 72 75 78 81 84 87 90 93 96 99
// Number divisible by 5  are = 5 10 15 20 25 30 35  40 45 50 55 60 65 70 75 80 85 90 95 100



console.log("The number divisble by both 3 and 5 between 1 to 100 are : ")
let count = null;
for(let o = 1; o<= 100 ;o++){
    if(o%3 === 0 && o%5 === 0){
        count++
        console.log(o)
    }
}
console.log("the total number are : " + count)



console.log("__________________")
if(3%3 === '0'){
    console.log("true")
}
else{
    console.log("false")
}


