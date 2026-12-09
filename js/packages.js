/* ============================================================
   Partify – packages.js
   Packages page: Load, Render, Comparison Table, Recommendation
   ============================================================ */

"use strict";

let packagesData = [];

/* ===== LOAD & RENDER PACKAGES ===== */
/**
 * Mengambil packages.json dan merender kartu paket serta tabel perbandingan.
 */
async function loadPackages() {
  const grid = document.getElementById("packagesFullGrid");
  if (!grid) return;

  grid.innerHTML = `
    <div class="loading-state" style="grid-column:1/-1;">
      <div class="spinner-ring"></div>
      <span>Memuat paket...</span>
    </div>`;

  try {
    const response = await fetch("data/packages.json");
    if (!response.ok) throw new Error("HTTP " + response.status);
    packagesData = await response.json();

    renderPackageCards(packagesData, grid);
    renderComparisonTable(packagesData);

  } catch (error) {
    console.error("Error loading packages:", error);
    grid.innerHTML = `
      <div class="error-state" style="grid-column:1/-1;">
        ${svgIcon("alert")} Gagal memuat paket. <button onclick="loadPackages()">Coba lagi</button>
      </div>`;
  }
}

/* ===== RENDER PACKAGE CARDS ===== */
function renderPackageCards(packages, container) {
  container.innerHTML = packages.map(pkg => `
    <div class="package-card ${pkg.badge === "Popular" ? "featured" : ""}" aria-label="${pkg.name}">
      ${pkg.badge ? `<span class="package-badge"><span class="badge badge-popular">${pkg.badge}</span></span>` : ""}

      <h3>${pkg.name}</h3>
      <div class="package-price">Rp${Number(pkg.price).toLocaleString("id-ID")}</div>
      <p class="package-price-label">/ event  •  ${pkg.serviceCount} layanan termasuk</p>
      <p class="package-desc">${pkg.description}</p>
      <p style="font-size:.82rem;color:var(--color-text-light);margin-bottom:.75rem;">
        <em>${pkg.bestFor}</em>
      </p>

      <ul class="package-features" aria-label="Fitur ${pkg.name}">
        ${pkg.features.map(f => `<li>${f}</li>`).join("")}
      </ul>

      <div class="package-actions">
        <a href="booking.html?package=${pkg.slug}" class="btn btn-primary btn-sm btn-block">
          Book ${pkg.name}
        </a>
      </div>
    </div>
  `).join("");
}

/* ===== COMPARISON TABLE ===== */
/**
 * Membuat baris tabel perbandingan dari data comparison masing-masing paket.
 * Menggunakan DOM Manipulation untuk mengisi tbody.
 */
function renderComparisonTable(packages) {
  const tbody = document.getElementById("comparisonTableBody");
  if (!tbody || packages.length === 0) return;

  // Ambil semua feature keys dari paket pertama
  const featureKeys = Object.keys(packages[0].comparison);

  tbody.innerHTML = featureKeys.map(key => {
    const cells = packages.map((pkg, idx) => {
      const val = pkg.comparison[key];
      const isIncluded = val && val !== "—";
      const isFeatured = idx === 1; // Sweet Party = kolom featured
      return `
        <td ${isFeatured ? 'class="featured-col"' : ""}>
          ${isIncluded
            ? `<span class="check">${svgIcon("check")}</span> <span style="font-size:.88rem;">${val}</span>`
            : `<span class="dash">—</span>`
          }
        </td>`;
    }).join("");

    return `
      <tr>
        <td><strong>${key}</strong></td>
        ${cells}
      </tr>`;
  }).join("");

  // Tambah baris harga di akhir
  const priceCells = packages.map((pkg, idx) => `
    <td ${idx === 1 ? 'class="featured-col"' : ""} style="font-weight:700;color:var(--color-primary-dark);">
      Rp${Number(pkg.price).toLocaleString("id-ID")}
    </td>`).join("");

  tbody.innerHTML += `
    <tr style="background:var(--tint-primary);">
      <td><strong>Harga</strong></td>
      ${priceCells}
    </tr>`;
}

/* ===== BUDGET RECOMMENDATION ===== */
/**
 * Merekomendasikan paket berdasarkan budget pengguna.
 * Logic:
 *   < 750.000      → Basic Party
 *   750k – 1.5jt   → Sweet Party
 *   > 1.500.000    → Luxury Party
 */
function initBudgetRecommendation() {
  const form   = document.getElementById("budgetForm");
  const input  = document.getElementById("budgetInput");
  const result = document.getElementById("recommendationResult");

  if (!form || !input || !result) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // Mencegah reload halaman (preventDefault)

    const budget = parseInt(input.value, 10);

    // Validasi input
    if (!budget || budget <= 0) {
      input.style.borderColor = "var(--color-error)";
      return;
    }
    input.style.borderColor = "";

    // Tentukan rekomendasi paket
    let recommended;
    if (budget < 750000) {
      recommended = packagesData.find(p => p.slug === "basic");
    } else if (budget <= 1500000) {
      recommended = packagesData.find(p => p.slug === "sweet");
    } else {
      recommended = packagesData.find(p => p.slug === "luxury");
    }

    if (!recommended) {
      // Fallback jika data belum ter-load
      result.innerHTML = `<div class="error-state" style="display:inline-flex;">Data paket belum tersedia, coba lagi.</div>`;
      result.classList.add("visible");
      return;
    }

    // Render hasil rekomendasi
    result.innerHTML = `
      <div class="recommendation-result-card">
        <div class="result-icon">${svgIcon("gift")}</div>
        <h4 style="color:var(--color-primary);margin-bottom:.25rem;">${recommended.name}</h4>
        <div style="font-size:1.3rem;font-weight:700;color:var(--color-primary);margin-bottom:.5rem;">
          Rp${Number(recommended.price).toLocaleString("id-ID")}
        </div>
        <p style="font-size:.88rem;color:var(--color-text-light);margin-bottom:1rem;">
          ${recommended.description}
        </p>
        <a href="booking.html?package=${recommended.slug}" class="btn btn-primary btn-sm">
          Book ${recommended.name}
        </a>
      </div>`;
    result.classList.add("visible");

    // Scroll agar hasil terlihat
    result.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

/* ===== INIT ===== */
document.addEventListener("DOMContentLoaded", () => {
  loadPackages();
  initBudgetRecommendation();
});
