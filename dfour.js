// console.log(window);
// console.log(document);
// console.dir(document); //provides object view

// let heading=document.getElementById("heading");
// console.log(heading);

// let boxes = document.getElementsByClassName("box");
// console.log(boxes);

// let htag = document.getElementsByTagName("h2");
// console.log(htag)

let heading1 = document.getElementById("heading");
console.log(heading1);

console.log(heading1.innerText);
console.log(heading1.innerHTML);
console.log(heading1.tagName);
console.log(heading1.textContent);

let element1 = document.createElement("h3");
element1.innerText = "This is heading 3";
heading1.append(element1);

let element2 = document.createElement("button");
element2.innerText = "Submit";

let body = document.querySelector("body");
body.append(element2);


let boxes = document.querySelectorAll(".box");
boxes[0].innerText = boxes[0].innerText - '0' + 1;
boxes[1].innerText = "20";
boxes[2].innerText = "30";

element2.style.backgroundColor = "Red";
element2.style.fontSize = "20px";

let array = ["iQOO","vivo","samsung"];
boxes.forEach((itemname,index)=>{
    itemname.innerText = array[index];
})
 

let element4 = document.createElement("h4");
element4.innerText = "This is my second lecture";
heading1.append(element4);

element4.remove();

let paragraph=document.querySelector(".para");
console.log(paragraph.getAttribute("class"));
// console.log(paragraph.setAttribute("class","npara"));
paragraph.classList.add("npara");

let element5 = document.querySelector("input");
console.log(element5.getAttribute("for"));
element5.setAttribute("placeholder","enter you name");
console.log(element5.getAttribute("for"));

let element6 = document.querySelector(".pi");
console.log(element6.getAttribute("pa"));
element6.setAttribute("pi","pa");

