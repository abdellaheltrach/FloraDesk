import { initialize, plants } from "./storage.js";
import { handleFilter, renderCards } from "./ui.js";

await initialize();
renderCards(plants);


//add filter events
document.getElementById("search").addEventListener("input", handleFilter);
document
  .getElementById("filter-category")
  .addEventListener("change", handleFilter);
document.getElementById("sort").addEventListener("change", handleFilter);
