import QuoteApp from "./app.js";
import "./style.css";

document.addEventListener("DOMContentLoaded", () => {
  const app = new QuoteApp(document.getElementById("app"));
  app.render();
});
