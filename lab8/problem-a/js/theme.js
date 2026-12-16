/* Pantai Permai Resort: page behaviours */
(function () {
  "use strict";

  // 1. Footer year
  document.getElementById("year").textContent = new Date().getFullYear();

  // 2. Close the mobile menu after a link is tapped
  var menu = document.getElementById("navMenu");
  document.querySelectorAll("#navMenu .nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      if (menu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  // 3. Smooth scrolling for in-page links
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href");
      var target = id.length > 1 ? document.querySelector(id) : null;
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // 4. Highlight the nav link of the section on screen
  var links = document.querySelectorAll("#navMenu .nav-link");
  var sections = ["home", "about", "rooms", "contact"].map(function (id) {
    return document.getElementById(id);
  });
  function highlight() {
    var pos = window.scrollY + 120, current = "home";
    sections.forEach(function (s) { if (s.offsetTop <= pos) { current = s.id; } });
    links.forEach(function (l) {
      l.classList.toggle("active", l.getAttribute("href") === "#" + current);
    });
  }
  window.addEventListener("scroll", highlight);
  highlight();

  // 5. Booking form validation and success alert
  var form = document.getElementById("bookingForm");
  var success = document.getElementById("formSuccess");
  var checkIn = document.getElementById("checkIn");
  checkIn.min = new Date().toISOString().split("T")[0]; // no past dates

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (form.checkValidity()) {
      success.classList.remove("d-none");
      success.scrollIntoView({ behavior: "smooth", block: "center" });
      form.reset();
      form.classList.remove("was-validated");
    } else {
      success.classList.add("d-none");
      form.classList.add("was-validated");
    }
  });
})();
