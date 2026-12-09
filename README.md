# 🎉 Partify – Birthday Event Organizer Website

> **Final Web Product v2.0** | Dasar Teknologi Web – Final Project UAS

Website profesional untuk Event Organizer khusus pesta ulang tahun, dilengkapi AI Chatbot (Langflow), sistem booking interaktif, dan desain responsif.

---

## 📋 Deskripsi Proyek

Partify adalah website Event Organizer yang membantu pengguna merencanakan dan memesan jasa pesta ulang tahun secara online. Website ini menampilkan:
- Informasi layanan dan paket secara dinamis dari file JSON
- Sistem booking interaktif dengan kalkulasi harga otomatis
- AI Chatbot berbasis Langflow untuk membantu pengguna
- Desain modern dengan tema birthday party yang ceria dan profesional

---

## ✨ Fitur Utama (Product Improvements v2.0)

| # | Improvement | Deskripsi |
|---|-------------|-----------|
| 1 | 🎫 Interactive Booking System | Form lengkap + validasi + kalkulasi harga live + LocalStorage |
| 2 | 🤖 AI Chatbot (Langflow) | Partify AI Party Assistant untuk rekomendasi paket dan tema |
| 3 | 📱 Responsive UI/UX | Mobile-first, hamburger menu, layout adaptif 375–1440px |
| 4 | 🎁 Package Recommendation | Rekomendasi paket otomatis berdasarkan budget pengguna |
| 5 | 📦 JSON + Fetch API | Data packages, services, testimonials dari file JSON |

---

## 🛠️ Teknologi yang Digunakan

- **HTML5** – Struktur semantik (nav, main, section, footer, form)
- **CSS3** – Flexbox, Grid, Custom Properties, Media Queries, Animasi
- **JavaScript Vanilla** – DOM Manipulation, Event Handling, Fetch API, Async/Await, LocalStorage
- **JSON** – Penyimpanan data packages, services, testimonials
- **Langflow** – Backend AI Chatbot (integrasi via endpoint REST API)
- **Google Fonts** – Poppins (heading), Nunito (body)
- **GitHub** – Version control
- **Vercel** – Deployment

---

## 📁 Struktur Folder

```
partify/
│
├── index.html          ← Homepage (Hero, Services Preview, Packages Preview, Testimonials)
├── services.html       ← Halaman Services (Dynamic from JSON + Category Filter)
├── packages.html       ← Halaman Packages + Comparison Table + Budget Recommendation
├── booking.html        ← Halaman Booking Form (Interactive with Live Calculation)
├── about.html          ← Halaman About Us (Company Story, Mission/Vision, Team)
├── contact.html        ← Halaman Contact (Contact Form, Info, Map, FAQ)
│
├── css/
│   ├── style.css       ← Design system, komponen, layout global, About & Contact styles
│   ├── responsive.css  ← Media queries (1024, 768, 425, 375px) + About & Contact responsive
│   └── chatbot.css     ← Styling widget AI Chatbot
│
├── js/
│   ├── main.js         ← Navbar, Fetch helpers, render services/packages/testimonials (index)
│   ├── services.js     ← Services page: load JSON + category filter
│   ├── packages.js     ← Packages page: load, comparison table, budget recommendation
│   ├── booking.js      ← Booking form: package load, live calculation, validation, modal, LocalStorage
│   ├── contact.js      ← Contact form validation + FAQ accordion functionality
│   ├── validation.js   ← Form validation utilities (reusable)
│   └── chatbot.js      ← AI chatbot widget + Langflow integration + fallback responses
│
├── data/
│   ├── packages.json   ← Data 3 paket (Basic, Sweet, Luxury)
│   ├── services.json   ← Data 8 layanan
│   └── testimonials.json ← Data 4 testimoni pelanggan
│
├── assets/
│   ├── Frederick.jpeg  ← Team photo
│   ├── Regina.jpeg     ← Team photo
│   ├── Sherish.jpeg    ← Team photo
│   └── Logo partify.svg ← Partify logo
│
└── README.md
```

