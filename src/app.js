export default class QuoteApp {
  constructor(container) {
    this.container = container;
    this.quotes = [
      "Stay hungry, stay foolish.",
      "Code is like humor. When you have to explain it, it's bad.",
      "The best way to predict the future is to invent it.",
      "Simplicity is the soul of efficiency.",
    ];
  }

  randomQuote() {
    const i = Math.floor(Math.random() * this.quotes.length);
    return this.quotes[i];
  }
  render() {
    this.container.innerHTML = `
<div class="container">
<h2>Random Quote</h2>
<p id="quote">${this.randomQuote()}</p>
<button id="generate-quote">Generate</button>
</div>
`;
    document.getElementById("generate-quote").addEventListener("click", () => {
      this.render();
    });
  }
}
