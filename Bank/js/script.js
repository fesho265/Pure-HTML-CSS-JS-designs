let menuBtn = document.querySelector("#menu-btn");
let navBar = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  navBar.classList.toggle("active");
});

/* detects mobile view True/False */
function mobileView() {
  return window.innerWidth <= 768;
}

function closeDropDown() {
  // selects every second-level ul
  document.querySelectorAll(".header .navbar ul ul").forEach((subMenu) => {
    subMenu.style.removeProperty("display");
  });
}

function removeNavbar() {
  navBar.classList.remove("active");
  closeDropDown();
}

/* this is a click-away handler for mobile navigation */
document.onclick = (e) => {
  // checks if we are on mobile and navbar is visible
  if (mobileView() && navBar.classList.contains("active")) {
    // checks if the click was not on menu btn and click wasn't inside navbar itself
    if (e.target !== menuBtn && !navBar.contains(e.target)) {
      removeNavbar();
    }
  }
};

/* dropdown behavior*/

//select all links inside navbar with href="#"
document.querySelectorAll('.header .navbar a[href="#"]').forEach((anchor) => {
  anchor.onclick = (e) => {
    // prevents reloading when # is clicked
    e.preventDefault();

    if (mobileView() || navBar.classList.contains("active")) {
      // find parent <li> of the clicked #
      const parentLi = anchor.closest("li");

      // searches for a <ul> inside that parent <li>   returns True/False
      // in other words, searching if there is a dropdown from the # clicked
      const subMenu = parentLi && parentLi.querySelector("ul");

      // if submenu exists
      if (subMenu) {
        // it finds all other submenus on the same level (siblings)
        const siblings = parentLi.parentNode.querySelectorAll("ul");

        // then Loops through them and hides those not currently being interacted with.
        siblings.forEach((sub) => {
          if (sub !== subMenu) {
            sub.style.removeProperty("display");
          }
        });

        // Toggles the clicked submenu
        subMenu.style.display =
          subMenu.style.display === "block" ? "none" : "block";
      }
    }
  };
});

/* EMI calculator */

let loanAmountElement = document.getElementById("amount");
let interestRateElement = document.getElementById("interest");
let loanTenureElement = document.getElementById("loanTenure");

let monthlyEMIElement = document.getElementById("emi");
let totalPaymentElement = document.getElementById("totalPayment");
let totalInterestElement = document.getElementById("totalInterest");

let calcBtn = document.querySelector("#calculate");

document.addEventListener("DOMContentLoaded", function () {
  calcBtn.addEventListener("click", () => {
    const loanAmount = loanAmountElement.value;
    const interestRate = interestRateElement.value / 100 / 12;
    const loanTenure = loanTenureElement.value;

    const monthlyInterest =
      (loanAmount * interestRate * (1 + interestRate) ** loanTenure) /
      ((1 + interestRate) ** loanTenure - 1);
    const monthlyInterestResult = Math.trunc(monthlyInterest);

    monthlyEMIElement.innerHTML = `$ ${monthlyInterestResult}`;

    const totalPayment = monthlyInterestResult * loanTenure;
    totalPaymentElement.innerHTML = `$ ${totalPayment}`;

    const totalInterest = totalPayment - loanAmount;
    totalInterestElement.innerHTML = `$ ${totalInterest}`;
  });
});

/* Review section slider behaviour */
let slider = document.querySelector(".reviews-slider");
let slides = document.querySelectorAll(".slide");
let nextBtn = document.querySelector("#next-btn");
let prevBtn = document.querySelector("#prev-btn");
let first_slide = slider.querySelector(".slide").clientWidth + 20;

// nextBtn.onclick = () => {
//     slider.style.scrollBehavior = 'smooth';
//     slider.scrollLeft += first_slide;
//     if(slider.scrollLeft >= (slider.scrollWidth - slider.clientWidth)){
//         slider.scrollLeft = 0;
//     }

// }

// let slideDistance = 300;

// nextBtn.onclick = () => {

//     if(slideDistance <= 1800){
//         slides.forEach((slide) => {
//         slide.style.transform = `translateX(-${slideDistance}px)`;
//     });
//     slideDistance = slideDistance + 300;
//     }

// }

// prevBtn.onclick = () => {

//     if(slideDistance > 0){

//         slideDistance = slideDistance - 300;
//         slides.forEach((slide) => {
//         slide.style.transform = `translateX(-${slideDistance}px)`;
//     });
//     }

// }

function animateScroll(element, to, duration = 500) {
  const start = element.scrollLeft;
  const distance = to - start;
  let startTime = null;

  function scrollStep(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = timestamp - startTime;
    const ease = easeOutQuad(Math.min(progress / duration, 1));

    element.scrollLeft = start + distance * ease;

    if (progress < duration) {
      requestAnimationFrame(scrollStep);
    }
  }

  // Easing function for smoother deceleration
  function easeOutQuad(t) {
    return t * (2 - t);
  }

  requestAnimationFrame(scrollStep);
}

nextBtn.onclick = () => {
  const targetX = slider.scrollLeft + first_slide;
  // Reset to start if already at end
  const endReached =
    slider.scrollLeft >= slider.scrollWidth - slider.clientWidth;

  animateScroll(slider, endReached ? 0 : targetX, 500);
};

prevBtn.onclick = () => {
  const targetX = slider.scrollLeft - first_slide;
  const atBeginning = slider.scrollLeft <= 0;

  animateScroll(slider, atBeginning ? slider.scrollWidth : targetX, 500);
};

let x = 5;

let y = 4;
