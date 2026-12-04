import { loadWeather } from "./api.js";
import {
  addPlant,
  deletePlant,
  initialize,
  loadSavedCity,
  plants,
  SaveCity,
  updatePlant,
} from "./storage.js";
import {
  closeModal,
  handleFilter,
  hidePlantesLoader,
  hideWeather,
  hideWeatherError,
  hideWeatherLoader,
  openModal,
  readForm,
  renderCards,
  renderkPIs,
  showErrors,
  showInventoryError,
  showPlantesLoader,
  showWeather,
  showWeatherError,
  showWeatherLoader,
} from "./ui.js";
import { validaerPlante } from "./validation.js";

//save edited plant id for submitting
let editingId = null;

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

  const city = loadSavedCity();

  if (city) {
    document.getElementById("city").value = city;
    handleWeatherSearch(city); 
  }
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

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

//openmodal

document.getElementById("add-btn").addEventListener("click", () => {
  openModal(null);
  editingId = null; // remove edite id for adding new plant
});

//handle update and modify
document.getElementById("plants-grid").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }
  const id = button.dataset.id;
  if (button.dataset.action === "edit") {
    //edite mode
    editingId = id; //set edite id
    let editePlant = plants.find((p) => p.id === id);
    openModal(editePlant);
  } else if (button.dataset.action === "delete") {
    //delete mode
    if (confirm("Voulez-vous supprimer cette plante ?")) {
      deletePlant(id);
      renderCards(plants);
      renderkPIs();
    }
  }
});

//handle submite

document.getElementById("plant-form").addEventListener("submit", (e) => {
  e.preventDefault();

  //read the form data
  const plantInfo = readForm();

  //validate and extract errors

  const errors = validaerPlante(plantInfo);

  if (Object.keys(errors).length > 0) {
    showErrors(errors);
    return;
  }

  const plante = {
    name: plantInfo.name,
    scientificName: plantInfo.scientificName,
    category: plantInfo.category,
    exposition: plantInfo.exposition,
    watering: plantInfo.watering,
    quantity: Number(plantInfo.quantity),
    price: Number(plantInfo.price.replace(",", ".")),
    image: plantInfo.image,
  };

  if (editingId === null) {
    addPlant(plante);
  } else {
    updatePlant(editingId, plante);
  }

  renderCards(plants);
  renderkPIs();
  closeModal();
});

//meteo

const cityInput = document.getElementById("city");

document.getElementById("city-btn").addEventListener("click", () => {
  handleWeatherSearch(cityInput.value.trim());
});

async function handleWeatherSearch(city) {
  if (city === "") {
    hideWeather();
    showWeatherError("Veuillez écrire une ville.");
    return;
  } else {
    hideWeatherError();
    hideWeather();
  }
  // console.log('ehdfs')

  showWeatherLoader();

  try {
    const meteo = await loadWeather(city);
    meteo.conseil = getConseil(meteo.temperature, meteo.vent, meteo.pluie);
    hideWeatherLoader()
    showWeather(meteo);
    SaveCity(city)
  } catch (error) {
    hideWeatherLoader();
    showWeatherError("imposible de trouve la ville.")
    SaveCity("");
  }
}

function getConseil(temp, vent, pluie) {
  if (pluie > 0) {
    return "Risque de pluie : réduire l'arrosage extérieur.";
  }

  if (temp >= 35) {
    return "Forte chaleur : surveiller l'hydratation des plantes.";
  }

  if (temp <= 5) {
    return "Risque de froid : protéger les plantes fragiles.";
  }

  if (vent >= 30) {
    return "Vent fort : protéger les jeunes arbres.";
  }
  return "Conditions normales : arrosage habituel.";
}

