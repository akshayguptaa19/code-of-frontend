let x = 4;
let btn = document.querySelector(".add");
let parent  = document.querySelector(".parent");
btn.addEventListener("click",()=>{
    let div = document.createElement("div");
    div.setAttribute("class","child");
    div.innerHTML = `<h2>New Section ${x}</h2>`;
    let div2 = document.createElement("div");
    div2.setAttribute("class","content1")
    div2.innerHTML = `<h3>Content of Session ${x++}</h3>`;

    div.appendChild(div2);
    parent.appendChild(div);

});
