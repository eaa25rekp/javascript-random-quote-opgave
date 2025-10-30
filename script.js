"use strict";

// En liste med mine quotes
const quotes = [
  "Education is important, but big biceps are importanter - Oliver Høj",
  "Never say never - Justin Bieber",
  "To be, or not to be: that is the question. - William Shakespeare",
  "The pen is mightier than the sword - Edward Bulwer-Lytton",
  "My happiness doesn't come from money or fame. My happiness comes from seeing life without struggle - Nicki Minaj",
  "I don't do it for the money. I've got enough, much more than I'll ever need. I do it to do it. Deals are my art form - Donald Trump",
  "The only thing we have to fear is fear itself - Franklin D. Roosevelt",
  "Be the change that you wish to see in the world - Mahatma Gandhi",
  "Believe you can and you're halfway there - Theodore Roosevelt",
  "Life is what happens when you're busy making other plans - John Lennon",
];

function getRandomQuote() {
  if (quotes.length === 0) return "No quotes available";
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

function displayRandomQuote() {
  const randomQuote = getRandomQuote();
  const el = document.getElementById("quotes");
  if (el) el.textContent = randomQuote;
}

const btn = document.getElementById("displayQuoteBtn");
if (btn) {
  btn.addEventListener("click", displayRandomQuote);
} else {
  document.addEventListener("DOMContentLoaded", () => {
    const b = document.getElementById("displayQuoteBtn");
    if (b) b.addEventListener("click", displayRandomQuote);
  });
}
