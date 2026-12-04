# FloraDesk — Gestion de Pépinière & Météo Agricole

Application web interactive de gestion d'inventaire pour pépinière, développée en JavaScript vanilla (modules ES6+) avec chargement depuis un fichier JSON local (`plants.json`), persistance via `localStorage` et intégration des APIs publiques gratuites **Open-Meteo** (Geocoding & Forecast).

## Démo & Liens
- **Site en ligne :** [Lien Démo](https://floradesk-hazel.vercel.app/)
- **Planification :** [Tableau Jira ](https://abdellaheltrach.atlassian.net/jira/software/projects/FLOR/boards/34?filter=&groupBy=none&atlOrigin=eyJpIjoiZDI2OTE2OTRmY2IyNGNlZGFlYjA4MjFkMjVjOTBjNTYiLCJwIjoiaiJ9)

---

## Configuration API (Open-Meteo & Geocoding)

Aucune clé API requise :

1. **Geocoding API :**
```text
[https://geocoding-api.open-meteo.com/v1/search?name=](https://geocoding-api.open-meteo.com/v1/search?name=){VILLE}&count=1&language=fr&format=json
```

2. **Weather Forecast API :**
```text
[https://api.open-meteo.com/v1/forecast?latitude=](https://api.open-meteo.com/v1/forecast?latitude=){LAT}&longitude={LON}&current=temperature_2m,precipitation,wind_speed_10m
```

### Schéma des Données

#### 1. `plants` (`data/plants.json` / `localStorage`)
| Champ | Type | Description |
| :--- | :--- | :--- |
| `id` | String / Number | Identifiant unique de la plante |
| `name` | String | Nom commun de la plante |
| `scientificName` | String | Nom scientifique |
| `category` | String | Catégorie (*Plante d'intérieur*, *Aromatique*, *Arbre fruitier*, *Succulente*, etc.) |
| `exposure` | String | Exposition (*Plein soleil*, *Mi-ombre*, *Ombre*) |
| `quantity` | Number | Quantité en stock (badge « Stock critique » si `<= 5`) |
| `price` | Number | Prix unitaire en `DH` |
| `image` | String | URL de l'image (optionnelle) |

#### 2. `weather` (`Open-Meteo`)
| Champ | Type | Description |
| :--- | :--- | :--- |
| `name` / `country` | String | Ville et pays |
| `latitude` / `longitude` | Number | Coordonnées géographiques |
| `temperature_2m` | Number | Température actuelle (`°C`) |
| `precipitation` | Number | Précipitations (`mm`) |
| `wind_speed_10m` | Number | Vitesse du vent (`km/h`) |

---

## Fonctionnalités Clés
- **KPIs Dynamiques :** Calcul en temps réel (`reduce`, `filter`) du nombre de références, de la quantité totale en stock et de la valeur financière en `DH`.
- **Widget Météo par Ville :** Recherche/sélection d'une ville via Open-Meteo avec température, vent, précipitations et conseil d'arrosage.
- **CRUD Inventaire & Stock Critique :** Chargement initial depuis `plants.json`, ajout, modification et suppression après confirmation, avec badge **« Stock critique »** dès `quantity <= 5`.
- **Validation Regex :** Contrôle des champs (nom, prix positif, quantité entière, URL optionnelle) avec messages d'erreur et accessibilité ARIA.
- **Recherche, Filtres & Tri :** Recherche par nom commun ou scientifique, filtre par catégorie, tri (nom, prix, stock) et *empty state*.
- **Persistance & États :** Sauvegarde dans `localStorage`, indicateurs de chargement et gestion des erreurs avec `try/catch`.

---

## Technologies Utilisées
- HTML5 / Tailwind CSS / CSS3 Responsive
- JavaScript ES6+ (Modules ES, `async/await`, `Fetch API`, `try/catch`, `Regex`, `map`, `filter`, `find`, `reduce`, `sort`)
- Open-Meteo Forecast & Geocoding APIs (`GET`)
- Persistance locale (`localStorage`, `JSON.stringify`, `JSON.parse`)
- Git & GitHub

---

## Structure du Projet

```text
FloraDesk/
├── data/
│   └── plants.json     # Données initiales des plantes
├── img/
│   ├── logo.png        # Logo principal
│   └── logoFotter.png  # Logo du pied de page
├── js/
│   ├── api.js          # Requêtes Fetch (Open-Meteo & plants.json)
│   ├── app.js          # Point d'entrée et coordination de l'application
│   ├── storage.js      # Gestion des données et localStorage
│   ├── ui.js           # Rendu du DOM, KPIs, CRUD, filtres, tri et états
│   └── validation.js   # Validation Regex des formulaires
├── index.html          # Page principale de l'application
└── README.md           # Documentation du projet
```