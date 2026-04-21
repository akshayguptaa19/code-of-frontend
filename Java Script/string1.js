let name = "akshay";
let fruit = 'apple';
let subject = `science`;

console.log(`I am studying ${subject}`);
console.log(name.length);
let str1 = "Javascript";
let upstr= str1.toUpperCase();
console.log(upstr);

let str2 = "WELCOME";
let lwstr = str2.toLowerCase();

let str3 = "     hello how are you      ";
let tstr = str3.trim();

console.log(tstr);

let substring = str1.slice(2,4);
console.log(substring);

let str4 = "howhow";
let newstring = str4.replaceAll("h","c");

console.log(newstring);

let animal = "lion is king of jungle";
console.log(animal.charAt(1));


let a = prompt("Enter a name");
a = a.trim();

a = a.toLowerCase();
a = a.replaceAll(" ","_");
console.log(a);

