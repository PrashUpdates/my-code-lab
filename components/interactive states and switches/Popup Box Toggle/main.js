let popUpBtn = document.getElementById("popup-btn");
let popDiv = document.querySelector(".pop-div");

popUpBtn.addEventListener("click", function() {
  if (!popDiv.classList.contains("active")) {
    popDiv.classList.add("active")
  } else {
    popDiv.classList.remove("active")
  }

})

let Cbtn = document.getElementById("cancel-btn");
let Dbtn = document.getElementById("delete-btn");

Cbtn.addEventListener("click", function() {
  popDiv.classList.remove("active")
})

Dbtn.addEventListener("click",function(){
  popDiv.classList.remove("active")
  popUpBtn.innerHTML = `<ion-icon name="checkmark-sharp"></ion-icon> Deleted`
  popUpBtn.disabled = true;  
})
