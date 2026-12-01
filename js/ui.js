export function renderCards(Data, page, size) {
  if (!Data) {
    return;
  }
  if (!page) {
    page = 1;
  }

  if (!size) {
    size = 8;
  }

  let skipElements = (page - 1) * size;
  let takeElements = skipElements + size;

  let printSlice = Data.slice(skipElements, takeElements);

  const cardsContainer = document.getElementById("plants-grid");

  cardsContainer.innerHTML = ``;

  cardsContainer.innerHTML = printSlice
    .map((plant) => {
      const critique = plant.quantity <= 5;

      const image = `<img src="${plant.image}" alt="${plant.name}" loading="lazy"
                   onerror="this.outerHTML='<div class=&quot;w-full h-40 bg-[#daebc1] flex items-center justify-center text-5xl&quot;>🌱</div>'"
                   class="w-full h-40 object-cover" />`;

      const badge = critique
        ? `<span class="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded">Stock critique</span>`
        : "";

      return `<article class="relative border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                ${badge}
                ${image}
                <div class="p-3">
                    <h3 class="font-bold text-lg text-[#17322b]">${plant.name}</h3>
                    <p class="italic text-sm text-gray-500">${plant.scientificName}</p>
                    <p class="text-sm mt-2">Catégorie : ${plant.category}</p>
                    <p class="text-sm">Exposition : ${plant.exposition}</p>
                    <p class="text-sm">Arrosage : ${plant.watering}</p>
                    <p class="text-sm">Quantité : <strong>${plant.quantity}</strong></p>
                    <p class="text-sm">Prix : ${plant.price} DH</p>
                    <div class="flex gap-2 mt-3">
                        <button data-action="edit" data-id="${plant.id}"
                            class="flex-1 bg-[#6a8d67] text-white py-1 rounded hover:cursor-pointer hover:bg-[#17322b]">Modifier</button>
                        <button data-action="delete" data-id="${plant.id}"
                            class="flex-1 border border-red-600 text-red-600 py-1 rounded cursor-pointer hover:bg-red-50">Supprimer</button>
                    </div>
                </div>
            </article>`;
    })
    .join("");

  renderPagination(Data, page, size);
}

function renderPagination(plantsTable, courantPage, pageSize) {
  const paginationHTML = document.getElementById("pagination");

  let totalElement = plantsTable.length;
  paginationHTML.innerHTML = "";

  let totalPages = Math.ceil(totalElement / pageSize);

  if (totalPages <= 1) {
    return;
  }

  // prev button
  if (courantPage > 1) {
    const prevBtn = document.createElement("button");
    prevBtn.innerHTML = "&lt;";
    prevBtn.setAttribute("aria-label", "Page précédente");
    prevBtn.className =
      "hover:cursor-pointer rounded-[12px] px-4 py-2 bg-[#daebc1] text-[#17322b] font-semibold";
    prevBtn.addEventListener("click", () => {
      renderCards(plantsTable, courantPage - 1, pageSize);
    });
    paginationHTML.appendChild(prevBtn);
  }

  // render all pages
  let startPage = Math.max(1, courantPage - 3);
  let endPage = Math.min(totalPages, courantPage + 3);
  for (let i = startPage; i <= endPage; i++) {
    const btn = document.createElement("button");
    btn.innerText = i;

    if (i === courantPage) {
      // page active
      btn.setAttribute("aria-current", "page");
      btn.className =
        "rounded-[12px] px-4 py-2 bg-[#6a8d67] text-white font-semibold";
    } else {
      btn.className =
        "hover:cursor-pointer rounded-[12px] px-4 py-2 bg-[#daebc1] text-[#17322b]";
    }

    btn.addEventListener("click", () => {
      renderCards(plantsTable, i, pageSize);
    });

    paginationHTML.appendChild(btn);
  }

  // next button
  if (courantPage < totalPages) {
    const nextBtn = document.createElement("button");
    nextBtn.innerHTML = "&gt;";
    nextBtn.setAttribute("aria-label", "Page suivante");
    nextBtn.className =
      "hover:cursor-pointer rounded-[12px] px-4 py-2 bg-[#daebc1] text-[#17322b] font-semibold";
    nextBtn.addEventListener("click", () => {
      renderCards(plantsTable, courantPage + 1, pageSize);
    });
    paginationHTML.appendChild(nextBtn);
  }
}

function showPlantesLoader() {
  document.getElementById("plantes-loader").classList.remove("hidden");
}

function hidePlantesLoader() {
  document.getElementById("plantes-loader").classList.remove("hidden");
}
