import { initialize, plants } from "./storage.js";
import {
  closeModal,
  handleFilter,
  hidePlantesLoader,
  openModal,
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

//model close

const modal = document.getElementById("modal");
document.getElementById("closeModalBtn").addEventListener("click", closeModal);
document.getElementById("cancel-btn").addEventListener("click", closeModal);

modal.addEventListener("click",(e)=>{
  if (e.target===modal) {
    closeModal();
    
  }
})

//openmodal

document.getElementById('add-btn').addEventListener('click',()=>{
  openModal(null);
})
