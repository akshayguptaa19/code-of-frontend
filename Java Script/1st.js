// alert("Hello world");
// prompt("Enter your name: ");
// confirm("do you wish to procedd further");

console.log("Hello this akshay!");
var name  = "akshay";
console.log(name);

var name = "Akshay Gupta";
console.log(name);

const pi = 3.14;
console.log(pi);

console.log(typeof(pi));
console.log(typeof(name));

let a = BigInt(123);
console.log(a);

let b = null;
console.log(b);

// let num1=parseInt(prompt("Enter NUM1: "));
// let num2=parseInt(prompt("Enter num2: "));

// console.log(`Sum of ${num1} and ${num2} = ${num1+num2}`);

let fruit={
    fruitnames : 'apple',
    price: 200,
    stock: 12,
    isfresh: true
};

console.log(fruit);
console.log(fruit.price);
console.log(fruit.isfresh);


let students={
    Name: "Akshay Gupta",
    roll : 8,
    status: 'A',
}

console.log(students);
console.log(students.roll);
console.log(students.status);

let n1 = 20;
let n2 = 30;

let sum = n1+n2;
console.log("sum of ",n1 ,"and",n2, "is ",n1+n2);


let j=10;
let k = "10";

console.log("j == k",j==k);
console.log("j === k",j===k);

let a1 = 10;
let a2 = 5;

console.log("a1 > a2 && a1 == 10",a1>a2 && a1 == 10);
console.log(a1<a2 || a2 == 10);
console.log(a2 == 10 || a1 == 10);

if(a1 %2 == 0){

    console.log(a1, `is even`);
}
else{
    console.log(a1,`is Odd`);
}


// let marks = parseInt(prompt("Enter your marks: "));

// if(marks >= 86){
//     console.log("O grade");
// }
// else if(marks >= 73 && marks < 86){
//     console.log("A+");
// }

// else if(marks >=60 && marks < 73){
//     console.log("A");
// }
// else if(marks >= 50 && marks < 60){
//     console.log("B+");
// }
// else if(marks >=40 && marks < 50){
//     console.log("B");
// }
// else{
//     console.log("fail");
// }

// let day=parseInt(prompt("enter day(1-7: "));
// switch(day){
//     case 1:
//         console.log("Monday");
//         break;
    
//     case 2:
//         console.log("Tuesday");
//         break;
    
//     case 3:
//         console.log("Wednesday");
//         break;
    
//     case 4:
//         console.log("Thursday");
//         break;
//     case 5:
//         console.log("Friday");
//         break;
//     case 6:
//         console.log("Saturday");
//         break;
//     case 7:
//         console.log("Sunday");
//         break;
//     default: console.log("Invalid");

// }


// let sumq = 0;
// for(let i=1;i<6;i++){
//     sumq = sumq + i;
// }

// console.log("sumq = ",sumq);


// var i=1;
// do{
//     console.log(i);
//     i++;
// }
// while(i<=5);


for(let key in students){
    console.log("key = ",key,"values",students[key]);
}

let st = "akshay";

let count = 0;
for(let i of st){
    count++;
}
console.log("length = ",count);

function greeting(){
    console.log("Hello everyOne");
}
greeting();

const greet = ()=>{
    console.log("hello everyone");
}
greet();


function add(a,b){
    let sum = a+b;
    return  sum;
}
console.log(add(10,20));

const addition = (a,b)=>{
    let sum = a+b;
    return sum;
}

console.log(addition(50,500));


let even = ()=>{
    for(let i=1;i<=10;i++){
        if(i % 2 === 0){
            console.log(i);
        }
    }
}

even();

//call back function
function addd(a,b,callback){
    callback(a+b);
}
function display(callback){
    console.log("sum is ",callback);
}

addd(2,3,display);

let arrays=[8,'AKshay',9,'Akshay',10,'xyz'];
console.log(arrays);

console.log(arrays.length);
arrays.pop();

arrays.push(22,'today');
console.log(arrays);

let result = arrays.shift();
console.log(arrays);
console.log(result);

arrays.unshift(500,'Tommorrow');
console.log(arrays);

let arr = arrays.slice(1,3);
console.log(arr);

arrays.splice(2,3,'Akshay');
console.log(arrays);


let companies = ["Amazon","Flipkart","Uber","Microsoft"];
companies.pop();
companies.shift();
companies.splice(1,0,"Ola");

console.log(companies);

//find() method 
// return first element that matches condition
// stops after first  match

// let number = [1,2,3,4,5,6];
// number.forEach((num,index)=>{
//     console.log(index,num*2);
// });

//filter
let number2 = [33,44,55,66,77];
let evennumber = number2.filter((num)=>{
    return num%2 == 0;
})
console.log(evennumber);

//reduce
let number3 = [1,2,3,5,9];
let sumofarray=number3.reduce((num,sum)=>{
    return sum+num;
});
console.log(sumofarray);

let af = number2.find((num)=>{
    if(num%2 == 0){
        return num;
    }
})
console.log(af);


let number4 = [1,3,5,7,9];

let newarray = number4.map((num)=>{
    return num*2;
})
console.log(number4);
console.log(newarray);