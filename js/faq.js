(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var questionButtons = Array.from(document.querySelectorAll(".faq-question"));
    if (!questionButtons.length) return;

    questionButtons.forEach(function (button) {
      var answer = document.getElementById(button.getAttribute("aria-controls"));
      if (!answer) return;

      answer.addEventListener("transitionend", function (event) {
        if (event.propertyName !== "height") return;
        if (button.getAttribute("aria-expanded") === "true") {
          answer.style.height = "auto";
        } else {
          answer.hidden = true;
          answer.style.height = "";
        }
      });

      button.addEventListener("click", function () {
        var shouldOpen = button.getAttribute("aria-expanded") !== "true";
        button.setAttribute("aria-expanded", String(shouldOpen));
        var indicator = button.querySelector(".faq-question__indicator");
        if (indicator) indicator.textContent = shouldOpen ? "−" : "+";
        answer.setAttribute("aria-hidden", String(!shouldOpen));
        answer.inert = !shouldOpen;

        if (shouldOpen) {
          answer.hidden = false;
          answer.style.height = "0px";
          answer.offsetHeight;
          answer.classList.add("is-open");
          window.requestAnimationFrame(function () {
            answer.style.height = answer.scrollHeight + "px";
          });
          return;
        }

        answer.style.height = answer.scrollHeight + "px";
        answer.offsetHeight;
        answer.classList.remove("is-open");
        window.requestAnimationFrame(function () {
          answer.style.height = "0px";
        });
      });
    });
  });
})();
