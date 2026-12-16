/* FutureTech Solutions: shared behaviours for all pages */
(function () {
  "use strict";

  // Footer year
  var year = document.getElementById("year");
  if (year) { year.textContent = new Date().getFullYear(); }

  // Close the mobile menu after a link is tapped
  var menu = document.getElementById("navMenu");
  if (menu) {
    menu.querySelectorAll(".nav-link").forEach(function (link) {
      link.addEventListener("click", function () {
        if (menu.classList.contains("show")) {
          bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
      });
    });
  }

  // Contact form: Bootstrap validation, then a success message
  var form = document.getElementById("enquiryForm");
  if (form) {
    var success = document.getElementById("formSuccess");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.checkValidity()) {
        success.classList.remove("d-none");
        form.reset();
        form.classList.remove("was-validated");
      } else {
        success.classList.add("d-none");
        form.classList.add("was-validated");
      }
    });
  }
})();
