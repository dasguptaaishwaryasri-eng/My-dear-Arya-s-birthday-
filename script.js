// A list of special quotes or memories for him
const quotes = [
    "Thinking about our first date and how I knew you were the one and kissed you. ",
    "Remember that time we couldn't stop laughing in the cab doing gudigudi? It's one of my favorite memories.",
    "My heart feels the happiest whenever you are near.",
    "You are my favorite person to annoy.",
    "There's no one else I'd ever enjoy eating out with as much as I do with you.",
    "Every day is an adventure with you and I loveeeee it."
];

// Function to display a random quote from the list
function displayRandomQuote() {
    const quoteElement = document.getElementById("quote-text");
    const randomIndex = Math.floor(Math.random() * quotes.length);
    quoteElement.innerHTML = quotes[randomIndex];
}

// Call the function once to display a quote when the page loads
displayRandomQuote();

// Set the date for your boyfriend's birthday, September 12, 2025
const birthday = new Date("September 12, 2025 00:00:00").getTime();

// NEW: Add falling hearts animation after a small delay
setTimeout(function() {
    const fallingHearts = document.createElement('div');
    fallingHearts.className = 'falling-hearts';
    document.body.appendChild(fallingHearts);
}, 500);

// Update the countdown every second
const countdown = setInterval(function() {

    // Get the current date and time
    const now = new Date().getTime();

    // Calculate the distance between now and the birthday
    const distance = birthday - now;

    // Time calculations for days, hours, minutes, and seconds
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Display the results in the HTML elements
    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

    // If the countdown is over, display the special message and animation
    if (distance < 0) {
        clearInterval(countdown);
        document.getElementById("countdown").innerHTML = ""; // Clear the countdown numbers
        document.getElementById("quote-text").innerHTML = ""; // Clear the quote

        // Change background to beige and clear the pattern
        document.body.style.backgroundColor = '#f5f5dc'; // Beige color
        document.body.style.backgroundImage = 'none'; // Remove existing heart pattern

        // Update the message
        document.getElementById("message").innerHTML = "Happiest birthday my precious husband My Arya!";
        document.getElementById("message").style.color = '#e91e63'; // Make birthday message red

        // Create and animate a popping red heart
        const heart = document.createElement('div');
        heart.className = 'popping-heart';
        document.body.appendChild(heart);

        // Remove the falling hearts animation
        const fallingHearts = document.querySelector('.falling-hearts');
        if (fallingHearts) {
            fallingHearts.remove();
        }
    }
}, 1000);

// NEW: Add event listeners for the love notes
const triggers = document.querySelectorAll('.love-note-trigger');
const popup = document.getElementById('love-note-popup');
const popupText = document.getElementById('popup-text');
const closeBtn = document.getElementById('close-popup');

triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
        const note = trigger.getAttribute('data-note');
        popupText.innerHTML = note;
        popup.classList.remove('hidden');
    });
});

closeBtn.addEventListener('click', () => {
    popup.classList.add('hidden');
});
