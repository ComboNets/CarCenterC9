const facebookUrl = "https://www.facebook.com/carcentercampo9/";
const whatsappUrl = "https://wa.me/595971222800";

const state = {
  vehicles: [],
  query: "",
  body: "all",
  make: "all",
  maxPrice: "all"
};

const formatPrice = (value, currency) =>
  new Intl.NumberFormat("es-PY", {
    style: "currency",
    currency,
    maximumFractionDigits: 0
  }).format(value);

const formatKm = (value) =>
  new Intl.NumberFormat("es-PY").format(value);

const byId = (id) => document.getElementById(id);

function optionFrom(value) {
  const option = document.createElement("option");
  option.value = value;
  option.textContent = value;
  return option;
}

function populateFilters(vehicles) {
  const bodies = [...new Set(vehicles.map((vehicle) => vehicle.body))].sort();
  const makes = [...new Set(vehicles.map((vehicle) => vehicle.make))].sort();

  bodies.forEach((body) => byId("bodyFilter").append(optionFrom(body)));
  makes.forEach((make) => byId("makeFilter").append(optionFrom(make)));
}

function updateBrandButtons() {
  document.querySelectorAll("[data-brand]").forEach((button) => {
    const isActive = state.make === button.dataset.brand;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function vehicleMatches(vehicle) {
  const searchable = [
    vehicle.make,
    vehicle.model,
    vehicle.year,
    vehicle.fuel,
    vehicle.transmission,
    vehicle.body,
    vehicle.condition,
    ...vehicle.highlights
  ].join(" ").toLowerCase();

  const matchesSearch = searchable.includes(state.query.toLowerCase());
  const matchesBody = state.body === "all" || vehicle.body === state.body;
  const matchesMake = state.make === "all" || vehicle.make === state.make;
  const matchesPrice = state.maxPrice === "all" || vehicle.price <= Number(state.maxPrice);

  return matchesSearch && matchesBody && matchesMake && matchesPrice;
}

function renderVehicles() {
  const grid = byId("vehicleGrid");
  const vehicles = state.vehicles
    .filter(vehicleMatches)
    .sort((a, b) => Number(b.featured) - Number(a.featured) || b.year - a.year);

  grid.innerHTML = "";
  byId("resultCount").textContent = `${vehicles.length} ${vehicles.length === 1 ? "vehiculo" : "vehiculos"}`;
  updateBrandButtons();

  if (!vehicles.length) {
    grid.innerHTML = '<p class="empty-state">No encontramos unidades con esos filtros. Proba con otra marca, tipo o presupuesto.</p>';
    return;
  }

  const fragment = document.createDocumentFragment();

  vehicles.forEach((vehicle) => {
    const card = document.createElement("article");
    const vehicleMessage = encodeURIComponent(`Hola Car Center Campo 9, quiero consultar por ${vehicle.year} ${vehicle.make} ${vehicle.model}.`);
    card.className = "vehicle-card";
    card.innerHTML = `
      <div class="vehicle-image">
        <img src="${vehicle.image}" alt="${vehicle.year} ${vehicle.make} ${vehicle.model}" loading="lazy">
        ${vehicle.featured ? '<span class="badge">Destacado</span>' : ""}
        <span class="status ${vehicle.status === "Reservado" ? "reserved" : ""}">${vehicle.status}</span>
      </div>
      <div class="vehicle-body">
        <div class="vehicle-title">
          <div>
            <h3>${vehicle.year} ${vehicle.make} ${vehicle.model}</h3>
            <span>${vehicle.condition}</span>
          </div>
          <strong class="price">${formatPrice(vehicle.price, vehicle.currency)}</strong>
        </div>
        <ul class="specs">
          <li>${formatKm(vehicle.mileageKm)} km</li>
          <li>${vehicle.fuel}</li>
          <li>${vehicle.transmission}</li>
          <li>${vehicle.body}</li>
        </ul>
        <ul class="chips">
          ${vehicle.highlights.map((highlight) => `<li>${highlight}</li>`).join("")}
        </ul>
        <a class="btn primary" href="${whatsappUrl}?text=${vehicleMessage}" target="_blank" rel="noopener" aria-label="Consultar por ${vehicle.year} ${vehicle.make} ${vehicle.model}">Consultar unidad</a>
      </div>
    `;
    fragment.append(card);
  });

  grid.append(fragment);
}

function bindFilters() {
  byId("searchInput").addEventListener("input", (event) => {
    state.query = event.target.value.trim();
    renderVehicles();
  });

  byId("bodyFilter").addEventListener("change", (event) => {
    state.body = event.target.value;
    renderVehicles();
  });

  byId("makeFilter").addEventListener("change", (event) => {
    state.make = event.target.value;
    renderVehicles();
  });

  byId("priceFilter").addEventListener("change", (event) => {
    state.maxPrice = event.target.value;
    renderVehicles();
  });

  byId("resetFilters").addEventListener("click", () => {
    state.query = "";
    state.body = "all";
    state.make = "all";
    state.maxPrice = "all";
    byId("searchInput").value = "";
    byId("bodyFilter").value = "all";
    byId("makeFilter").value = "all";
    byId("priceFilter").value = "all";
    renderVehicles();
  });

  document.querySelectorAll("[data-brand]").forEach((button) => {
    button.addEventListener("click", () => {
      const brand = button.dataset.brand;
      state.query = "";
      state.make = state.make === brand ? "all" : brand;
      byId("searchInput").value = "";
      byId("makeFilter").value = state.make;
      renderVehicles();
      byId("inventario").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function bindQuoteForm() {
  document.querySelectorAll(".quote-form, .contact-form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const note = form.querySelector(".form-note");
      const message = [
        "Hola Car Center Campo 9, quiero una cotizacion.",
        `Nombre: ${data.get("name")}`,
        `Telefono: ${data.get("phone")}`,
        `Vehiculo: ${data.get("interest") || "A definir"}`,
        `Servicio: ${data.get("service") || "Consulta comercial"}`,
        `Entrega o presupuesto: ${data.get("budget") || "A definir"}`,
        `Mensaje: ${data.get("message") || "A definir"}`
      ].join("\n");

      if (note) note.textContent = "Listo. Se abrio WhatsApp para continuar la consulta.";
      window.open(`${whatsappUrl}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
    });
  });
}

async function loadInventory() {
  try {
    const response = await fetch("inventory.json");
    if (!response.ok) throw new Error("Inventory request failed");
    state.vehicles = await response.json();
  } catch (error) {
    console.error(error);
    byId("vehicleGrid").innerHTML = '<p class="empty-state">No se pudo cargar el inventario. Revisa inventory.json.</p>';
    return;
  }

  populateFilters(state.vehicles);
  renderVehicles();
}

document.addEventListener("DOMContentLoaded", () => {
  byId("year").textContent = new Date().getFullYear();
  bindFilters();
  bindQuoteForm();
  loadInventory();
});
