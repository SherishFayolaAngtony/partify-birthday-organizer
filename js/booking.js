/* ============================================================
   Partify – booking.js
   Booking Form: Package Load, Live Calculation, Validation, Confirmation
   ============================================================ */

"use strict";

/* ===== STATE ===== */
let selectedPackage  = null;  // Objek paket yang dipilih
let packagesData     = [];    // Data dari packages.json
const addOnPrices    = {      // Harga add-on (duplikat dari HTML untuk JS calculation)
  extra_decoration: 200000,
  extra_catering:   300000,
  photography:      300000,
  entertainment:    400000,
  custom_cake:      350000,
};
const addOnLabels = {
  extra_decoration: "Extra Decoration",
  extra_catering:   "Extra Catering",
  photography:      "Photography",
  entertainment:    "Entertainment",
  custom_cake:      "Custom Birthday Cake",
};

/* ===== LOAD PACKAGES KE FORM ===== */
/**
 * Mengambil packages.json dan merender package radio cards di form booking.
 * Juga memeriksa URL param ?package=slug untuk pre-select.
 */
async function loadBookingPackages() {
  const grid = document.getElementById("packageRadioGrid");
  if (!grid) return;

  try {
    const response = await fetch("data/packages.json");
    if (!response.ok) throw new Error("HTTP " + response.status);
    packagesData = await response.json();

    // Render radio cards
    grid.innerHTML = packagesData.map(pkg => `
      <label class="package-radio-card" for="pkg_${pkg.slug}" aria-label="${pkg.name} - Rp${Number(pkg.price).toLocaleString("id-ID")}">
        <input type="radio" id="pkg_${pkg.slug}" name="selectedPackage" value="${pkg.slug}" />
        <span class="package-radio-label">${pkg.name}</span>
        <span class="package-radio-price">Rp${Number(pkg.price).toLocaleString("id-ID")}</span>
      </label>
    `).join("");

    // Event listener untuk setiap radio
    grid.querySelectorAll("input[type='radio']").forEach(radio => {
      radio.addEventListener("change", () => {
        // Update visual state
        grid.querySelectorAll(".package-radio-card").forEach(c => c.classList.remove("checked"));
        radio.closest(".package-radio-card").classList.add("checked");

        // Set selected package
        selectedPackage = packagesData.find(p => p.slug === radio.value);
        updateSummary();

        // Clear error jika ada
        const errEl = document.getElementById("packageError");
        if (errEl) { errEl.textContent = ""; errEl.classList.remove("visible"); }
      });
    });

    // Pre-select dari URL parameter (e.g., ?package=sweet)
    const urlParams = new URLSearchParams(window.location.search);
    const preSelect = urlParams.get("package");
    if (preSelect) {
      const radio = document.getElementById("pkg_" + preSelect);
      if (radio) {
        radio.checked = true;
        radio.closest(".package-radio-card").classList.add("checked");
        selectedPackage = packagesData.find(p => p.slug === preSelect);
        updateSummary();
      }
    }

  } catch (error) {
    console.error("Error loading booking packages:", error);
    grid.innerHTML = `<div class="error-state" style="grid-column:1/-1;">
      ${svgIcon("alert")} Gagal memuat paket. <button onclick="loadBookingPackages()">Coba lagi</button>
    </div>`;
  }
}

/* ===== LIVE BOOKING SUMMARY UPDATE ===== */
/**
 * Memperbarui ringkasan booking secara real-time setiap kali pengguna
 * mengubah pilihan paket, tambahan layanan, atau field input.
 */
function updateSummary() {
  // Personal info
  const name     = document.getElementById("fullName")?.value.trim()    || "—";
  const date     = document.getElementById("eventDate")?.value          || "";
  const location = document.getElementById("eventLocation")?.value.trim()|| "—";
  const guests   = document.getElementById("guestCount")?.value          || "—";

  document.getElementById("sumName").textContent     = name    || "—";
  document.getElementById("sumLocation").textContent = location || "—";
  document.getElementById("sumGuests").textContent   = guests ? `${guests} tamu` : "—";
  document.getElementById("sumDate").textContent     = date
    ? new Date(date).toLocaleDateString("id-ID", { weekday:"long", day:"numeric", month:"long", year:"numeric" })
    : "—";

  // Package price
  const pkgPrice = selectedPackage ? selectedPackage.price : 0;
  document.getElementById("sumPackage").textContent      = selectedPackage ? selectedPackage.name : "Belum dipilih";
  document.getElementById("sumPackagePrice").textContent = `Rp${pkgPrice.toLocaleString("id-ID")}`;

  // Add-ons
  const addonsContainer = document.getElementById("addonsSummaryList");
  addonsContainer.innerHTML = "";
  let addonTotal = 0;

  document.querySelectorAll("input[name='addons']:checked").forEach(cb => {
    const val   = cb.value;
    const price = addOnPrices[val] || 0;
    addonTotal += price;

    const row = document.createElement("div");
    row.className = "summary-row";
    row.innerHTML = `
      <span class="label">${addOnLabels[val] || val}</span>
      <span class="value">+Rp${price.toLocaleString("id-ID")}</span>
    `;
    addonsContainer.appendChild(row);
  });

  // Total
  const total = pkgPrice + addonTotal;
  document.getElementById("sumTotal").textContent = `Rp${total.toLocaleString("id-ID")}`;
}

