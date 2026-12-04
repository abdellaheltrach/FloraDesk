const REGEX = {
  //2 till 40 char
  nom: /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ' -]{1,39}$/,
  // digites 0 or bigger
  quantite: /^\d+$/,
  //2 decemal
  prix: /^\d+([.,]\d{1,2})?$/,
  //url validation
  image:
    /^(https?:\/\/\S+\.(jpe?g|png|webp|gif|svg)(\?\S*)?|https:\/\/images\.unsplash\.com\/\S+)$/i,
};

export function validaerPlante(data) {
  const errors = {};

  const name = String(data.name).trim();
  const scientificName = String(data.scientificName).trim();
  const quantity = String(data.quantity).trim();
  const price = String(data.price).trim();
  const image = String(data.image).trim();

  if (!REGEX.nom.test(name)) {
    errors.name = `nom invalide (2 a 40 caracteres)`;
  }

  if (!REGEX.nom.test(scientificName)) {
    errors.scientificName = `nom invalide (2 a 40 caracteres)`;
  }

  if (data.category === "") {
    errors.category = `choisissez une categorie`;
  }
  if (data.exposition === "") {
    errors.exposition = `choisissez une exposition`;
  }

  if (data.watering === "") {
    errors.watering = `choisissez une watering`;
  }

  if (!REGEX.quantite.test(quantity)) {
    errors.quantity = "quantite invalide (0 ou plus).";
  }

  if (!REGEX.prix.test(price)) {
    errors.price = "Prix invalide (max 2 decimales).";
  } else if (Number(price.replace(",", ".")) <= 0) {
    errors.price = "Le prix doit être plus grand que 0.";
  }

  if (image === "" && !REGEX.image.test(image)) {
    errors.image =
      "URL invalide (http:// ou https:// et finit par .jpg, .png, .webp, .gif ou .svg).";
  }

  return errors;
}
