
let form1 = document.querySelector(".form");
let addinput1 = document.querySelector("#input");
let list1 = document.querySelector("#list");
let task1 = document.getElementById("cart");
form1.addEventListener("submit", (e) => {
    e.preventDefault();
    let tasktext = addinput1.value.trim();
    if (tasktext == "") {
        alert("Please enter a task");e
        return;
    }
    let div = document.createElement("div")
    div.textContent = tasktext;
    task1.appendChild(div);
});
