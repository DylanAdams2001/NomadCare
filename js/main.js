document.addEventListener("DOMContentLoaded", function () {
  // Mobile nav toggle
  var toggle = document.querySelector(".navbar__toggle");
  var mobileMenu = document.querySelector(".navbar__mobile");
  if (toggle && mobileMenu) {
    toggle.addEventListener("click", function () {
      mobileMenu.classList.toggle("is-open");
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
    });
  }

  // FAQ accordion
  document.querySelectorAll(".faq-item").forEach(function (item) {
    var question = item.querySelector(".faq-item__question");
    var answer = item.querySelector(".faq-item__answer");
    if (!question || !answer) return;
    question.addEventListener("click", function () {
      var isOpen = item.classList.contains("is-open");
      document.querySelectorAll(".faq-item.is-open").forEach(function (openItem) {
        if (openItem !== item) {
          openItem.classList.remove("is-open");
          openItem.querySelector(".faq-item__answer").style.maxHeight = null;
        }
      });
      if (isOpen) {
        item.classList.remove("is-open");
        answer.style.maxHeight = null;
      } else {
        item.classList.add("is-open");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  // Services dropdown (desktop)
  document.querySelectorAll(".navbar__dropdown").forEach(function (dropdown) {
    var trigger = dropdown.querySelector(".navbar__dropdown-trigger");
    if (!trigger) return;
    trigger.addEventListener("click", function (e) {
      e.stopPropagation();
      var isOpen = dropdown.classList.contains("is-open");
      document.querySelectorAll(".navbar__dropdown.is-open").forEach(function (open) {
        open.classList.remove("is-open");
      });
      if (!isOpen) dropdown.classList.add("is-open");
    });
  });
  document.addEventListener("click", function () {
    document.querySelectorAll(".navbar__dropdown.is-open").forEach(function (open) {
      open.classList.remove("is-open");
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      document.querySelectorAll(".navbar__dropdown.is-open").forEach(function (open) {
        open.classList.remove("is-open");
      });
    }
  });

  // Persist a manual language-toggle click so auto-detect never overrides it
  document.querySelectorAll(".lang-toggle a[data-lang]").forEach(function (link) {
    link.addEventListener("click", function () {
      try {
        localStorage.setItem("nc_lang", link.getAttribute("data-lang"));
      } catch (e) {}
    });
  });

  // Contact form (static demo — no backend wired up)
  var contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var success = document.getElementById("form-success");
      contactForm.reset();
      contactForm.style.display = "none";
      if (success) success.classList.add("is-visible");
    });
  }
});
