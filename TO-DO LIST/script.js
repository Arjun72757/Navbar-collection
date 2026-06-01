const input = document.querySelector(".textinput");
const addBtn = document.querySelector(".addtask");
const clearBtn = document.querySelector(".clr");
const ul = document.querySelector("ul");

addBtn.addEventListener("click", function () {
    const task = input.value.trim();

    if (task === "") {
        alert("Please enter a task");
        return;
    }
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = task;
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", function () {
        li.remove();
    });
    li.appendChild(span);
    li.appendChild(removeBtn);
    ul.appendChild(li);
    input.value = "";
});
clearBtn.addEventListener("click", function () {
    ul.innerHTML = "";
});


