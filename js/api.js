const geoUrl = "https://geocoding-api.open-meteo.com/v1/search?count=1&name=";
const openMeteoUrl = "https://api.open-meteo.com/v1/forecast?";

export async function loadWeather(ville) {
  const geoFullUrl = geoUrl + encodeURIComponent(ville);
  const geoResponse = await fetch(geoFullUrl);

  if (!geoResponse.ok) {
    throw new Error("Erreur chargement de la météo !");
  }

  const geoData = await geoResponse.json();
  if (!geoData.results || geoData.results.length === 0) {
    throw new Error("Ville introuvable.");
  }

  const place = geoData.results[0];

  const openMeteoFullUrl =
    openMeteoUrl +
    "latitude=" +
    place.latitude +
    "&longitude=" +
    place.longitude +
    "&current=temperature_2m,wind_speed_10m,precipitation";

  const openMeteoResponse = await fetch(openMeteoFullUrl);
  if (!openMeteoResponse.ok) {
    throw new Error("Erreur chargement de la météo !");
  }

  const meteoData = await openMeteoResponse.json();
  const current = meteoData.current;

  return {
    ville: place.name,
    temperature: current.temperature_2m,
    vent: current.wind_speed_10m,
    pluie: current.precipitation,
  };
}