/* ===== ATTACH LIVE UPDATE LISTENERS ===== */
function attachSummaryListeners() {
  // Update summary saat field input berubah
  const watchFields = ["fullName", "eventDate", "eventLocation", "guestCount"];
  watchFields.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", updateSummary);
  });

  // Update saat add-on dicentang/dilepas
  document.querySelectorAll("input[name='addons']").forEach(cb => {
    cb.addEventListener("change", () => {
      // Update visual checkbox label
      const label = cb.closest(".addon-checkbox");
      if (label) label.classList.toggle("checked", cb.checked);
      updateSummary();
    });
  });
}

/* ===== FORM VALIDATION ===== */
/**
 * Memvalidasi seluruh form sebelum submit.
 * Menggunakan fungsi dari validation.js.
 * @returns {boolean} true jika semua valid
 */
function validateBookingForm() {
  const V = window.PartifyValidation;
  if (!V) return true; // Fallback jika validation.js belum dimuat

  let isValid = true;

  if (!V.validateName(document.getElementById("fullName")?.value, "fullName")) isValid = false;
  if (!V.validateEmail(document.getElementById("email")?.value, "email")) isValid = false;
  if (!V.validatePhone(document.getElementById("phone")?.value, "phone")) isValid = false;
  if (!V.validateRequired(document.getElementById("birthdayPerson")?.value, "birthdayPerson", "Nama yang berulang tahun")) isValid = false;
  if (!V.validatePositiveNumber(document.getElementById("birthdayAge")?.value, "birthdayAge", "Usia")) isValid = false;
  if (!V.validateDate(document.getElementById("eventDate")?.value, "eventDate")) isValid = false;
  if (!V.validateRequired(document.getElementById("eventTime")?.value, "eventTime", "Waktu acara")) isValid = false;
  if (!V.validateRequired(document.getElementById("eventLocation")?.value, "eventLocation", "Lokasi acara")) isValid = false;
  if (!V.validatePositiveNumber(document.getElementById("guestCount")?.value, "guestCount", "Jumlah tamu")) isValid = false;
  if (!V.validatePositiveNumber(document.getElementById("budget")?.value, "budget", "Budget")) isValid = false;

  // Validasi paket dipilih
  if (!selectedPackage) {
    const errEl = document.getElementById("packageError");
    if (errEl) {
      errEl.textContent = "Silakan pilih salah satu paket.";
      errEl.classList.add("visible");
    }
    isValid = false;
  }

  return isValid;
}

/* ===== GENERATE BOOKING ID ===== */
/**
 * Membuat ID booking unik format: PTY-YYYY-XXX
 */
function generateBookingId() {
  const year   = new Date().getFullYear();
  const random = Math.floor(Math.random() * 900) + 100;
  return `PTY-${year}-${random}`;
}

/* ===== SHOW CONFIRMATION MODAL ===== */
/**
 * Menampilkan modal konfirmasi dengan data booking.
 * @param {Object} bookingData
 */
function showConfirmationModal(bookingData) {
  const modal    = document.getElementById("confirmationModal");
  const idEl     = document.getElementById("modalBookingId");
  const details  = document.getElementById("modalDetails");
  const totalEl  = document.getElementById("modalTotal");

  if (!modal) return;

  idEl.textContent   = bookingData.bookingId;
  totalEl.textContent = `Rp${Number(bookingData.totalPrice).toLocaleString("id-ID")}`;

  // Buat baris detail
  const rows = [
    ["Nama Pelanggan",       bookingData.customerName],
    ["Email",                bookingData.email],
    ["Telepon",              bookingData.phone],
    ["Yang Berulang Tahun",  `${bookingData.birthdayPerson} (${bookingData.birthdayAge} tahun)`],
    ["Tanggal Acara",        new Date(bookingData.eventDate).toLocaleDateString("id-ID", { weekday:"long", day:"numeric", month:"long", year:"numeric"})],
    ["Waktu Acara",          bookingData.eventTime],
    ["Lokasi",               bookingData.eventLocation],
    ["Jumlah Tamu",          `${bookingData.guestCount} tamu`],
    ["Paket",                bookingData.package],
    ["Layanan Tambahan",     bookingData.additionalServices.length > 0 ? bookingData.additionalServices.join(", ") : "Tidak ada"],
    ["Status",               bookingData.status],
  ];

  details.innerHTML = rows.map(([k, v]) => `
    <div class="modal-detail-row">
      <span class="key">${k}</span>
      <span class="val">${v}</span>
    </div>
  `).join("");

  modal.classList.add("open");
  modal.focus();

  // Tombol Download
  document.getElementById("downloadSummaryBtn")?.addEventListener("click", () => {
    downloadBookingSummary(bookingData);
  });

  // Tutup modal & reset form
  document.getElementById("bookAnotherBtn")?.addEventListener("click", () => {
    modal.classList.remove("open");
    document.getElementById("bookingForm").reset();
    selectedPackage = null;
    document.querySelectorAll(".package-radio-card").forEach(c => c.classList.remove("checked"));
    document.querySelectorAll(".addon-checkbox").forEach(c => c.classList.remove("checked"));
    updateSummary();
  });

  // Tutup modal saat klik overlay
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });
}

