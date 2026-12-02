const storageKey = "plants";
export let plants = [];

export async function initialize() {
  const saved = localStorage.getItem(storageKey);

  if (saved) {
    plants = JSON.parse(saved);
    return;
  }

  const response = await fetch("data/plants.json");
  if (!response.ok) {
    throw new Error("Fichier plants.json introuvable");
  }
  const data = await response.json();
  plants = data.plants; 
  if(!plants)
  {
   throw Error("Erorr fitch plants.json")
  }
  savePlants();
}

export function savePlants() {
  localStorage.setItem(storageKey, JSON.stringify(plants));
}
