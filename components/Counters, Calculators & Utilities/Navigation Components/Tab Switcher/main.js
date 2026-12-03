let home = document.getElementById("home");
let about = document.getElementById("about");
let details = document.getElementById("details");

let page1 = document.querySelector(".page1");
let page2 = document.querySelector(".page2");
let page3 = document.querySelector(".page3");


home.addEventListener("click", function(event) {
  event.preventDefault();

  page1.classList.add("active");
  page2.classList.remove("active");
  page3.classList.remove("active");

  home.style.background = "black";
  home.style.color = "white";

  about.style.background = "white";
  about.style.color = "black";

  details.style.background = "white";
  details.style.color = "black";
})

about.addEventListener("click", function(event) {
  event.preventDefault();

  page1.classList.remove("active");
  page2.classList.add("active");
  page3.classList.remove("active");

  home.style.background = "white";
  home.style.color = "black";

  about.style.background = "black";
  about.style.color = "white";

  details.style.background = "white";
  details.style.color = "black";
})

details.addEventListener("click", function(event) {
  event.preventDefault();

  page1.classList.remove("active");
  page2.classList.remove("active");
  page3.classList.add("active");

  home.style.background = "white";
  home.style.color = "black";

  about.style.background = "white";
  about.style.color = "black";

  details.style.background = "black";
  details.style.color = "white";
})