---

## 🚀 Cara Menjalankan Secara Lokal

### Metode 1: VS Code + Live Server (Recommended)
1. Buka folder `partify/` di VS Code
2. Install ekstensi **Live Server** (Ritwick Dey)
3. Klik kanan `index.html` → **Open with Live Server**
4. Website terbuka di `http://127.0.0.1:5500/`

### Metode 2: Python HTTP Server
```bash
cd partify
python -m http.server 8080
# Buka: http://localhost:8080
```

### Metode 3: Node.js http-server
```bash
npm install -g http-server
cd partify
http-server -p 8080
# Buka: http://localhost:8080
```

> ⚠️ **Penting:** Jangan buka `index.html` langsung dengan double-click karena Fetch API memerlukan HTTP server (bukan `file://` protocol).

---

## 🤖 Langflow Integration Setup

### A. Membuat Flow di Langflow

1. Buka [Langflow Cloud](https://astra.datastax.com) atau install Langflow lokal:
   ```bash
   pip install langflow
   langflow run
   # Buka: http://localhost:7860
   ```

2. Buat **New Flow** → pilih template "Basic Prompting" atau "Blank Flow"

3. Tambahkan komponen:
   - **Chat Input** ← menerima pesan pengguna
   - **OpenAI / Groq / Ollama** ← model AI
   - **System Prompt** ← instruksi AI
   - **Chat Output** ← mengirim respons

### B. System Prompt yang Digunakan

Salin prompt berikut ke komponen System Prompt di Langflow:

```
You are Partify AI Party Assistant, an intelligent customer service assistant for Partify, a birthday event organizer.

Your responsibilities:
- Help users plan birthday celebrations.
- Explain Partify services and packages.
- Recommend packages based on user budget, guest count, and event requirements.
- Suggest birthday themes, decorations, activities, and concepts.
- Explain booking procedures.
- Provide estimated costs based on the available Partify package and service data.

Partify packages:
Basic Party: Rp500,000 — Simple decoration, birthday banner, basic balloons, cake table, basic event planning.
Sweet Party: Rp1,000,000 — Premium decoration, balloon arrangement, backdrop, birthday cake, basic catering, event coordinator.
Luxury Party: Rp2,000,000 — Custom themed decoration, custom backdrop, premium balloons, birthday cake, full catering, entertainment, professional coordinator, photography.

Additional services available (add-ons):
- Extra Decoration: +Rp200,000
- Extra Catering: +Rp300,000
- Photography: +Rp300,000
- Entertainment: +Rp400,000
- Custom Birthday Cake: +Rp350,000

Package recommendation by budget:
- Budget < Rp750,000 → Basic Party
- Budget Rp750,000–Rp1,500,000 → Sweet Party
- Budget > Rp1,500,000 → Luxury Party

Always answer in Indonesian unless the user speaks in English.
Use a friendly, professional, helpful, and enthusiastic tone.
Do not invent services, prices, discounts, availability, or booking confirmations.
If the information is unavailable, clearly explain that the user needs to contact the Partify team.
Provide concise answers that are easy to understand.
You are an assistant for Partify only. Do not answer unrelated questions in detail.
Never claim that a booking or payment has been completed unless the website actually confirms it.
```

### C. Mendapatkan API Endpoint

Setelah flow selesai:
1. Klik tombol **Deploy / Publish**
2. Salin **Flow ID** dan **Langflow Instance ID**
3. Format URL: `https://api.langflow.astra.datastax.com/lf/{LANGFLOW_ID}/api/v1/run/{FLOW_ID}`

### D. Mengintegrasikan ke Website (AMAN – via Vercel Serverless)

**Jangan** taruh API key langsung di `chatbot.js`! Gunakan Vercel Serverless Function:

1. Buat file `/api/chat.js`:
```javascript
// api/chat.js — Vercel Serverless Function
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();

  const { message } = req.body;
  const LANGFLOW_API_KEY = process.env.LANGFLOW_API_KEY; // Dari Vercel env vars
  const FLOW_URL = process.env.LANGFLOW_FLOW_URL;

  try {
    const response = await fetch(FLOW_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${LANGFLOW_API_KEY}`,
      },
      body: JSON.stringify({ input_value: message, output_type: "chat", input_type: "chat", tweaks: {} }),
    });
    const data = await response.json();
    const reply = data?.outputs?.[0]?.outputs?.[0]?.results?.message?.text || "Maaf, coba lagi.";
    res.status(200).json({ reply });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
}
```

2. Update `chatbot.js` — ubah `LANGFLOW_CONFIG.apiUrl`:
```javascript
apiUrl: "/api/chat",
```

3. Update `sendMessage()` di `chatbot.js` untuk payload baru:
```javascript
const payload = { message: userText };
// dan parse: data.reply
```

### E. Menguji Chatbot

Pertanyaan test yang direkomendasikan:
1. "Berapa harga Basic Party?"
2. "Apa perbedaan Basic dan Sweet Party?"
3. "Saya punya budget Rp1.000.000, paket apa yang cocok?"
4. "Tema ulang tahun anak perempuan usia 5 tahun?"
5. "Apa saja layanan Partify?"
6. "Bagaimana cara melakukan booking?"
7. "Saya punya 50 tamu, apa rekomendasi paket?"
8. "Apa ibukota Prancis?" ← harus dijawab singkat / dibelokkan ke topik Partify

---

## 🌍 Environment Variables

| Variable | Deskripsi | Contoh |
|----------|-----------|--------|
| `LANGFLOW_API_KEY` | API Key Langflow (di backend saja!) | `sk-xxx...` |
| `LANGFLOW_FLOW_URL` | URL endpoint flow | `https://api.langflow...` |

