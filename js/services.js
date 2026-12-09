/* ============================================================
   Partify – services.js
   Services page: Load from JSON + Category Filter
   ============================================================ */

"use strict";

/** Menyimpan seluruh data service yang sudah di-fetch */
let allServices = [];

/* ===== LOAD SERVICES dari JSON ===== */
/**
 * Mengambil data services.json menggunakan Fetch API (async/await).
 * Menampilkan loading state, lalu merender card service.
 */
async function loadServices() {
  const grid  = document.getElementById("servicesFullGrid");
  const empty = document.getElementById("servicesEmpty");
  if (!grid) return;

  // Tampilkan loading state
  grid.innerHTML = `
    <div class="loading-state" style="grid-column:1/-1;">
      <div class="spinner-ring"></div>
      <span>Memuat layanan...</span>
    </div>`;

  try {
    // Fetch JSON — reuse fungsi dari main.js
    const response = await fetch("data/services.json");
    if (!response.ok) throw new Error("HTTP " + response.status);
    allServices = await response.json();

    renderServices(allServices);

  } catch (error) {
    console.error("Error loading services:", error);
    grid.innerHTML = `
      <div class="error-state" style="grid-column:1/-1;">
        ${svgIcon("alert")} Gagal memuat layanan. Pastikan file data/services.json tersedia.
        <button onclick="loadServices()">Coba lagi</button>
      </div>`;
  }
}

/* ===== RENDER SERVICE CARDS ===== */
/**
 * Merender array service ke dalam grid.
 * Dipanggil saat filter diubah atau saat data pertama kali dimuat.
 * @param {Array} services  - Array objek service
 */
function renderServices(services) {
  const grid  = document.getElementById("servicesFullGrid");
  const empty = document.getElementById("servicesEmpty");
  if (!grid) return;

  if (services.length === 0) {
    grid.innerHTML = "";
    if (empty) empty.classList.remove("hidden");
    return;
  }

  if (empty) empty.classList.add("hidden");

  // Buat card HTML untuk setiap service dan gabungkan
  grid.innerHTML = services.map(service => `
    <article class="service-full-card" data-category="${service.category}" aria-label="${service.name}">
      <div class="service-card-thumb">
        <img src="${service.image}" alt="${service.name}" loading="lazy"
             onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80';" />
      </div>
      <div class="service-card-body">
        <h4>${service.name}</h4>
        <p>${service.description}</p>
        <ul class="service-features-list" aria-label="Fitur layanan ${service.name}">
          ${service.features.map(f => `<li>${f}</li>`).join("")}
        </ul>
        ${service.startingPrice
          ? `<p class="service-price">Mulai dari <strong>Rp${Number(service.startingPrice).toLocaleString("id-ID")}</strong></p>`
          : ""
        }
        <a href="booking.html" class="btn btn-primary btn-sm">Book This Service</a>
      </div>
    </article>
  `).join("");
}

/* ===== CATEGORY FILTER ===== */
/**
 * Mendengarkan klik pada tombol filter.
 * Menyaring allServices berdasarkan kategori, lalu merender ulang.
 * Menggunakan DOM Manipulation + Event Handling.
 */
function initFilter() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      // Update active state
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter; // nilai: "all" | "decoration" | dll.

      if (filter === "all") {
        renderServices(allServices);
      } else {
        // Filter array: tampilkan hanya service yang cocok
        const filtered = allServices.filter(s => s.category === filter);
        renderServices(filtered);
      }
    });
  });
}

/* ===== INIT ===== */
document.addEventListener("DOMContentLoaded", () => {
  loadServices();
  initFilter();
});
