const storageKey = "plants";
export let plants;

export async function initialize() {
  plants = localStorage.getItem(storageKey)
    ? JSON.parse(localStorage.getItem(storageKey))
    : await fetch("data/plants.json").then(async (response) => {
        let data = await response.json();
        localStorage.setItem(storageKey, JSON.stringify(data));
        return data;
      });
}

export function savePlants(plants) {
  localStorage.setItem(storageKey, JSON.stringify(plants));
}


