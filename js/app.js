import { initialize, plants } from "./storage.js";
import { renderCards } from "./ui.js";



await initialize();
renderCards(plants);

