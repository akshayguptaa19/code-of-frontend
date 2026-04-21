function addComment() {
    let input = document.getElementById("commentInput");
    let text = input.value;

    if (text === "") return;

    let commentDiv = createComment(text);
    document.getElementById("commentList").appendChild(commentDiv);

    input.value = "";
}

function createComment(text) {
    let div = document.createElement("div");
    div.className = "comment";

    let likeCount = 0;

    div.innerHTML = `
        <p>${text}</p>
        <div class="actions">
            <button onclick="like(this)">Like (<span>0</span>)</button>
            <button onclick="reply(this)">Reply</button>
            <button onclick="edit(this)">Edit</button>
            <button onclick="del(this)">Delete</button>
        </div>
        <div class="ai-suggest">
            <small>Suggestions:</small>
            <button onclick="useSuggestion(this)">thanks for sharing</button>
            <button onclick="useSuggestion(this)">Can you explain more</button>
            <button onclick="useSuggestion(this)">I agree with you</button>
        </div>
        <div class="reply-section"></div>
    `;

    return div;
}

function like(btn) {
    let span = btn.querySelector("span");
    let count = parseInt(span.innerText);
    span.innerText = count + 1;
}

function reply(btn) {
    let text = prompt("Enter reply:");
    if (!text) return;

    let replyDiv = document.createElement("div");
    replyDiv.className = "reply";
    replyDiv.innerHTML = `
        <p>${text}</p>
        <button onclick="edit(this)">Edit</button>
        <button onclick="del(this)">Delete</button>
    `;

    btn.parentElement.parentElement.querySelector(".reply-section").appendChild(replyDiv);
}

function edit(btn) {
    let p = btn.parentElement.parentElement.querySelector("p");
    let newText = prompt("Edit text:", p.innerText);
    if (newText) p.innerText = newText;
}

function del(btn) {
    let div = btn.parentElement.parentElement;
    div.remove();
}

function useSuggestion(btn) {
    document.getElementById("commentInput").value = btn.innerText;
}