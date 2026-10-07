let Qbtn = document.querySelector(".Ques");
let flipIcon = document.querySelector(".flip-icon");
let Ans = document.querySelector(".Ans");


Qbtn.addEventListener("click",function(){
  if(Ans.classList.contains("active")){
    Ans.classList.remove("active");
    flipIcon.classList.remove("active");
    Qbtn.style.color = "#555"
  }else{
    Ans.classList.add("active");
    flipIcon.classList.add("active");
    Qbtn.style.color = "black";
  }
})
