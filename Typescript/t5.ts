export{}
let name: String="john";
console.log(name)
let age :number=20;
console.log(age);
let ispass :boolean=true;
console.log(ispass);
let bignum:bigint=1234567898989n;
console.log(bignum);
let notassigned:undefined=undefined;
console.log(notassigned);

// special type:any
let value:any=10;
value="hello";
value=true;
console.log(value);

//unknow

let personname:unknown="merry";
if (typeof personname==="string"){
    console.log(personname.toUpperCase());
}

function throwError(message: string):never {
    throw new Error(message);
}

function infiniteLoop(): never{
    while(true){
        console.log("Running...");
    }
}

throwError("Faaaaaaaa");
infiniteLoop();

// let fruits:string[]=["apple","mango","orange"];
// console.log(fruits);
// console.log(fruits.length);
// //creating object

// let student:{name:string,marks:number,branch:string}


//-> typescript annotations in typescript are used to explicity specify the type of a variable , function parameter, or object 