**Cara set di Vercel:**
Dashboard Vercel → Project → Settings → Environment Variables → Add

---

## 📦 GitHub Setup

```bash
# 1. Inisialisasi repository
git init
git add .
git commit -m "feat: Initial Partify v2.0"

# 2. Hubungkan ke GitHub
git remote add origin https://github.com/username/partify.git
git branch -M main
git push -u origin main
```

> ✅ Pastikan `.env` atau file berisi API key ada di `.gitignore`!

---

## ☁️ Vercel Deployment

### Via Vercel Dashboard (Recommended)
1. Buka [vercel.com](https://vercel.com) → Log in dengan GitHub
2. Klik **New Project** → Import repository `partify`
3. Set **Root Directory** ke `partify/` (jika dalam monorepo)
4. Tambahkan Environment Variables (jika ada API key)
5. Klik **Deploy** → Vercel otomatis deploy setiap push ke `main`

### Via Vercel CLI
```bash
npm install -g vercel
cd partify
vercel login
vercel --prod
```

### Pastikan Sebelum Deploy:
- [ ] Semua path file menggunakan path relatif (bukan `C:/...`)
- [ ] Tidak ada `localhost` di endpoint produksi
- [ ] Semua link antar halaman berfungsi
- [ ] JSON dapat di-fetch (bukan `file://` protocol di produksi)
- [ ] API Key tidak ada di source code frontend

---

## ✅ Testing Checklist

### Functional Testing
- [ ] Navbar sticky saat scroll
- [ ] Hamburger menu buka/tutup di mobile
- [ ] All pages load correctly (Home, Services, Packages, Booking, About, Contact)
- [ ] Services filter berfungsi (All, Decoration, Food, Entertainment, dll.)
- [ ] Packages card ter-load dari JSON
- [ ] Budget recommendation menghasilkan paket yang benar
- [ ] Comparison table ter-render lengkap
- [ ] Booking form pre-select paket dari URL (`?package=sweet`)
- [ ] Live price calculation berubah saat pilih paket/add-on
- [ ] Form validation menampilkan error message yang tepat (Booking & Contact)
- [ ] Booking confirmation modal muncul setelah submit valid
- [ ] Booking ID unik ter-generate
- [ ] Download booking summary menghasilkan file .txt
- [ ] Data booking tersimpan di LocalStorage
- [ ] "Book Another" mereset form dengan benar
- [ ] Contact form validation works correctly
- [ ] Contact form success message displays after submission
- [ ] FAQ accordion expands/collapses correctly
- [ ] Google Maps embed loads on Contact page
- [ ] Team photos load on About page
- [ ] Chatbot terbuka/tertutup dengan tombol trigger
- [ ] Quick prompts mengirim pesan
- [ ] Typing indicator muncul saat AI "berpikir"
- [ ] Error handling muncul saat API gagal (tombol Retry)

### Responsive Testing
- [ ] Desktop 1440px – layout 3 kolom
- [ ] Laptop 1024px – layout menyesuaikan
- [ ] Tablet 768px – hamburger menu aktif
- [ ] Mobile 425px – single column, full width
- [ ] Mobile 375px – tidak ada overflow horizontal

### Security Checklist
- [ ] API Key tidak ada di file JavaScript frontend
- [ ] Form input tervalidasi sebelum submit
- [ ] Data booking tidak menyimpan data sensitif yang tidak perlu
- [ ] Vercel environment variables digunakan untuk credential

---

## 📚 Penjelasan Kode (Technical Defense)

### 1. HTML membangun struktur website
HTML5 semantik digunakan: `<nav>`, `<main>`, `<section>`, `<footer>`, `<form>`, `<article>`.
Setiap elemen interaktif punya `id` yang direferensi JavaScript.

### 2. CSS membuat website responsive
`style.css` → Design system (variables, komponen). `responsive.css` → Media queries bertingkat (1024, 768, 425, 375px). CSS Custom Properties (`--color-primary`, dll.) untuk konsistensi tema.

### 3. JavaScript memanipulasi DOM
Contoh: `document.getElementById("packagesGrid").innerHTML = packages.map(...).join("")` — data JSON diubah menjadi HTML kartu paket.

### 4. Event listener bekerja
`element.addEventListener("click", handler)` digunakan di seluruh proyek. Hindari inline `onclick` untuk separation of concerns.

### 5. Form validation
`validation.js` berisi fungsi terpisah per jenis validasi. `e.preventDefault()` mencegah form reload sebelum validasi lulus.

### 6. Fetch API membaca JSON
```javascript
const response = await fetch("data/packages.json");
const data = await response.json();
```
`if (!response.ok) throw new Error(...)` untuk error handling HTTP.

### 7. Async/Await
`async function loadPackages() { ... await fetch(...) }` — kode asinkron ditulis seperti sinkron, lebih mudah dibaca dibanding Promise chaining.

### 8. LocalStorage menyimpan booking
```javascript
localStorage.setItem("partify_bookings", JSON.stringify(bookingsArray));
localStorage.getItem("partify_bookings");
```
Data tersimpan sebagai string JSON, bisa dibaca saat browser dibuka ulang.

### 9. Website terhubung ke Langflow
`chatbot.js` mengirim `fetch(LANGFLOW_CONFIG.apiUrl, { method:"POST", body: JSON.stringify({input_value: userMessage}) })`. Respons AI diparse dan ditampilkan sebagai bubble chat.

### 10. Loading & Error handling
Loading state ditampilkan dengan spinner HTML sebelum data tiba. `try/catch` menangkap error jaringan dan menampilkan pesan error yang ramah pengguna.

---

## 👥 Tim

Dikembangkan oleh mahasiswa sebagai Final Project UAS Dasar Teknologi Web.

---

## 📄 Lisensi

© 2026 Partify. Dibuat untuk keperluan akademis.

---

*Made with 💜 for every birthday celebration*
