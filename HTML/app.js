// var
// let 
// const

// dynamically types or loosely typed

// console.log(n1);
// let n1 = 10;



const arr = [1, 2, 3, 4, 5];
// arr = [1, 3, 4,5] this will  give error 
// console.log(arr);

// arr.push(23);
// console.log(arr);

// console.log("For loop");
// for (let i = 0; i < arr.length; i++) {
//     console.log(arr[i]);
// }

//  for each loop
// console.log("For each loop");
// arr.forEach((elem) =>{
//     console.log(elem);
// })


// function in javsscript

function showMsg(num1) {
    // console.log('Hello world ', num1);
    num1();
}

//  function as a parameter
function Hello(){
    console.log("I am hello");
}

showMsg(Hello);

// array destructing
let [a, b] = [10, 20];
console.log(a);
console.log(b);
console.log(c);

// rest parameter
const test = (...param) =>{
    console.log(param);
}

test(10, 20, 20);

// spread operator
const arr1 = [10, 20, 40];
const newArr1 = [...arr1];

console.log(newArr1);

// currying
const hello=() =>{
    console.log("Hello world");
}

const test1 = () =>{
    return hello;
}

// console.log(test1());
test1()();   // currying

// object in javascript
const studentObj = {
    name: "Gayatri",
    age: "20",
    address: {
        city: "pune"
    }
}
console.log(studentObj.address.city);

