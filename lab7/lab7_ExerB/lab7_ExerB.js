/* ===== Progress bar: +25% for every filled field, -25% when cleared ===== */
const fields = document.querySelectorAll("#name, #email, #phone, #activity");
const bar = document.getElementById("progress-bar");
const text = document.getElementById("progress-text");
const message = document.getElementById("ready-message");

// Count the filled fields and update the bar, the text and the message
function updateProgress() {
    let filled = 0;
    fields.forEach(function (field) {
        if (field.value.trim() !== "") { filled++; }
    });
    const percent = filled * 25;
    bar.style.width = percent + "%";
    text.textContent = percent + "%";
    message.textContent = (percent === 100) ? "Ready to submit!" : "";
}

// "input" fires for typing and "change" for the select list
fields.forEach(function (field) {
    field.addEventListener("input", updateProgress);
    field.addEventListener("change", updateProgress);
});
updateProgress();