/* ===== DOWNLOAD BOOKING SUMMARY ===== */
/**
 * Membuat file teks berisi ringkasan booking dan men-download-nya.
 * @param {Object} data - Data booking
 */
function downloadBookingSummary(data) {
  const addons = data.additionalServices.length > 0 ? data.additionalServices.join(", ") : "Tidak ada";
  const content = `
========================================
       PARTIFY – BOOKING SUMMARY
========================================
Booking ID   : ${data.bookingId}
Status       : ${data.status}
Tanggal Dibuat: ${new Date(data.createdAt).toLocaleString("id-ID")}

--- INFORMASI PELANGGAN ---
Nama         : ${data.customerName}
Email        : ${data.email}
Telepon      : ${data.phone}

--- INFORMASI ACARA ---
Yang Berulang Tahun : ${data.birthdayPerson} (${data.birthdayAge} tahun)
Tanggal Acara       : ${new Date(data.eventDate).toLocaleDateString("id-ID")}
Waktu               : ${data.eventTime}
Lokasi              : ${data.eventLocation}
Jumlah Tamu         : ${data.guestCount}

--- PAKET & LAYANAN ---
Paket            : ${data.package}
Harga Paket      : Rp${Number(data.packagePrice).toLocaleString("id-ID")}
Layanan Tambahan : ${addons}
Harga Tambahan   : Rp${Number(data.addonTotal).toLocaleString("id-ID")}
Permintaan Khusus: ${data.specialRequest || "—"}

--- TOTAL ESTIMASI ---
TOTAL : Rp${Number(data.totalPrice).toLocaleString("id-ID")}

* Ini adalah estimasi biaya. Harga final akan dikonfirmasi
  oleh tim Partify dalam 1×24 jam.

========================================
     Terima kasih telah memilih Partify!
     hello@partify.id | +62 812-3456-7890
========================================
`.trim();

  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href     = url;
  a.download = `Partify-Booking-${data.bookingId}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

/* ===== FORM SUBMIT ===== */
/**
 * Menangani submit form booking.
 * 1. Mencegah default submit (preventDefault).
 * 2. Memvalidasi seluruh field.
 * 3. Menghitung total harga.
 * 4. Menyimpan ke LocalStorage.
 * 5. Menampilkan modal konfirmasi.
 */
function initBookingForm() {
  const form = document.getElementById("bookingForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // Jangan reload halaman

    if (!validateBookingForm()) {
      // Scroll ke error pertama
      const firstError = form.querySelector(".form-control.error");
      if (firstError) firstError.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    // Kumpulkan add-on yang dipilih
    const selectedAddons = [];
    let   addonTotal     = 0;
    document.querySelectorAll("input[name='addons']:checked").forEach(cb => {
      selectedAddons.push(addOnLabels[cb.value] || cb.value);
      addonTotal += addOnPrices[cb.value] || 0;
    });

    const pkgPrice = selectedPackage ? selectedPackage.price : 0;
    const total    = pkgPrice + addonTotal;

    // Buat objek data booking
    const bookingData = {
      bookingId:          generateBookingId(),
      customerName:       document.getElementById("fullName").value.trim(),
      email:              document.getElementById("email").value.trim(),
      phone:              document.getElementById("phone").value.trim(),
      birthdayPerson:     document.getElementById("birthdayPerson").value.trim(),
      birthdayAge:        document.getElementById("birthdayAge").value,
      eventDate:          document.getElementById("eventDate").value,
      eventTime:          document.getElementById("eventTime").value,
      eventLocation:      document.getElementById("eventLocation").value.trim(),
      guestCount:         document.getElementById("guestCount").value,
      package:            selectedPackage ? selectedPackage.name : "",
      packagePrice:       pkgPrice,
      additionalServices: selectedAddons,
      addonTotal:         addonTotal,
      totalPrice:         total,
      budget:             document.getElementById("budget").value,
      specialRequest:     document.getElementById("specialRequest").value.trim(),
      status:             "Pending",
      createdAt:          new Date().toISOString(),
    };

    // Simpan ke LocalStorage sebagai JSON
    // Key: "partify_bookings" menyimpan array semua booking
    const existing = JSON.parse(localStorage.getItem("partify_bookings") || "[]");
    existing.push(bookingData);
    localStorage.setItem("partify_bookings", JSON.stringify(existing));

    console.log("Booking saved to LocalStorage:", bookingData);

    // Tampilkan konfirmasi
    showConfirmationModal(bookingData);
  });
}

/* ===== INIT ===== */
document.addEventListener("DOMContentLoaded", () => {
  loadBookingPackages();
  attachSummaryListeners();
  initBookingForm();

  // Attach live validation dari validation.js
  if (window.PartifyValidation) {
    window.PartifyValidation.attachLiveValidation();
  }
});
