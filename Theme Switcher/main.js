let button = document.getElementById("btn");
let body = document.body;

button.addEventListener("click",function(){
  if (body.style.background == "black"){
    body.style.background = "white"
    button.style.color = "black"
    button.textContent = "Dark Mode"
    button.style.border = "3px solid #ddd"
  }else{
    body.style.background = "black"
    button.style.color = "white"
    button.textContent = "Light Mode"
    button.style.border = "3px solid #555"
  }
  
})