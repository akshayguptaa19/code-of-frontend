//inheritance in js

const { jsx } = require("react/jsx-runtime")

//inherirance allows a class to inherit properties and method parent class properties/method
// Syntax
// super.parentMethod(args);

// class person{
//     constructor(name){
//         this.name = name;
//         this.gender = "gender";
//         this.species = "Homo sapiens";
//     }
//     eat(){
//         console.log("person eat");
//     }
//     sleep(){
//         console.log("person sleep");
//     }
// }

// class engineer extends person{
//     constructor(name,gender,branch){
//         super(name,gender);
//         this.branch =branch;
//     }
//     Work(){
//         console.log("solve problems, build something!");
//     }   
// }

// class doctor extends person{
//     work(){
//         console.log("work hard");
//     }
//     sleep(){
//         console.log("don't sleep"); //method overriding
//     }
// }

// //creating objects


// let p1 = new person("john","male");
// let e1 = new engineer("Akshay","male","CSE");
// let d1 = new doctor();
// d1.sleep();




// let user={
//     login(){
//         console.log(this.name+"logged in");
//     }
// };

// //create a new object with user as a prototype

// let admin = Object.create(user);
// admin.name = "Akshay";
// admin.role = "Admin";
// admin.login();
// console.log(admin.role);


// console.log("hello");
// console.log("jack");
// console.log("hell all");

// //Asynchronous
// console.log("one");
// console.log("two");
// function hello(){
//     console.log("hello");
// }
// setTimeout(hello,5000);
// console.log("three");
// console.log("four");

// Asynchronous :- Allows tasks to run without blocking execution.
// improves performance and user experience
// used in APIs,timers, and data fetching
//in Asynchronous progranning some tasks run in the background and don't block the rest

//callbacks
// A callbacks is a function passed as an argument to another function


//callback
// function getdata(dataid){
//     setTimeout(()=>{
//         console.log("data",dataid);
//     },2000);
    
// }
// getdata(1); //All callbacks execute
//             // Start all -> waut -> all execute together

// getdata(2);
// getdata(3);


//*********callback hell **********
//fetching data one after another with delay
// function getdata(dataid,next){
//     setTimeout(()=>{
//         console.log("data ",dataid);
//         if(next) next(); // call next function only if it exist

//     },5000);
// }

// getdata(1,()=>{
//     getdata(2,()=>{
//         getdata(3,()=>{
//             getdata(4,()=>{
//                 getdata(5)
//             });
//         });
//     });
// });


// *******callback hell*******
//Nested callbacks create complex code structures.

//Nested callbacks stacked below one another 
//forming a pramid structure
//known as the 'pyramid of doom'
//difficult to read


// *** ----- Promises -----*****
// A promise is an object that represent future result of an asynchronous task


// ---Syntax
// let promise = new Promise((resolve,reject)=>{
//     //async work
// });

// .then() → success
// .catch() → error
// .finally() → always
// async/await → cleaner syntax



// function getpromise(){
//     return new Promise ((resolve,reject)=>{
//         console.log("I m a promise");
//         resolve("success");
//     });
// }
// let p1 = getpromise();
// p1.then((res)=>{
//     console.log("fullfilled",res);
// })
// .catch((err)=>{
//     console.log("rejected",err);
// });


// function getdata(dataid){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             if (dataid === 3){
//                 reject("error failed to fetch data" + dataid);
//             }
//             else{
//                 console.log("data",dataid);
//                 resolve();
//             }
//         },5000);
//     });
// }

// getdata(1)
// .then(() => getdata(2))
// .then(() => getdata(3).catch(err => {
//     console.log(err);  //handle error here
// }))
// .then(() => getdata(4))
// .then(() => getdata(5))
// .catch((error) => {
//     console.log("Final erro: ",error);
// });



// ------Async-Await

// -> async/await is a way to handle asynchronous code(like API calls, timers)

// async function fetchdata() {
//       // try each one individually and catch errors so it continuous
    
//        await getdata(1).catch(err =>  console.log(err));
//       await getdata(2).catch(err => console.log(err));
//       await getdata(3).catch(err => console.log(err));
//       await getdata(4).catch(err => console.log(err));
//       await getdata(5).catch(err => console.log(err));
//       console.log("All data feched successfully");
// }

// call the func to start 
// fetchdata();


// --------------------- try...catch and .catch() ----------------//

// Use try...catch when:
// -> You want to stop on the first error
// -> you have a simple sequence and want clean code.

// use .catch() on each await when:
// ->


//Q: In a weather forecasting application, demonstrate asynchronous execution using setTimeout(), Promises, and async/await
// to simulate fetching weather data, processing the data, and displaying the weather report

// function fetchWeatherData(city) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             const weatherData = {
//                 city: city,
//                 temperature: Math.floor(Math.random() * 30) + 1, 
//                 condition: "Sunny"
//             };
//             resolve(weatherData);
//         }, 2000); // Simulate network delay
//     });
// }

// async function displayWeatherReport(city) {
//     try {
//         console.log(`Fetching weather data for ${city}...`);
//         const data = await fetchWeatherData(city);
//         console.log(`Weather in ${data.city}: ${data.temperature}°C, ${data.condition}`);
//     } catch (error) {
//         console.error("Error fetching weather data:", error);
//     }
// }
// Call the function to display the weather report
// displayWeatherReport("New York");


// Q: In a ride booking application (like cab service), demonstrate asychronous execution using setTimeout(), Promises,
// and asyn/await to simulate driver search, ride confirmation, and  trip completion

// function searchDriver() {
//     return new Promise((resolve)=>{
//         console.log("Searching for driver");

//         setTimeout(()=>{
//             resolve("Driver found: Akshay");
//         },2000);
//     });
    
// }

// function confirmRide(driver){
//     return new Promise((resolve,reject)=>{
//         console.log("Sending request to the driver ..");

//         setTimeout(()=>{
//             let accepted = true;

//             if(accepted){
//                 resolve(`Ride confirm with ${driver}`);
//             }
//             else{
//                 reject("driver rejected the ride !");
//             }
//         },2000);
//     });
// }

// function startTrip(){
//     return new Promise((resolve)=>{
//         console.log("Trip started....");

//         setTimeout(()=>{
//             resolve("Trip completed successfully .... ");
//         },3000);
//     })
// }

// async function bookRide(){
//     try{
//         const driver = await searchDriver();
//         console.log(driver);

//         const ride = await confirmRide("Akshay");
//         console.log(ride);

//         const Trip = await startTrip();
//         console.log(Trip);

//         console.log("Thank you..........");
//     }
//     catch(error){
//         console.log(error);
//     }
// }
// bookRide();



// Microtasks Vs Macrotasks

// when JavaScript handles async operations, it doesn't run them immediately 


//macrotask and microtask
// console.log("Start");

// setTimeout(()=>{
//     console.log("Timeout"); //Microtask
// },0);

// Promise.resolve().then(()=>{
//     console.log("Promise"); //microtask
// })

// console.log("End");



// Scoop chain in js
// The Scope chain is used to resolve variable access
// It determines where  js looks for variables.


// ---- Closures in js
// A closure is a func that remembers and can access variables from its, outer scope even after the outer func has finished execution,


// q: -> create a func that simulates a user session tracker 


//user login Session
function createSession(username){
    let loginCount = 0; //private variable

    return function(){
        loginCount++;
        console.log(`User is ${username}, Login Count is ${loginCount}`);
    };
}

//We are calling 




// Dynamic import allow you to load a module at runtime (when needed) instead of loading everything at the beginning
// Normal import = loads modules at the start
// Dynamic 