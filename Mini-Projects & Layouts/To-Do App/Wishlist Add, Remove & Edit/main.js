let taskInput = document.getElementById("task-input");
let addBtn = document.getElementById("add-btn");
let taskList = document.getElementById("task-list");

addBtn.addEventListener("click", function() {
  if (taskInput.value !== "") {

    let li = document.createElement("li");

    let taskSpan = document.createElement("span");
    taskSpan.textContent = taskInput.value;

    let edit = document.createElement("button");
    edit.classList.add("edit-btn");
    edit.innerHTML = `<ion-icon name="create"></ion-icon>`;

    let del = document.createElement("button");
    del.classList.add("delete-btn");
    del.innerHTML = `<ion-icon name="trash"></ion-icon>`;

    li.appendChild(taskSpan);
    li.appendChild(edit);
    li.appendChild(del);

    taskList.appendChild(li);
    taskInput.value = "";

    del.addEventListener("click", function() {
      li.remove();
    });

    edit.addEventListener("click", function() {
      let newText = prompt("Edit your task:", taskSpan.textContent);
      if (newText !== null && newText.trim() !== "") {
        taskSpan.textContent = newText;
      }
    });

  }
});

