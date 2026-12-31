// The perfumes in the shop.
// To add one, copy a block, paste it below the last one and change the details.
//   family: "Fresh", "Floral" or "Warm"
//   bottle: "square", "tall", "round", "arch", "wide" or "facet"
//   tile and liquid: the background colour and the perfume colour
const perfumes = [
  {
    name: "Lemon Street",
    family: "Fresh",
    notes: "Lemon, mint, white musk",
    size: "50 ml",
    price: 38,
    bottle: "square",
    tile: "#dfe36a",
    liquid: "#f2c71d",
  },
  {
    name: "Rose at Noon",
    family: "Floral",
    notes: "Pink pepper, rose, sandalwood",
    size: "50 ml",
    price: 52,
    bottle: "round",
    tile: "#f3a3b4",
    liquid: "#d93a66",
  },
  {
    name: "Late Vanilla",
    family: "Warm",
    notes: "Orange, cinnamon, vanilla",
    size: "50 ml",
    price: 58,
    bottle: "facet",
    tile: "#4a1d45",
    liquid: "#e8a04e",
  },
  {
    name: "Slow Cedar",
    family: "Warm",
    notes: "Bergamot, cedar, amber",
    size: "100 ml",
    price: 74,
    bottle: "wide",
    tile: "#c9713f",
    liquid: "#6b2d18",
  },
  {
    name: "Salt Window",
    family: "Fresh",
    notes: "Sea salt, sage, driftwood",
    size: "100 ml",
    price: 64,
    bottle: "tall",
    tile: "#93c5d3",
    liquid: "#2f7f95",
  },
  {
    name: "White Garden",
    family: "Floral",
    notes: "Green leaves, jasmine, musk",
    size: "50 ml",
    price: 48,
    bottle: "arch",
    tile: "#b4cf9a",
    liquid: "#f5efb0",
  },
];

// Change this if you sell in another currency, for example "Rs " or "£".
const currency = "$";

const shelf = document.querySelector("#shelf");
const resultCount = document.querySelector("#result-count");
const filterButtons = document.querySelectorAll(".filters button");

// Build the card for one perfume.
function createCard(perfume) {
  const card = document.createElement("li");
  card.className = "card";
  card.style.setProperty("--tile", perfume.tile);
  card.style.setProperty("--liquid", perfume.liquid);
  card.innerHTML = `
    <div class="tile">
      <svg viewBox="0 0 200 260" aria-hidden="true"><use href="#bottle-${perfume.bottle}"></use></svg>
    </div>
    <div class="card-text">
      <h3>${perfume.name}</h3>
      <p class="price">${currency}${perfume.price}</p>
      <p class="notes">${perfume.notes}</p>
      <p class="size">${perfume.size}</p>
    </div>`;
  return card;
}

// Show every perfume, or only the ones in one scent family.
function showPerfumes(family) {
  const matches = perfumes.filter((perfume) => family === "All" || perfume.family === family);
  shelf.replaceChildren(...matches.map(createCard));
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
    showPerfumes(button.dataset.family);
    resultCount.textContent = `${shelf.children.length} perfumes shown`;
  });
});

showPerfumes("All");
