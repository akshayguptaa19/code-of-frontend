let button = document.querySelector("button");

let div1 = document.querySelector(".box2");
div1.mouseover = function() {
    div1.style.backgroundColor = "red";
}

// let btn = document.getElementById("btn");
// btn.onclick = function(){
//     alert("Clicked");
// };

let button1 = document.querySelector("#btn");
button1.addEventListener("click",()=>{
    console.log("Button is clicked")
});


//to change the text color
let paragraph = document.querySelector(".para");
paragraph.addEventListener("mouseover",()=>{
    paragraph.style.color = "red";
})


let body = document.querySelector("body");
let toggle1 = document.querySelector(".toggle");

let toggle2 = document.querySelector(".toggle2");


toggle1.addEventListener("click",()=>{
    body.setAttribute("class","dark");
})

toggle2.addEventListener("click",()=>{
    body.setAttribute("class","light");
})


let mode = document.querySelector(".mode");
mode.addEventListener("click",()=>{
    body.getAttribute("class") == "light" ? body.setAttribute("class","dark") : body.setAttribute("class","light")
})


// blur and focus
let password = document.querySelector("password");
let message = document.querySelector("message");

password.addEventListener("focus",()=>{
    password.style.backgroundColor="orange";
    message.style.display = "black";
});

password.addEventListener("blur",()=>{
    password.style.backgroundColor = "";
    message.style.display = "none";
})

 