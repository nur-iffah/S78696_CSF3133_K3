/* Automatic slideshow */
let slideIndex = 0;
function showSlides() {
    const slides = document.getElementsByClassName("slide");
    for (let i = 0; i < slides.length; i++) { slides[i].style.display = "none"; }
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1; }
    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3000);
}
showSlides();

/* Progress bar */
let progress = 0;
const bar = document.getElementById("progress-bar");
document.getElementById("increase-progress").addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;
        bar.style.width = progress + "%";
    }
});
document.getElementById("reset-progress").addEventListener("click", function () {
    progress = 0;
    bar.style.width = "0%";
});

/* Collapsible section */
document.querySelectorAll(".collapsible").forEach(function (btn) {
    btn.addEventListener("click", function () {
        const panel = btn.nextElementSibling;
        panel.style.display = (panel.style.display === "block") ? "none" : "block";
    });
});
