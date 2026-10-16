<p align="center">
  <strong>KAIRAV STUDIO</strong>
</p>

<p align="center">
  <em>Battle-Tested Technology Solutions</em>
</p>

<p align="center">
  <a href="https://kairav.studio">Website</a> ·
  <a href="https://instagram.com/kairavstudio">Instagram</a> ·
  <a href="https://threads.net/@kairavstudio">Threads</a> ·
  <a href="https://github.com/kairavstudio">GitHub</a> ·
  <a href="mailto:info@kairavstudio.com">Email</a>
</p>

---

## Tentang Kairav Studio

**Kairav Studio** adalah studio konsultan teknologi yang berfokus pada pembangunan solusi digital yang **teruji, terukur, dan siap produksi**.

Berawal dari keprihatinan terhadap banyaknya sistem yang dibangun secara asal-asalan tanpa standar kualitas yang jelas, Kairav Studio hadir dengan pendekatan berbeda: setiap produk yang kami kerjakan melewati proses validasi berlapis sebelum benar-benar digunakan oleh klien. Kami percaya bahwa teknologi yang baik bukan sekadar *"bisa jalan"*, melainkan **terbukti andal dalam jangka panjang**.

### Prinsip Kami

- **Transparansi** — Klien dilibatkan di setiap tahapan, mulai dari perencanaan kebutuhan, proses pengembangan, pengujian, hingga peluncuran.
- **Sistem Teruji** — Setiap baris kode melewati code review, unit testing, integration testing, dan user acceptance testing sebelum dirilis ke produksi.
- **Pipeline CI/CD** — Otomatisasi rilis untuk meminimalkan risiko error dan memastikan setiap pembaruan berjalan mulus tanpa mengganggu operasional klien.
- **Mitra Jangka Panjang** — Bukan sekadar vendor yang datang lalu pergi. Kami tumbuh bersama bisnis yang kami bantu.

---

## Layanan

### 🌐 Web Development
Pengembangan website dan web application modern dengan arsitektur yang scalable, performa tinggi, dan SEO-friendly.

### 📱 Mobile Development
Aplikasi mobile cross-platform maupun native untuk iOS dan Android, dari konsep hingga rilis ke app store.

### 🧠 AI Solutions
Chatbot cerdas, analisis data prediktif, dan integrasi Large Language Model (LLM) untuk mengotomatisasi proses bisnis.

### 📡 IoT Solutions
Integrasi sensor, perangkat pintar, dan dashboard monitoring real-time untuk kebutuhan industri maupun smart home.

### 💡 Technology Consulting
Konsultasi strategi teknologi untuk bisnis — mulai dari pemilihan tech stack, arsitektur sistem, hingga roadmap pengembangan produk.

---

## Tech Stack (Website)

Project website ini dibangun menggunakan:

| Layer | Technology | Keterangan |
| :--- | :--- | :--- |
| Framework | [Nuxt 4](https://nuxt.com) | Vue 3 meta-framework dengan SSR/SSG |
| UI Library | [Nuxt UI](https://ui.nuxt.com) | Component library berbasis Tailwind CSS v4 |
| Content | [Nuxt Content](https://content.nuxt.com) | File-based CMS (Markdown/MDC) |
| i18n | [@nuxtjs/i18n](https://i18n.nuxtjs.org) | Internationalization (ID & EN) |
| Runtime | [Bun](https://bun.sh) | JavaScript runtime & package manager |

---

## Struktur Proyek

```
kairav_studio_project/
├── app/
│   ├── app.vue                  # Root component
│   ├── components/              # Reusable Vue components
│   ├── composables/             # Shared composable functions
│   ├── layouts/                 # Layout templates
│   └── pages/                   # File-based routing
│       └── index.vue
├── content/                     # Nuxt Content (Markdown/MDC)
│   ├── blog/
│   │   ├── id/                  # Artikel blog Bahasa Indonesia
│   │   └── en/                  # Blog articles in English
│   ├── projects/
│   │   ├── id/                  # Portofolio Bahasa Indonesia
│   │   └── en/                  # Portfolio in English
│   └── services/
│       ├── id/                  # Layanan Bahasa Indonesia
│       └── en/                  # Services in English
├── i18n/
│   └── lang/                    # UI string translations
│       ├── id.json              # Bahasa Indonesia (default)
│       └── en.json              # English
├── public/                      # Static assets
├── nuxt.config.ts               # Nuxt configuration
├── package.json
└── bun.lock
```

### Pola Konten Multibahasa

Project ini menggunakan pola **Resource-First** untuk konten:

```
content/<resource>/<locale>/
```

- **UI Strings** (label tombol, menu, placeholder) → `i18n/lang/*.json`
- **Editorial Content** (artikel, halaman layanan) → `content/<resource>/<locale>/*.md`

---

## Memulai Development

### Prasyarat

- [Bun](https://bun.sh) v1.0+
- [Node.js](https://nodejs.org) v18+ (diperlukan oleh beberapa dependency Nuxt)

### Instalasi

```bash
# Clone repository
git clone https://github.com/kairavstudio/kairav-studio-web.git
cd kairav-studio-web

# Install dependencies
bun install
```

### Development Server

```bash
bun run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

### Build Produksi

```bash
# Build
bun run build

# Preview build hasil produksi
bun run preview
```

### Static Generation (SSG)

```bash
bun run generate
```

---

## Kontak & Sosial Media

| Platform | Link |
| :--- | :--- |
| 🌐 Website | [kairav.studio](https://kairav.studio) |
| 📧 Email | [info@kairavstudio.com](mailto:info@kairavstudio.com) |
| 📸 Instagram | [@kairavstudio](https://instagram.com/kairavstudio) |
| 🧵 Threads | [@kairavstudio](https://threads.net/@kairavstudio) |
| 🐙 GitHub | [@kairavstudio](https://github.com/kairavstudio) |
| 💬 WhatsApp | [Chat dengan kami](https://wa.me/62XXXXXXXXXXX) |

---

## Lisensi

Hak cipta © 2024–2026 **Kairav Studio**. Seluruh hak cipta dilindungi.

Source code website ini bersifat proprietary dan tidak untuk didistribusikan ulang tanpa izin tertulis.
