const themeButton = document.getElementById('theme-toggle');
const bodyElement = document.body;
const voteForm = document.getElementById('vote-form');
const resultMessage = document.getElementById('result-message');

themeButton.addEventListener('click', toggleReadingMode);

voteForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const selectedBook = document.getElementById('book-select').value;
    resultMessage.innerHTML = `
        <p style="color: green; font-weight: bold;">
            Great choice! <em>${selectedBook}</em> is a masterpiece.
        </p>
    `;
    voteForm.reset();
});
