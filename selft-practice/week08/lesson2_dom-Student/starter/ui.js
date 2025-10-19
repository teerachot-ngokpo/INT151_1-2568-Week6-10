import { addQuote, getAllQuotes } from "./quote.js";

// Step 1: Create an array to hold quote object
// Step 2: Select the DOM element where quotes will be rendered
const quoteList = document.getElementById("quote-list");
addQuote("Stay hungry, stay foolish.", "Steve Jobs");
addQuote(
  "The only limit to our realization of tomorrow is our doubts of today.",
  "Franklin D. Roosevelt"
);

// Step 3: Define a function called renderQuotes()
// This function should:
// - Clear the quoteList element
// - Loop through the quotes array
// - For each quote, create a <p> element with content and author
// - Append each <p> to quoteList
function renderQuotes() {
  const quotes = getAllQuotes();

  quoteList.innerHTML = "";
  quotes.forEach((quote) => {
    const p = document.createElement("p");
    p.textContent = `"${quote.content}" — ${quote.author}`;
    quoteList.appendChild(p);
  });
}

// Step 4: Add test quotes manually and call renderQuotes()
// Example:
// addQuote('Stay hungry, stay foolish.', 'Steve Jobs')
// renderQuotes();

renderQuotes();
