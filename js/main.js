/* ============================================================
   Partify – main.js
   Global JavaScript: Navbar, Smooth Scroll, Dynamic Content
   ============================================================ */

/* ===== UTILITY: Inline SVG Icons (Lucide-style, konsisten) ===== */
const PARTIFY_ICONS = {
  check: '<path d="M20 6 9 17l-5-5"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13"/><path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7"/><path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5"/>',
};
/**
 * Membuat inline SVG ikon dengan gaya konsisten.
 * @param {string} name - Kunci ikon (check, arrow, alert, gift)
 * @param {string} [cls] - Class tambahan
 * @returns {string} markup SVG
 */
function svgIcon(name, cls) {
  return `<svg class="icon${cls ? " " + cls : ""}" viewBox="0 0 24 24" aria-hidden="true">${PARTIFY_ICONS[name] || ""}</svg>`;
}

/* ===== UTILITY: Format Rupiah ===== */
/**
 * Mengubah angka menjadi format mata uang Rupiah.
 * @param {number} amount
 * @returns {string}  "Rp1.000.000"
 */
function formatRupiah(amount) {
  return "Rp" + Number(amount).toLocaleString("id-ID");
}

/* ===== UTILITY: Base path untuk Fetch JSON ===== */
/**
 * Mengembalikan base URL yang benar, baik di localhost maupun Vercel.
 * Karena semua file statis, cukup gunakan path relatif dari root.
 */
function getDataPath(filename) {
  // Mendukung struktur folder: partify/data/file.json
  return "data/" + filename;
}

/* ===== NAVBAR: Sticky scroll shadow ===== */
const navbar = document.getElementById("navbar");
if (navbar) {
  window.addEventListener("scroll", () => {
    // Tambah class "scrolled" setelah scroll 60px agar shadow muncul
    if (window.scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
}

/* ===== NAVBAR: Hamburger menu toggle ===== */
const hamburger = document.getElementById("hamburger");
const mobileNav  = document.getElementById("mobileNav");

if (hamburger && mobileNav) {
  /**
   * Membuka atau menutup mobile nav saat hamburger diklik.
   * Menggunakan aria-expanded untuk aksesibilitas.
   */
  hamburger.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", isOpen);
  });

  // Tutup mobile nav saat link dipilih
  mobileNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });

  // Tutup mobile nav saat klik di luar navbar
  document.addEventListener("click", (e) => {
    if (!navbar.contains(e.target)) {
      mobileNav.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    }
  });
}

