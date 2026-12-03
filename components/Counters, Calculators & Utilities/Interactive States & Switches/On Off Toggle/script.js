let button = document.getElementById("btn");
let info = document.getElementById("text");
let Clicked = true;

button.addEventListener("click", function(){
  if (Clicked === true){
    button.textContent = "OFF"
    button.style.backgroundColor = "Hotpink"
    info.textContent = "Click again to turn on"
    info.style.background = "red"
    Clicked = false
  }else{
    button.textContent = "ON"
    button.style.backgroundColor = "yellowgreen"
    info.textContent = ""
    info.style.background = "transparent"
    Clicked = true
  }
});