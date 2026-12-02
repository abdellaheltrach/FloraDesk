import { initialize, plants } from "./storage.js";
import {
  handleFilter,
  hidePlantesLoader,
  renderCards,
  renderkPIs,
  showInventoryError,
  showPlantesLoader,
} from "./ui.js";

try {
  showPlantesLoader();
  await initialize();
} catch (error) {
  hidePlantesLoader();
  showInventoryError("Imossible de charger l'inventaire! ");
} finally {
  hidePlantesLoader();
  renderCards(plants);
  renderkPIs();
}

//add filter events
document.getElementById("search").addEventListener("input", handleFilter);
document
  .getElementById("filter-category")
  .addEventListener("change", handleFilter);
document.getElementById("sort").addEventListener("change", handleFilter);
