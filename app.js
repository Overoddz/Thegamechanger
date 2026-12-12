const imageByStock = {
  U6354: "./images/2025-kawasaki-z650-abs-black-U6354.webp",
  U6392: "./images/2024-kawasaki-vulcan-s-gray-U6392.webp",
  U6348: "./images/2024-yamaha-mt-09-gray-U6348.webp",
  U6346: "./images/2022-suzuki-boulevard-c50-red-U6346.webp",
  U6352: "./images/2022-suzuki-gsx-r750-orange-U6352.webp",
  U6365: "./images/2019-ducati-x-diavel-s-gray-U6365.webp",
  U6241: "./images/2019-indian-chief-vintage-black-U6241.webp",
  U6379: "./images/2015-harley-softail-breakout-black-U6379.webp",
};

const grid = document.querySelector("#bike-grid");
const searchInput = document.querySelector("#inventory-search");
const sortSelect = document.querySelector("#inventory-sort");
const resultCount = document.querySelector("#results-count");
const filterButtons = [...document.querySelectorAll(".filter-tab")];
let inventory = [];
let conditionFilter = "All";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const number = new Intl.NumberFormat("en-US");

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function getVisibleInventory() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  const visible = inventory.filter((bike) => {
    const matchesCondition = conditionFilter === "All" || bike.condition === conditionFilter;
    const searchable = `${bike.year} ${bike.model} ${bike.color} ${bike.stock}`.toLocaleLowerCase();
    return matchesCondition && searchable.includes(query);
  });

  switch (sortSelect.value) {
    case "price-low":
      visible.sort((a, b) => a.price - b.price);
      break;
    case "price-high":
      visible.sort((a, b) => b.price - a.price);
      break;
    case "year":
      visible.sort((a, b) => b.year - a.year || a.model.localeCompare(b.model));
      break;
  }
  return visible;
}

function renderCard(bike) {
  const image = imageByStock[bike.stock];
  const title = `${bike.year} ${bike.model}`;
  const imageMarkup = image
    ? `<img src="${image}" alt="${escapeHTML(title)}" loading="lazy">`
    : `<span class="bike-placeholder" aria-hidden="true">${escapeHTML(bike.model.split(" ").slice(0, 2).join(" ").toUpperCase())}</span>`;

  return `
    <article class="bike-card">
      <div class="bike-visual">
        <span class="bike-badge">${escapeHTML(bike.condition === "Used" ? "Pre-owned" : "New")}</span>
        ${bike.auction ? '<span class="bike-badge auction">Auction</span>' : ""}
        ${imageMarkup}
      </div>
      <div class="bike-info">
        <div class="bike-condition">${escapeHTML(bike.condition)} · ${escapeHTML(bike.color)}</div>
        <h3 class="bike-title">${escapeHTML(title)}</h3>
        <div class="bike-specs">${bike.condition === "Used" ? `${number.format(bike.mileage)} mi · ` : ""}Stock ${escapeHTML(bike.stock)}</div>
        <div class="bike-price-row">
          <span class="bike-price">${currency.format(bike.price)}</span>
        </div>
        <a class="bike-contact" href="tel:+15167954400" aria-label="Call about ${escapeHTML(title)}, stock ${escapeHTML(bike.stock)}">Ask about this ride <span aria-hidden="true">↗</span></a>
      </div>
    </article>`;
}

function renderInventory() {
  const visible = getVisibleInventory();
  resultCount.textContent = `${visible.length} featured ${visible.length === 1 ? "ride" : "rides"}`;
  grid.setAttribute("aria-busy", "false");

  if (visible.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <strong>No rides found.</strong>
        Try a different search or clear the current filters.
        <br><button type="button" id="clear-filters">Clear filters</button>
      </div>`;
    document.querySelector("#clear-filters").addEventListener("click", () => {
      searchInput.value = "";
      conditionFilter = "All";
      filterButtons.forEach((button) => {
        const active = button.dataset.condition === "All";
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      renderInventory();
      searchInput.focus();
    });
    return;
  }

  grid.innerHTML = visible.map(renderCard).join("");
}

async function loadInventory() {
  try {
    const response = await fetch("./island_powersports_listings.json");
    if (!response.ok) {
      throw new Error(`Inventory request failed (${response.status})`);
    }

    const listings = await response.json();
    if (!Array.isArray(listings) || listings.some((bike) =>
      !bike || !["New", "Used"].includes(bike.condition) ||
      !Number.isInteger(bike.year) || !Number.isFinite(bike.price) ||
      typeof bike.model !== "string" || typeof bike.stock !== "string"
    )) {
      throw new Error("Inventory data is not in the expected format");
    }

    inventory = listings;
    renderInventory();
  } catch (error) {
    console.error("Unable to load featured inventory:", error);
    resultCount.textContent = "Inventory is unavailable";
    grid.setAttribute("aria-busy", "false");
    grid.innerHTML = `
      <div class="error-state">
        <strong>We couldn't load the inventory.</strong>
        Please try again in a moment, or call Island Powersports at
        <a href="tel:+15167954400">(516) 795-4400</a>.
      </div>`;
  }
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    conditionFilter = button.dataset.condition;
    filterButtons.forEach((filterButton) => {
      const active = filterButton === button;
      filterButton.classList.toggle("is-active", active);
      filterButton.setAttribute("aria-pressed", String(active));
    });
    renderInventory();
  });
});

searchInput.addEventListener("input", renderInventory);
sortSelect.addEventListener("change", renderInventory);
document.querySelector("#current-year").textContent = new Date().getFullYear();
loadInventory();
