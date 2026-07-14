const INVENTORY = window.ALL_STAR_INVENTORY || [];
const state = {
  search: "",
  make: "all",
  body: "all",
  sort: "newest",
  maxPrice: "all",
  savedOnly: false,
  page: 1,
  perPage: 12,
};
let compare = JSON.parse(localStorage.getItem("asagCompare") || "[]");
let saved = JSON.parse(localStorage.getItem("asagSaved") || "[]");
let slideTimers = [];
const money = (n) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
function vehicleCard(v) {
  const fav = saved.includes(v.id);
  const cmp = compare.includes(v.id);
  return `<article class="vehicle-card reveal"><div class="vehicle-media"><img id="slide-${v.id}" src="${v.photos[0]}" alt="${v.year} ${v.make} ${v.model}"><span class="badge-top">${v.badge}</span><button class="icon-btn ${fav ? "active" : ""}" onclick="toggleSaved('${v.id}',this)" aria-label="Save"><i class="fa-${fav ? "solid" : "regular"} fa-heart"></i></button></div><div class="vehicle-body"><h3>${v.year} ${v.make} ${v.model}</h3><div class="vehicle-price">${money(v.price)}</div><div class="vehicle-meta"><span><i class="fa-solid fa-gauge-high"></i> ${v.mileage.toLocaleString()} mi</span><span>Stock ${v.stock}</span></div><div class="chip-row"><span class="chip">${v.body}</span><span class="chip">${v.drivetrain}</span><span class="chip">CARFAX</span></div><div class="card-actions"><a class="btn small" href="vehicle.html?id=${v.id}">View Details</a><button class="btn small ${cmp ? "" : "navy"}" onclick="toggleCompare('${v.id}')">${cmp ? "Added" : "Compare"}</button></div></div></article>`;
}
function filtered() {
  let a = INVENTORY.filter(
    (v) =>
      `${v.year} ${v.make} ${v.model} ${v.body}`
        .toLowerCase()
        .includes(state.search) &&
      (state.make === "all" || v.make === state.make) &&
      (state.body === "all" || v.body === state.body) &&
      (state.maxPrice === "all" || v.price <= +state.maxPrice) &&
      (!state.savedOnly || saved.includes(v.id)),
  );
  if (state.sort === "newest") a.sort((x, y) => y.year - x.year);
  if (state.sort === "oldest") a.sort((x, y) => x.year - y.year);
  if (state.sort === "lowprice") a.sort((x, y) => x.price - y.price);
  if (state.sort === "highprice") a.sort((x, y) => y.price - x.price);
  if (state.sort === "lowmiles") a.sort((x, y) => x.mileage - y.mileage);
  return a;
}
function renderInventory({ featured = false } = {}) {
  slideTimers.forEach(clearInterval);
  slideTimers = [];
  const grid = document.getElementById("vehicleGrid");
  if (!grid) return;
  let list = featured
    ? INVENTORY.filter((v) => v.featured).slice(0, 8)
    : filtered();
  const total = list.length;
  if (!featured) {
    document.getElementById("resultCount").textContent =
      `${total} vehicle${total === 1 ? "" : "s"} found`;
    const start = (state.page - 1) * state.perPage;
    list = list.slice(start, start + state.perPage);
  }
  grid.innerHTML = list.length
    ? list.map(vehicleCard).join("")
    : '<div class="card" style="grid-column:1/-1;text-align:center"><h3>No vehicles found</h3><p>Try changing your filters.</p></div>';
  grid
    .querySelectorAll(".reveal")
    .forEach((el) => window.revealObserver?.observe(el));
  list.forEach((v) => {
    if (v.photos.length > 1) {
      let i = 0;
      slideTimers.push(
        setInterval(() => {
          const img = document.getElementById(`slide-${v.id}`);
          if (img) {
            i = (i + 1) % v.photos.length;
            img.src = v.photos[i];
          }
        }, 3500),
      );
    }
  });
  renderCompareBar();
}
function bindFilters() {
  const map = {
    search: "input",
    make: "change",
    body: "change",
    sort: "change",
    maxPrice: "change",
  };
  Object.entries(map).forEach(([id, evt]) =>
    document.getElementById(id)?.addEventListener(evt, (e) => {
      state[id] =
        id === "search" ? e.target.value.toLowerCase().trim() : e.target.value;
      state.page = 1;
      renderInventory();
    }),
  );
  document.getElementById("savedOnly")?.addEventListener("change", (e) => {
    state.savedOnly = e.target.checked;
    renderInventory();
  });
  document.getElementById("resetFilters")?.addEventListener("click", () => {
    Object.assign(state, {
      search: "",
      make: "all",
      body: "all",
      sort: "newest",
      maxPrice: "all",
      savedOnly: false,
      page: 1,
    });
    ["search", "make", "body", "sort", "maxPrice"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.value = state[id];
    });
    const s = document.getElementById("savedOnly");
    if (s) s.checked = false;
    renderInventory();
  });
}
function toggleSaved(id, btn) {
  saved = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id];
  localStorage.setItem("asagSaved", JSON.stringify(saved));
  btn?.classList.toggle("active");
  btn?.querySelector("i")?.classList.toggle("fa-regular");
  btn?.querySelector("i")?.classList.toggle("fa-solid");
  toast(saved.includes(id) ? "Vehicle saved" : "Vehicle removed");
}
function toggleCompare(id) {
  if (compare.includes(id)) compare = compare.filter((x) => x !== id);
  else {
    if (compare.length >= 3) return toast("Compare up to 3 vehicles");
    compare.push(id);
  }
  localStorage.setItem("asagCompare", JSON.stringify(compare));
  renderInventory({ featured: document.body.dataset.page === "home" });
}
function renderCompareBar() {
  let bar = document.getElementById("compareBar");
  if (!bar) {
    document.body.insertAdjacentHTML(
      "beforeend",
      '<div class="compare-bar" id="compareBar"><div><strong>Compare vehicles</strong><div class="compare-items" id="compareItems"></div></div><div><button class="btn small light" onclick="openCompare()">Compare</button> <button class="btn small outline" style="color:#fff;border-color:#fff" onclick="clearCompare()">Clear</button></div></div>',
    );
    bar = document.getElementById("compareBar");
  }
  bar.classList.toggle("show", compare.length > 0);
  document.getElementById("compareItems").innerHTML = compare
    .map((id) => {
      const v = INVENTORY.find((x) => x.id === id);
      return `<span class="compare-pill">${v.year} ${v.make} ${v.model}</span>`;
    })
    .join("");
}
function clearCompare() {
  compare = [];
  localStorage.setItem("asagCompare", "[]");
  renderInventory({ featured: document.body.dataset.page === "home" });
}
function openCompare() {
  const vs = compare.map((id) => INVENTORY.find((v) => v.id === id));
  if (vs.length < 2) return toast("Select at least 2 vehicles");
  const rows = [
    "price",
    "mileage",
    "body",
    "engine",
    "transmission",
    "drivetrain",
    "fuel",
  ];
  const label = {
    price: "Price",
    mileage: "Mileage",
    body: "Body Style",
    engine: "Engine",
    transmission: "Transmission",
    drivetrain: "Drivetrain",
    fuel: "Fuel",
  };
  document.body.insertAdjacentHTML(
    "beforeend",
    `<div class="modal open" id="compareModal" onclick="if(event.target===this)this.remove()"><div class="modal-card"><button class="modal-close" onclick="document.getElementById('compareModal').remove()">×</button><h2 class="section-title" style="font-size:2rem">Vehicle Comparison</h2><div style="overflow:auto"><table class="compare-table"><tr><th>Vehicle</th>${vs.map((v) => `<th>${v.year} ${v.make}<br>${v.model}</th>`).join("")}</tr>${rows.map((r) => `<tr><th>${label[r]}</th>${vs.map((v) => `<td>${r === "price" ? money(v[r]) : r === "mileage" ? v[r].toLocaleString() + " mi" : v[r]}</td>`).join("")}</tr>`).join("")}</table></div></div></div>`,
  );
}
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    bindFilters();
    renderInventory({ featured: document.body.dataset.page === "home" });
  }, 0);
});
