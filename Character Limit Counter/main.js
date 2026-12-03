let tarea = document.getElementById("text-area");
let para = document.getElementById("paragraph");
let pColor = document.getElementById("para-color");
let notify = document.getElementById("noti");



tarea.addEventListener("input",function(){
  if(tarea.value.length <= 50){
    para.textContent = tarea.value.length;
    pColor.style.background = "#B9FF66";
    notify.style.display = "none";
  }else{
    para.textContent = tarea.value.length;
    pColor.style.background = "#FF7F7F"
    notify.style.display = "block"
  }
})
