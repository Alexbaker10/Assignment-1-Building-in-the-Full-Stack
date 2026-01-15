const themeButton = document.getElementById('theme-toggle');
const bodyElement = document.body;
const voteForm = document.getElementById('vote-form');
const resultMessage = document.getElementById('result-message');

function toggleReadingMode() {
    bodyElement.classList.toggle('sepia-mode');
    if (bodyElement.classList.contains('sepia-mode')) {
        themeButton.textContent = "Reset View";
    } else {
        themeButton.textContent = "Toggle Reading Mode";
    }
}

themeButton.addEventListener('click', toggleReadingMode);

voteForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const selectedBook = document.getElementById('book-select').value;
    resultMessage.innerHTML = `
        <p style="color: green; font-weight: bold;">
            Great choice! <em>${selectedBook}</em> is a classic masterpiece.
        </p>
    `;
    voteForm.reset();
});