/* ===== SMOOTH SCROLL untuk anchor link ===== */
document.querySelectorAll("a[href^='#']").forEach(anchor => {
  anchor.addEventListener("click", (e) => {
    const targetId = anchor.getAttribute("href");
    if (targetId === "#") return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

/* ===== FETCH HELPER dengan Loading & Error State ===== */
/**
 * Mengambil data JSON dari file lokal menggunakan Fetch API.
 * Implementasi async/await dengan try/catch untuk error handling.
 *
 * @param {string} filename  - Nama file JSON (e.g., "packages.json")
 * @returns {Promise<any>}
 */
async function fetchJSON(filename) {
  const url = getDataPath(filename);
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Gagal memuat ${filename}: HTTP ${response.status}`);
  }
  return await response.json();
}

/* ===== LOAD SERVICES PREVIEW (index.html) ===== */
async function loadServicesPreview() {
  const grid = document.getElementById("servicesPreviewGrid");
  if (!grid) return; // Keluar jika elemen tidak ada di halaman ini

  try {
    const services = await fetchJSON("services.json");

    // Hanya tampilkan 9 layanan pertama di homepage (3 baris grid)
    const preview = services.slice(0, 9);

    grid.innerHTML = preview.map(service => `
      <div class="service-card">
        <div class="service-card-img-wrap">
          <img src="${service.image}" alt="${service.name}" class="service-card-img" loading="lazy"
               onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80';" />
        </div>
        <h4>${service.name}</h4>
        <p>${service.description}</p>
        <a href="services.html" class="btn btn-secondary btn-sm">Learn More ${svgIcon("arrow")}</a>
      </div>
    `).join("");

  } catch (error) {
    console.error("Error loading services:", error);
    grid.innerHTML = `<div class="error-state" style="grid-column:1/-1;">
      ${svgIcon("alert")} Gagal memuat layanan. <button onclick="loadServicesPreview()">Coba lagi</button>
    </div>`;
  }
}

/* ===== LOAD PACKAGES PREVIEW (index.html) ===== */
async function loadPackagesPreview() {
  const grid = document.getElementById("packagesPreviewGrid");
  if (!grid) return;

  try {
    const packages = await fetchJSON("packages.json");

    grid.innerHTML = packages.map(pkg => `
      <div class="package-card ${pkg.badge === 'Popular' ? 'featured' : ''}">
        ${pkg.badge ? `<span class="package-badge"><span class="badge badge-popular">${pkg.badge}</span></span>` : ""}
        <h3>${pkg.name}</h3>
        <div class="package-price">${formatRupiah(pkg.price)}</div>
        <p class="package-price-label">/ event</p>
        <p class="package-desc">${pkg.description}</p>
        <ul class="package-features">
          ${pkg.features.map(f => `<li>${f}</li>`).join("")}
        </ul>
        <div class="package-actions">
          <a href="packages.html" class="btn btn-secondary btn-sm btn-block">View Details</a>
          <a href="booking.html?package=${pkg.slug}" class="btn btn-primary btn-sm btn-block">Book This Package</a>
        </div>
      </div>
    `).join("");

  } catch (error) {
    console.error("Error loading packages:", error);
    grid.innerHTML = `<div class="error-state" style="grid-column:1/-1;">
      ${svgIcon("alert")} Gagal memuat paket. <button onclick="loadPackagesPreview()">Coba lagi</button>
    </div>`;
  }
}

/* ===== LOAD TESTIMONIALS (index.html) ===== */
async function loadTestimonials() {
  const grid = document.getElementById("testimonialsGrid");
  if (!grid) return;

  try {
    const testimonials = await fetchJSON("testimonials.json");

    // Render bintang sesuai rating (SVG, konsisten & profesional)
    function renderStars(rating) {
      const starPath = '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>';
      let out = "";
      for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
          out += `<svg viewBox="0 0 24 24" aria-hidden="true" style="fill:var(--color-gold);">${starPath}</svg>`;
        } else {
          out += `<svg viewBox="0 0 24 24" aria-hidden="true" style="fill:none;stroke:var(--color-gold);stroke-width:1.5;">${starPath}</svg>`;
        }
      }
      return out;
    }

    // Ambil inisial dari nama untuk avatar
    function getInitials(name) {
      return name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
    }

    grid.innerHTML = testimonials.map(t => `
      <div class="testimonial-card">
        <div class="testimonial-header">
          <div class="testimonial-avatar" aria-hidden="true">${getInitials(t.name)}</div>
          <div>
            <div class="testimonial-name">${t.name}</div>
            <div class="testimonial-event">${t.eventType}</div>
            <div class="stars" aria-label="Rating ${t.rating} dari 5">${renderStars(t.rating)}</div>
          </div>
        </div>
        <p class="testimonial-review">"${t.review}"</p>
      </div>
    `).join("");

  } catch (error) {
    console.error("Error loading testimonials:", error);
    grid.innerHTML = `<div class="error-state" style="grid-column:1/-1;">
      ${svgIcon("alert")} Gagal memuat testimoni.
    </div>`;
  }
}

/* ===== INIT: Jalankan semua loader saat DOM siap ===== */
document.addEventListener("DOMContentLoaded", () => {
  loadServicesPreview();
  loadPackagesPreview();
  loadTestimonials();
});
