function initVehiclePage() {
  const id = new URLSearchParams(location.search).get("id");
  const v =
    (window.ALL_STAR_INVENTORY || []).find((x) => x.id === id) ||
    (window.ALL_STAR_INVENTORY || [])[0];
  if (!v || !document.getElementById("vehiclePage")) return;
  document.title = `${v.year} ${v.make} ${v.model} | All Star Auto Group`;
  const money = (n) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(n);
  document.getElementById("vehiclePage").innerHTML =
    `<section class="page-hero"><div class="container"><div class="breadcrumbs"><a href="index.html">Home</a> / <a href="inventory.html">Inventory</a></div><h1>${v.year} ${v.make} ${v.model}</h1></div></section><section class="section"><div class="container details-layout"><div><div class="main-gallery"><img id="mainVehiclePhoto" src="${v.photos[0]}" alt="${v.year} ${v.make} ${v.model}"></div><div class="thumb-row">${v.photos.map((p, i) => `<button class="${i === 0 ? "active" : ""}" onclick="showPhoto('${p}',this)"><img src="${p}" alt="Vehicle photo ${i + 1}"></button>`).join("")}</div><div class="card" style="margin-top:24px"><h3>Vehicle Specifications</h3><div class="spec-grid">${[
      ["Mileage", v.mileage.toLocaleString() + " miles"],
      ["Body Style", v.body],
      ["Engine", v.engine],
      ["Transmission", v.transmission],
      ["Drivetrain", v.drivetrain],
      ["Fuel", v.fuel],
      ["Exterior", v.exterior],
      ["Interior", v.interior],
      ["VIN", v.vin],
      ["Stock", v.stock],
    ]
      .map((x) => `<div class="spec"><b>${x[0]}</b>${x[1]}</div>`)
      .join(
        "",
      )}</div></div><div class="card" style="margin-top:24px"><h3>Popular Features</h3><ul class="feature-grid">${v.features.map((f) => `<li><i class="fa-solid fa-check" style="color:var(--red)"></i> ${f}</li>`).join("")}</ul></div></div><aside class="detail-sidebar"><span class="eyebrow">${v.badge}</span><h2 style="color:var(--navy);margin:.4rem 0">${v.year} ${v.make} ${v.model}</h2><div class="detail-price">${money(v.price)}</div><p style="color:var(--slate);margin:8px 0 18px">${v.mileage.toLocaleString()} miles · ${v.drivetrain} · ${v.transmission}</p><div class="card" style="box-shadow:none;background:var(--soft);padding:16px"><b style="color:var(--navy)">CARFAX</b><p>${v.carfax}</p></div><div style="display:grid;gap:9px;margin-top:16px"><a class="btn" href="contact.html?vehicle=${encodeURIComponent(v.year + " " + v.make + " " + v.model)}">Schedule Test Drive</a><a class="btn navy" href="finance.html?price=${v.price}&vehicle=${encodeURIComponent(v.year + " " + v.make + " " + v.model)}">Apply for Financing</a><a class="btn outline" href="tel:+13304235090"><i class="fa-solid fa-phone"></i> Call 330-423-5090</a><button class="btn outline" onclick="window.print()"><i class="fa-solid fa-print"></i> Print Vehicle</button></div></aside></div></section>`;
}
function showPhoto(src, btn) {
  document.getElementById("mainVehiclePhoto").src = src;
  document
    .querySelectorAll(".thumb-row button")
    .forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
}
document.addEventListener("DOMContentLoaded", () =>
  setTimeout(initVehiclePage, 0),
);
