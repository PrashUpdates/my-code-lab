let taskInput = document.getElementById("task-input");
let addBtn = document.getElementById("add-btn");
let taskList = document.getElementById("task-list");

addBtn.addEventListener("click",function(){
  if (taskInput.value !== ""){
    
    let li = document.createElement("li");
    let del = document.createElement("button");
    del.classList.add("delete-btn")
    del.innerHTML = `<ion-icon name="trash"></ion-icon>`;
    
    
    li.textContent = taskInput.value;
    taskList.appendChild(li);
    li.appendChild(del)
    taskInput.value = "";

    del.addEventListener("click",function(){
      li.remove()
  })
  }
  
})

