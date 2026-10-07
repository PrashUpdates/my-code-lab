let dark = document.querySelector("#dark-mode");
let button = document.querySelector("#btn");


button.addEventListener("click",function(){

  if(dark.classList.contains("active")){
    dark.classList.remove("active");
    
    button.style.background = "white";
    button.style.border = "3px solid #ddd";
    button.style.color = "black";
  }else{
    dark.classList.add("active");
    
    button.style.background = "#333";
    button.style.border = "3px solid #555";
    button.style.color = "#999";
  }
})