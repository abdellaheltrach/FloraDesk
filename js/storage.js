const storageKey = "plants";
const countKey = "plantsCount";
const cityKey = "city";

export let plants = [];
let plantsCount = 0;

function getHighestId() {
  let highest = 0;

  for (const plant of plants) {
    const numberPart = String(plant.id).replace("plt-", "");
    const idNumber = Number(numberPart);

    if (!Number.isNaN(idNumber) && idNumber > highest) {
      highest = idNumber;
    }
  }

  return highest;
}

export async function initialize() {
  const saved = localStorage.getItem(storageKey);

  if (saved) {
    plants = JSON.parse(saved);
    const savedCount = localStorage.getItem(countKey);
    plantsCount = savedCount !== null ? Number(savedCount) : getHighestId();
    return;
  }

  const response = await fetch("data/plants.json");
  if (!response.ok) {
    throw new Error("Fichier plants.json introuvable");
  }

  const data = await response.json();
  plants = data.plants;
  if (!plants) {
    throw new Error("Erreur fetch plants.json");
  }

  plantsCount = getHighestId();
  savePlants();
  savePlantsCount();
}

export function savePlants() {
  localStorage.setItem(storageKey, JSON.stringify(plants));
}

export function savePlantsCount() {
  localStorage.setItem(countKey, String(plantsCount));
}

export function addPlant(plant) {
  plantsCount++;
  plant.id = "plt-" + String(plantsCount).padStart(3, "0");
  plants.push(plant);
  savePlants();
  savePlantsCount();
}

export function updatePlant(id, newData) {
  const updatedPlantIndex = plants.findIndex((p) => p.id === id);
  if (updatedPlantIndex === -1) {
    return;
  }
  plants[updatedPlantIndex] = { ...newData, id: id };
  savePlants();
}

export function deletePlant(id) {
  const deletedPlantIndex = plants.findIndex((p) => p.id === id);
  if (deletedPlantIndex === -1) {
    return;
  }
  plants.splice(deletedPlantIndex, 1);
  savePlants();
}

export function loadSavedCity() {
  const saved = localStorage.getItem(cityKey);

  if (saved) {
    plants = JSON.parse(saved);
    return plants;
  }

  return null;
}

export function SaveCity(city) {
  localStorage.setItem(cityKey,JSON.stringify(city));
}
