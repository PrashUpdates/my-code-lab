let head = document.querySelector("h3");
let btn = document.querySelector("#add");

let isFriend = false;

btn.addEventListener("click", function () {

  if (isFriend === false) {
    head.textContent = "Friend :D";
    head.style.color = "yellowgreen";

    btn.textContent = "Remove Friend";
    btn.style.background = "hotpink";

    isFriend = true;

  } else {
    head.textContent = "Stranger";
    head.style.color = "hotpink";

    btn.textContent = "Add Friend";
    btn.style.background = "green";

    isFriend = false;
  }

});