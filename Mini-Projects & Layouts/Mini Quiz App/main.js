let Qcount = document.getElementById("count");

let btns = document.getElementById("btns");

let btnFirst = document.querySelector(".btn1");
let btnSecond = document.querySelector(".btn2");
let btnThird = document.querySelector(".btn3");
let btnFour = document.querySelector(".btn4");


let question = document.getElementById("question");
let option1 = document.getElementById("option1");
let option2 = document.getElementById("option2");
let option3 = document.getElementById("option3");
let option4 = document.getElementById("option4");

let nextBtn = document.querySelector(".next");
let previousBtn = document.querySelector(".previous");

let currentIndex = 0;

/* question one */
const Jupiter = true;
const Wrong = true;

const Qdata = [
  {
    question: "Question 1: What is the largest planet in our solar system?",
    option1: "A) Earth",
    option2: "B) Mars",
    option3: "C) Jupiter",
    option4: "D) Venus"
  },

  {
    question: "Question 2: Which planet is known as the Red Planet?",
    option1: "A) Venuw",
    option2: "B) Mars",
    option3: "C) Jupiter",
    option4: "D) Saturn"
  },

  {
    question: "Question 3: How many days are there in a leap year?",
    option1: "A) 365",
    option2: "B) 364",
    option3: "C) 366",
    option4: "D) 360"
  },

  {
    question: "Question 4: What is the capital of Japan?",
    option1: "A) Seoul",
    option2: "B) Beijing",
    option3: "C) Bangkok",
    option4: "D) Tokyo"
  },

  {
    question: "Question 5: Which gas do plants absorb from the atmosphere?",
    option1: "A) Oxygen",
    option2: "B) Nitrogen",
    option3: "C) Carbon dioxide",
    option4: "D) Hydrogen"
  }

]


function theData() {
    question.textContent = Qdata[ currentIndex ].question;
    option1.textContent = Qdata[ currentIndex ].option1;
    option2.textContent = Qdata[ currentIndex ].option2;
    option3.textContent = Qdata[ currentIndex ].option3;
    option4.textContent = Qdata[ currentIndex ].option4;
    currentIndex++;
}

nextBtn.addEventListener("click", function() {

  if (currentIndex == 0) {

    theData()
    
  } else if (currentIndex == 1) {

    theData()
    
  } else if (currentIndex == 2) {

    theData()
    
  } else if (currentIndex == 3) {

    theData()
    
  } else if (currentIndex == 4) {

    theData()
    
  }
})


function theDataPre() {
    question.textContent = Qdata[ currentIndex ].question;
    option1.textContent = Qdata[ currentIndex ].option1;
    option2.textContent = Qdata[ currentIndex ].option2;
    option3.textContent = Qdata[ currentIndex ].option3;
    option4.textContent = Qdata[ currentIndex ].option4;
    currentIndex--;
}

previousBtn.addEventListener("click", function() {

  if (currentIndex == 0) {

    theDataPre()
    
  } else if (currentIndex == 1) {

    theDataPre()
    
  } else if (currentIndex == 2) {

    theDataPre()
    
  } else if (currentIndex == 3) {

    theDataPre()
    
  } else if (currentIndex == 4) {

    theDataPre()
    
  }
})

btns.addEventListener("click", function(e) {

  function No() {
    btnFirst.style.border = "3px solid red";
    btnSecond.style.border = "3px solid red";
    btnThird.style.border = "3px solid green";
    btnFour.style.border = "3px solid red";

    btnFirst.disabled = true;
    btnSecond.disabled = true;
    btnFour.disabled = true;
  }

  function Yes() {
    btnThird.style.border = "3px solid green";

    btnFirst.disabled = true;
    btnSecond.disabled = true;
    btnFour.disabled = true;
  }

  if (e.target.classList.contains("btn1") && Wrong == true) {

    No()

  } else if (e.target.classList.contains("btn2") && Wrong == true) {

    No()

  } else if (e.target.classList.contains("btn3") && Jupiter == true) {

    Yes()

  } else if (e.target.classList.contains("btn4") && Wrong == true) {

    No()
  }
})