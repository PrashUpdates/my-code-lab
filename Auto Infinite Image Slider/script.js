const slider = document.querySelector(".slider");
const slides = document.querySelectorAll(".slider img");

let index = 0;

// Move to next slide
function nextSlide() {
  index++;

  slider.scrollTo({
    left: slider.clientWidth * index,
    behavior: "smooth"
  });

  // Reset to first slide
  if (index === slides.length - 1) {
    setTimeout(() => {
      slider.style.scrollBehavior = "auto";

      slider.scrollTo({
        left: 0
      });

      index = 0;

      setTimeout(() => {
        slider.style.scrollBehavior = "smooth";
      }, 50);
    }, 800);
  }
}

// Auto slide every 4 seconds
setInterval(nextSlide, 4000);