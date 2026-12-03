let taskInput = document.getElementById("task-input");
let addBtn = document.getElementById("add-btn");
let taskList = document.getElementById("task-list");

addBtn.addEventListener("click",function(){
  if (taskInput.value !== ""){
    
    let li = document.createElement("li");
    
    li.textContent = taskInput.value;
    taskList.appendChild(li);
    taskInput.value = "";
  }
})