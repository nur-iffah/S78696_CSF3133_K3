/* ===== Automatic slideshow ===== */
let slideIndex = 0;
function showSlides() {
    // FIX: class name is "slide", not "slides"
    let slides = document.getElementsByClassName("slide");
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1; }
    // FIX: arrays start at 0, so use slideIndex - 1
    slides[slideIndex - 1].style.display = "block";
    // FIX: pass the function itself, do not call it
    setTimeout(showSlides, 3000);
}
showSlides();

/* ===== Progress bar: percentage text, Reset button, full message ===== */
let progress = 0;
const bar = document.getElementById("bar");
const percent = document.getElementById("percent");
const fullMessage = document.getElementById("full-message");
const joinBtn = document.getElementById("join");   // FIX: id is "join"
const resetBtn = document.getElementById("reset");

// Update the bar width, the text and the button state
function updateProgress() {
    bar.style.width = progress + "%";   // FIX: add the % unit
    percent.textContent = progress + "%";
    if (progress >= 100) {
        fullMessage.textContent = "Registration full!";
        joinBtn.disabled = true;
    } else {
        fullMessage.textContent = "";
        joinBtn.disabled = false;
    }
}

joinBtn.addEventListener("click", function () {
    if (progress < 100) {   // FIX: < 100 so it never exceeds 100%
        progress += 10;
        updateProgress();
    }
});

// Reset button sets everything back to 0%
resetBtn.addEventListener("click", function () {
    progress = 0;
    updateProgress();
});

/* ===== FAQ: each item opens and closes independently ===== */
const buttons = document.querySelectorAll(".collapsible");   // FIX: added the dot
buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        // The answer panel is the element right after the clicked button
        const panel = btn.nextElementSibling;
        // FIX: === (compare) instead of = (assign)
        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});
