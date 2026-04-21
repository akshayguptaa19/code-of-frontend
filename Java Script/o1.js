// let student={
//     fullname: "Akshay",
//     marks:92,
//     printmarks: ()=>{
//         console.log("marks=",this.marks);
//     },
// };

// let employee = {
//     calctax(){
//         console.log("tax rate is 10%");
//     }
// };

// let employee1={
//     salary:100000,
// };

// let employee2={
//     salary:50000,
// };
// let employee3={
//     salary:30000,
//     calctax(){
//         console.log("tax rate is 15%");
//     }
// };


// employee1.__proto__=employee;
// console.log(employee1.calctax());

// employee2.__proto__=employee;
// console.log(employee2.calctax());

// employee3.__proto__=employee;
// console.log(employee3.calctax());


//Prototype in JS

// JS objects have a special property  called prototype.
// A js object is an entity having state and bechaviour (properties and method).
// We can set prototype using "__proto__"
// prototype is also an object


// Constructor function
// A  constructor func is a regular func used with the new keyword to create multiple objects with similar structure.

function person(name,yearOfBirth,occupation){
    this.name = name;
    this.yearOfBirth = yearOfBirth;
    this.occupation = occupation;
    this.calculatage = function(){
        let currentYear = new Date().getFullYear();
        return currentYear - this.yearOfBirth;
    }
}

//New Operator
//creates an empty object
//'this' variable points to the newly created object.
// It return the Object from the function constructor

// prototypes in js

// To provide inheritance js has a prototype property and to that property you can add methods and eproperties which you want 
// to  be inherited by other objects.

// inheritance means when one object gets access to properties of another object.


person.prototype.city='London';
//creating objects
const akshay = new person("Akshay",2006,"Student");
const john = new person("john",1995,"Doctor");
const merry = new person("merry",2005,"engineer");
console.log(akshay.calculatage());
console.log(akshay.city);


// prototype chaining

// prototype chaining is the process js uses to look up properties and methods when they are not found on the object itself.

//each object has an internal link called [[Prototype]] (accessible via __proto__ in many browser).

//If a property or method isn't on the object, js look up the chain until it finds it on reaches null.


class car{
    start(){
        console.log("Car has started");
    }
    stop(){
        console.log("car has stopped");
    }
    carbrand(brand){
        this.brand = brand;
    }
    carmodel(model){
        this.model = model;
    }
    carprice(price){
        this.price = price;
    }

}

//creating object
let car1 = new car();
car1.carbrand("Toyota");
car1.carmodel("Fortuner legender");
car1.carprice("50 lakh");

let car2 = new car();
car2.carbrand("Mahindra");
car2.carmodel("Scorpio S11 Classic")
car2.carprice("24 lakh");