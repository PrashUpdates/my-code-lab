// Get the counter element
let cont = document.getElementById("container");

// Get the buttons
let plus = document.getElementById("plus");
let minus = document.getElementById("minus");
let reset = document.getElementById("reset");

// Get the status message element
let status = document.getElementById("notify");


// Hide the status message initially
status.style.display = "none";


// Function to update the counter status
function call() {

  // Check if the counter is zero
  if (cont.textContent == 0) {
    status.style.display = "block";
    status.textContent = "Zero";
  }

  // Check if the counter is positive
  else if (cont.textContent > 0) {
    status.style.display = "block";
    status.textContent = "Positive Number";
  }

  // If the counter is negative
  else {
    status.style.display = "block";
    status.textContent = "Negative Number";
  }
}


// Run the function when the page loads
call();


// Increase the counter when the button is clicked
plus.addEventListener("click", function () {
  cont.textContent++;
  call();
});


// Decrease the counter when the button is clicked
minus.addEventListener("click", function () {
  cont.textContent--;
  call();
});


// Reset the counter when the button is clicked
reset.addEventListener("click", function () {
  cont.textContent = 0;
  call();
});