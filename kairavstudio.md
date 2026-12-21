# Kairav Studio — Aturan Konten & Persiapan Company Profile

> Dokumen acuan sebelum website diperbaiki. Semua perubahan konten wajib mengikuti dokumen ini.
> Status: **v1.0** — 20 Desember 2026. Semua keputusan desain final. Fakta yang masih ditunggu ada di §8.
> **Perubahan arah (K26, 20 Desember 2026):** fokus situs pindah dari "kolektif setara" ke **jasa pengembangan dan project**. K26 menggantikan bagian K1, K2, dan K3 yang bertentangan; aturan integritas data (§2) tetap berlaku.

---

## 1. Siapa Kairav Studio

Kairav Studio adalah **kolektif developer**: wadah bersama tempat anggotanya memamerkan karya, baik project mandiri milik masing-masing anggota maupun project yang dikerjakan bersama.

### 1.1 Konsep (DRAFT — K11, menunggu persetujuan tim)

**Satu kalimat:** Kairav Studio adalah studio bersama milik dua belas developer, tempat mereka memamerkan karya masing-masing dan mengerjakan project bersama.

Studio ini punya tiga fungsi:

1. **Etalase karya mandiri.** Setiap anggota punya halaman sendiri yang berisi project yang ia kerjakan sendiri, tercatat atas namanya.
2. **Ruang kerja bersama.** Kalau sebuah project butuh lebih dari satu orang, beberapa anggota mengerjakannya bersama. Setiap nama dan perannya dicatat di project itu. Contoh: GENIUS UNU (JurisDataNerd + ilhamkrnwan).
3. **Pintu untuk ajakan dari luar.** Orang atau organisasi bisa mengajak Kairav mengerjakan sebuah project. Cara ajakan dibagi ke anggota: **[F6]**.

Prinsip yang menyertainya:

- Semua anggota setara. Tidak ada founder atau atasan (K3).
- Karya selalu tercatat atas nama pembuatnya, bukan atas nama studio.
- Kairav bukan badan usaha (K1).

Halaman depan menjelaskan konsep ini lebih dulu. Karya, termasuk GENIUS UNU, hanya menjadi contoh, bukan pusat halaman.

Keputusan yang sudah disepakati:

| # | Keputusan | Akibatnya di website |
|---|---|---|
| K1 | Identitas utama: **kolektif**. Terbuka untuk kolaborasi dan pekerjaan, tetapi **bukan badan usaha resmi**. | Tidak ada klaim perusahaan, SLA, kontrak, atau jaminan layanan. Ajakan kerja sama ditulis lembut ("Ajak kami berkolaborasi"), bukan "Hire Studio". |
| K2 | Halaman `security-sla` **dihapus**. `services` diubah menjadi **"Bidang yang kami kerjakan"**, diturunkan dari keahlian nyata anggota. | Hapus route, link footer, entri sitemap, dan `llms.txt` yang terkait. |
| K3 | **Semua anggota setara.** Tidak ada founder, lead, atau hierarki di tampilan publik. Urutan anggota alfabetis. | Hapus seluruh blok "Founder" dan "Leadership". Kontak memakai satu email studio, bukan nama orang. |
| K4 | Data anggota hanya boleh berasal dari **GitHub publik** atau **konfirmasi langsung anggota**. Field yang belum dikonfirmasi **dikosongkan dan disembunyikan di UI**. | Tidak ada placeholder, tanda "—", atau "Coming soon" di kartu anggota. |
| K5 | Profil anggota dianggap **disetujui untuk data GitHub publik saja**. Data lain menunggu input anggota. Anggota yang menolak dikeluarkan dari daftar. | — |
| K6 | Konten yang tidak bisa diverifikasi **dihapus total**, bukan diganti angka yang "lebih aman". | Lihat §5. |
| K7 | Bahasa: **Indonesia dulu**. Bahasa Inggris dikerjakan setelah konten Indonesia final. | `id` jadi sumber kebenaran. `en` diisi belakangan sebagai terjemahan. |
| K8 | Setiap anggota punya **halaman sendiri** di `/teams/[handle]`. | Halaman berisi profil (§3) dan project yang melibatkan anggota itu (§4). |
| K9 | Daftar project **dikosongkan dulu**. Hanya ada **satu contoh: Genius**. 5 project lama tidak ditampilkan. | Genius wajib memenuhi §4.1 (bukti, status, anggota). Detail di §4.2a (K14). Project lain ditambahkan setelah formulir anggota masuk. |
| K10 | Data GitHub disimpan sebagai **snapshot statis** di file data dan diperbarui manual. | Tidak ada panggilan API GitHub saat runtime. Repo baru muncul hanya kalau anggota memilihnya. |
| K11 | Teks "Tentang Kami" **didraft Claude, disetujui tim**. | Draft ditandai sampai disetujui. Tanpa angka dan tanpa sejarah karangan. |
| K12 | Insights hanya menampilkan **satu tulisan contoh**. Dua lainnya disembunyikan. | Tulisan dan penulis: K15, K18. |
| K13 | **Redesign penuh**, bukan sekadar mengganti teks. | Section sisa template (Clonix/Framer) dibuang, bukan diedit. Lihat §6–§7. |
| K14 | Contoh project: **GENIUS UNU Jogja 2026**, kolaborasi `JurisDataNerd` + `ilhamkrnwan`. | Data di §4.2a. Hanya fakta dari halaman portofolio kedua anggota yang dipakai. |
| K15 | Insight contoh: **"Building With an Open-Source Spirit"**, ditulis ulang dalam bahasa Indonesia, dengan **nama anggota sebagai penulis**. Bukan "Tim Kairav" tanpa nama. | Penulis: K18. |
| K16 | Logo dipertahankan. Arah visual: **kolektif** — grid anggota dan karya jadi pusat halaman. **Satu halaman contoh disetujui dulu** sebelum halaman lain dikerjakan. | §6, §7 langkah 3. |
| K17 | `/case-studies/[slug]` **digabung** ke `/works/[slug]`. URL lama di-redirect. | §6. |
| K18 | Penulis insight contoh: **ilhamkrnwan**. | Bisa diganti kalau ada anggota lain yang menulis ulang. |
| K19 | Status project ditambah **`selesai`** untuk project berbasis acara/periode. GENIUS UNU = `selesai`, dengan demo sebagai bukti. | §4.1, §4.2a. |
| K20 | Gambar GENIUS UNU memakai **file asli dari portofolio ilhamkrnwan**, disalin ke repo ini, bukan di-hot-link. | File lokal tidak ditemukan. Unduh dari URL publiknya saat implementasi, setelah izin unduh dikonfirmasi. |
| K21 | **Kontak:** alamat "17 Mataram St" **dihapus**. WhatsApp **disembunyikan** sampai ada nomor khusus studio. Hanya **satu email** yang dipakai. | Email yang aktif: F1 (§8). |
| K22 | **Akun sosial:** link `@kairavstudio` yang belum ada **dihapus**. Repo situs **pindah ke GitHub org bersama** `kairavstudio`. | Pembuatan org dan pemindahan repo dilakukan oleh tim, bukan Claude. Sampai org ada, situs tidak menautkan GitHub studio. |
| K23 | **Nama tampil anggota:** nama yang dipilih anggota lewat formulir. Sebelum ada konfirmasi, pakai `name` dari GitHub; kalau kosong, pakai handle. | Alias seperti "Moriarty" dan "PsychoNerd" tampil apa adanya sampai anggotanya memilih nama lain. |
| K24 | **Nama studio tetap "Kairav Studio".** ilhamkrnwan mengganti display name GitHub-nya ke nama pribadi. | Tindakan ilhamkrnwan sendiri. Sampai diganti, kartu anggotanya menampilkan "K A I R A V" (aturan K23), jadi sebaiknya diganti sebelum situs tayang. |
| K25 | Halaman depan menampilkan **8 project unggulan** dalam grid 3×3. Kotak ke-9 adalah ajakan **"Tempat untuk project kamu"** yang mengarah ke email studio. | Sampai 8 project terkumpul, situs hanya menampilkan project yang nyata (sekarang: GENIUS UNU) plus kotak ke-9. Slot abu-abu "Slot 2–8" hanya ada di prototipe `design/contoh` dan tidak ikut ke Nuxt. Setiap project unggulan tetap wajib memenuhi §4.1. Siapa yang memilih 8 project: **[F9]**. |
| K26 | **Fokus situs: jasa dan project**, bukan kesetaraan anggota. Layanan: website dan landing page, integrasi sistem, adopsi AI, IoT. Setelah rilis klien memilih: **kami rawat**, **lepas tangan** (serah terima kode, akses, panduan), atau **panggil saat perlu** (perbaikan atau fitur baru). | Tidak ada jumlah anggota ("10 developer") di halaman. Blok "setara/tanpa founder" dihapus. FAQ, hero, dan footer mengikuti K26. Janji perawatan harus benar-benar bisa dipenuhi tim sebelum tayang. Bagian K1 (bukan penyedia jasa, tanpa jaminan layanan), K2 (halaman Bidang), dan K3 (kesetaraan di tampilan publik) yang bertentangan diganti oleh K26. |
| K27 | **Halaman Tentang** (`design/contoh/tentang.html`, hasil grilling 20 Desember 2026): pembuka bersuara studio ("Tim kecil yang menyesuaikan diri dengan project kamu"), alur 7 langkah (Cerita, Ngobrol, Rincian, Bentuk tim, Kerjakan, Rilis, Setelah rilis), bagian **Kenapa bunglon** dengan Kaikai di tengah (berganti warna per layanan; tiga sifat: berganti warna, mata bergerak sendiri-sendiri, ekor menggenggam), dan **Tim sesuai kebutuhan** memakai peran umum tanpa nama (K4). Kaikai mengambang hanya di halaman Tentang: bisa digeser, menempel ke tepi, bisa disembunyikan. | Janji di langkah 3 (rincian biaya tertulis sebelum mulai) dan langkah 5 (demo berkala) disetujui tim. Tanpa sejarah studio (F7) dan tanpa daftar anggota. Jumlah orang per jenis project adalah contoh. |
| K28 | **Domisili studio: Sleman, Daerah Istimewa Yogyakarta** (dari tim, 20 Desember 2026). Tetap tanpa alamat jalan dan tanpa WhatsApp (K21). | Ditampilkan di `kontak.html`. Formulir kontak hanya menyusun email (mailto) ke `kairavstud@gmail.com`; tidak ada data yang dikirim ke server. |
| K29 | **Situs untuk pembaca non-teknis** (21 Desember 2026): tidak ada daftar bahasa pemrograman atau tech stack. Anggota ditampilkan dengan **profesi** dan deskripsi singkat; project menampilkan **apa yang dibangun**, bukan teknologinya. Detail anggota memuat profesi, deskripsi, lokasi, website, GitHub, dan media sosial. Halaman Tentang (direvisi 21 Desember 2026): hero pendek di tengah tanpa tombol, dengan garis bercabang (gaya hub footer) dari logo ke empat layanan, lalu paragraf **Kenali Kairav Studio** seperti pernyataan di beranda, alur sebagai accordion yang memutar animasi di bawah tiap langkah, alasan maskot bunglon sebagai paragraf (tanpa poin), dan **Titik awal** (baru ada ide, sudah punya sistem, butuh perbaikan atau perawatan) menggantikan komposisi tim; jumlah personel tidak ditampilkan. Kontak: tiga kanal sejajar (email, WhatsApp, domisili) di bawah hero, lalu form tanpa kartu di samping panduan menulis. Kaikai mengambang berpegangan pada ranting. | Profesi, deskripsi, dan media sosial diambil dari bio dan *social accounts* profil GitHub publik (dibaca 21 Desember 2026), ditulis ulang dalam bahasa awam. Nomor WhatsApp dan afiliasi kampus sengaja tidak ditampilkan. Profil Rahmat Ivaldy dan Huda Muliya diambil dari situs pribadi mereka (rahmativaldy.vercel.app, hudamuliya.my.id) yang diberikan tim, 21 Desember 2026. Tanpa kata "Junior". Anggota tanpa profesi tampil sebagai "Developer"; deskripsi kosong tidak ditampilkan. |
| K30 | **WhatsApp dan GitHub studio** (dari tim, 21 Desember 2026): WhatsApp `+62 877-6129-6676` dengan pesan pembuka "Halo Kairav Studio, saya ingin konsultasi proyek." dan GitHub org [KAIRAV-STUDIO](https://github.com/KAIRAV-STUDIO). Tampil di ikon footer semua halaman dan di `kontak.html`. | Menggantikan bagian K21 dan K28 yang menyembunyikan WhatsApp, dan bagian F3 tentang GitHub org. Instagram dan Threads tetap disembunyikan sampai akunnya ada. |
| K31 | **Port prototipe ke Nuxt** (grilling 21 Desember 2026): tetap **Nuxt 4** (bukan Next). `design/contoh` di-port setia: CSS prototipe jadi CSS global, tiap halaman jadi `.vue` dengan markup yang sama, bagian berulang jadi komponen, JS prototipe jalan di sisi klien. CSS dan JS prototipe disalin apa adanya ke `public/kit` dan dijalankan setelah hydration; tautan antarhalaman memakai muat ulang penuh supaya script kit jalan sekali per halaman. Nuxt UI dicopot: tidak ada komponen yang memakainya, dan reset CSS Tailwind-nya bertabrakan dengan CSS prototipe. Route mengikuti §6 (`/about`, `/teams`, `/teams/[handle]` huruf kecil, `/works`, `/works/genius-unu`, `/contact`); `/case-studies/*` di-redirect. `/services`, `/insights`, dan `security-sla` dihapus; `/privacy-policy` dan `/terms` disederhanakan. Semua teks lewat i18n dengan **key berupa kalimat Inggris apa adanya** (misalnya `$t('All members')`, bukan `about.hero.title`); `/` berbahasa Indonesia, `/en` berbahasa Inggris, keduanya diisi sejak awal. Data: `app/data/members.ts` dan project GENIUS UNU saja. Font Red Hat Display dan Red Hat Text lewat `@fontsource`; `gsap`, `lenis`, `ogl`, dan `@nuxt/content` dicopot. Form kontak hanya menyusun `mailto`; foto anggota diambil dari avatar GitHub. | Komponen template di §6 dihapus utuh. `design/contoh` tetap di repo sebagai acuan sampai port selesai, lalu dihapus di commit terpisah; profil Chrome `.taste-skill/` dan `shots/` tidak masuk git. Istilah baku di `GLOSSARY.md`. |

---

## 2. Aturan Integritas Data (wajib)

### 2.1 Sumber yang sah

Data boleh tampil di website hanya kalau berasal dari salah satu sumber berikut:

1. **Repository/profil GitHub publik** — nama, bio, avatar, repo, bahasa, deskripsi repo, homepage repo.
2. **Konfirmasi tertulis anggota** — peran, keahlian, bio panjang, foto, link lain. Konfirmasi disimpan di issue, PR, atau chat yang bisa ditelusuri.
3. **Fakta yang bisa dihitung dari data situs sendiri** — misalnya "10 anggota" atau "N project tercantum". Angka seperti ini harus dihitung dari data, tidak ditulis manual.

### 2.2 Dilarang

- Mengarang statistik: jumlah klien, retensi, rating, pengunjung, tahun pengalaman, "50+ projects", dan sejenisnya.
- Testimoni, nama klien, atau logo perusahaan yang tidak benar-benar bekerja dengan anggota.
- Penghargaan yang tidak pernah diterima.
- Metrik performa (latency, uptime, Lighthouse, signup) tanpa bukti yang bisa ditunjukkan.
- Label "VERIFIED", "LIVE DATA", "REAL TELEMETRY", "Production" untuk sesuatu yang tidak terverifikasi atau tidak live.
- Foto stok yang menyamar sebagai anggota atau klien.
- Nama perusahaan/klien karangan untuk project pribadi (misalnya "BioLearn Inc.").
- Alamat, nomor telepon, atau akun sosial yang belum dipastikan ada dan boleh dipublikasikan.
- Kalimat orang pertama yang diatribusikan ke anggota tanpa persetujuannya.
- Timeline atau sejarah studio yang tidak bisa dibuktikan.

### 2.3 Cara menulis klaim

- Status project ditulis apa adanya: `konsep`, `prototipe`, `MVP`, `live`, atau `diarsipkan`.
- Kalau ragu, **jangan tulis**. Lebih baik halaman terasa sederhana daripada tidak jujur.
- Klaim kualitas ("cepat", "aman", "andal") hanya boleh kalau ada bukti yang bisa dibuka, misalnya link demo atau repo.
- Setiap project wajib punya minimal satu bukti publik: link repo, demo, atau tangkapan layar asli. Tanpa bukti, project tidak ditampilkan.

### 2.4 Checklist sebelum merge

- [ ] Setiap angka di halaman bisa ditelusuri ke data atau dihitung otomatis.
- [ ] Tidak ada nama orang/perusahaan yang tidak ada di §3 atau §4.
- [ ] Tidak ada gambar stok yang mewakili orang.
- [ ] Data anggota yang tampil sesuai dengan status verifikasinya di §3.
- [ ] Teks Indonesia sudah final sebelum diterjemahkan ke Inggris.

---

## 3. Anggota

Dua belas anggota, urut alfabetis berdasarkan handle GitHub (dua yang terakhir bergabung 22 Desember 2026: `Mofttach` dan `san1700`). Nama tampil mengikuti K23.

Data diambil dari API GitHub publik pada 20 Desember 2026. Tidak ada satu pun anggota yang sudah mengisi formulir §3.1. Kolom "Bio GitHub" adalah teks asli dari profil, belum disetujui untuk ditampilkan apa adanya.

| Handle | `name` di GitHub | Bio GitHub | Lokasi | Web | Repo publik | Ada di data situs? |
|---|---|---|---|---|---|---|
| [adianvel](https://github.com/adianvel) | Adiansyah | "Curiosity for how things work." | Yogyakarta | adianvel.me | 32 | Belum |
| [fantzyyy](https://github.com/fantzyyy) | Moriarty (alias) | — | — | irfanalbarqi.vercel.app (homepage repo) | 3 | Ya, sebagai "Moriarty" |
| [HudaMuliya](https://github.com/HudaMuliya) | Huda Muliya | "Frontend Developer • UI Engineer • React • Next.js • TypeScript" | Yogyakarta | hudamuliya.my.id | 21 | Belum |
| [ilhamkrnwan](https://github.com/ilhamkrnwan) | K A I R A V | "Fullstack Web & Mobile Developer … Informatics Student" | Blora – Yogyakarta | ilhamkrnwan.my.id | 104 | Ya, sebagai "Inisiator & Lead Engineer" (melanggar K3) |
| [ilhamust](https://github.com/ilhamust) | Ilham Mustaqim | — | Yogyakarta | ilhammustaqim.my.id | 52 | Belum |
| [JurisDataNerd](https://github.com/JurisDataNerd) | PsychoNerd (alias) | "Web Developer \| Junior Fullstack Developer \| Freelance" | Indonesia | fauzanarisanto.my.id | 27 | Belum |
| [Mofttach](https://github.com/Mofttach) | Mohammad Fattachul Alim | — | — | mofttach.my.id | — | Ya (22 Des 2026) |
| [rahmativaldy](https://github.com/rahmativaldy) | Rahmat Ivaldy | — | — | portofolio-valdy-iota.vercel.app (homepage repo) | 2 | Belum |
| [Reyyy-05](https://github.com/Reyyy-05) | Reyhan Albar Fahryan | "Down for anything interesting" | Yogyakarta | reyhanalbar.vercel.app (homepage repo) | 19 | Ya |
| [san1700](https://github.com/san1700) | SANMHMD17 | — | — | — (situs: sanmhmd.vercel.app) | — | Ya (22 Des 2026) |
| [ulililzam](https://github.com/ulililzam) | Ah Irfan Ulil Ilzam | "a Junior Mobile Developer" | Yogyakarta | — | 9 | Belum |
| [zer005](https://github.com/zer005) | Ahmad Nor Hidayah Aditya Pavilion | "Informatics Students \| UNU Jogja / Fullstack Dev • IoT …" | — | — | 12 | Belum |

Catatan:

- **Profil hampir kosong:** `rahmativaldy` (2 repo, tanpa bio) dan `fantzyyy` (3 repo, tanpa bio). Untuk keduanya formulir §3.1 wajib diisi sebelum tampil layak.
- **Alias:** `fantzyyy` ("Moriarty") dan `JurisDataNerd` ("PsychoNerd"). Untuk `fantzyyy`, nama asli hanya bisa ditebak dari nama repo, jadi **tidak boleh dipakai** sebelum ada konfirmasi (K4). Untuk `JurisDataNerd`, situs pribadinya sendiri (fauzanarisanto.my.id) menautkan akun ini dan memakai nama **Fauzan Arisanto**. Nama tampil tetap mengikuti K23. **Pembaruan 21 Desember 2026:** tim mengonfirmasi `fantzyyy` adalah Miftahul Irfan Al Barqi; nama, profesi (Project Manager), dan deskripsinya diambil dari irfanalbarqi.vercel.app.
- **Anggota baru 22 Desember 2026:** tim memberikan situs pribadi `Mofttach` (mofttach.my.id) dan `san1700` (sanmhmd.vercel.app). Nama tampil, profesi, deskripsi, lokasi, dan media sosial diambil dari situs itu (Mohammad Fattachul 'Alim; Mohammad Ikhsan), ditulis ulang dalam bahasa awam. Klaim angka di situs mereka (IPK, jumlah project, kepuasan klien) dan nomor WhatsApp tidak dipakai. Tim juga menyebut `Mofttach` ikut mengerjakan GENIUS UNU; perannya dicatat "Team member" sampai ada rincian.
- **Afiliasi kampus** (UNU Yogyakarta) muncul di profil beberapa anggota. Jangan disebut di situs sebelum dikonfirmasi bahwa itu relevan dengan identitas Kairav.
- **Nama "Kairav":** display name GitHub `ilhamkrnwan` adalah "K A I R A V", dan repo `ilhamkrnwan/kairav` dideskripsikan sebagai portofolio pribadinya. Nama studio dan brand pribadi satu anggota saat ini tumpang tindih — diputuskan di K24.
- **Belum diambil:** pinned repos (perlu token GitHub yang valid; token `gh` lokal kedaluwarsa).

### 3.1 Formulir data anggota

Kirim ke tiap anggota. Semua field opsional kecuali handle. Yang tidak diisi tidak ditampilkan.

```yaml
handle: ""            # wajib, handle GitHub
nama_tampil: ""       # nama asli / alias / kosong = pakai handle
peran: ""             # contoh: "Mobile developer" — tulis sendiri
bio_singkat: ""       # 1–2 kalimat, orang ketiga
keahlian: []          # maks 6, yang benar-benar dikuasai
foto: ""              # kosong = avatar GitHub
link:                 # hanya yang aktif
  portfolio: ""
  linkedin: ""
project_mandiri: []   # repo/demo yang mau ditampilkan
project_kolaborasi: []
setuju_tampil: true   # false = dikeluarkan dari situs
```

---

## 4. Project

### 4.1 Model data

Satu daftar project yang dipakai semua halaman (homepage, `/works`, case study). **Tidak boleh ada daftar project yang ditulis langsung di halaman.**

| Field | Isi | Wajib |
|---|---|---|
| `slug`, `title`, `summary` | Identitas project | Ya |
| `jenis` | `mandiri` atau `kolaborasi` | Ya |
| `anggota` | Handle GitHub. `mandiri` = 1 orang, `kolaborasi` = 2 orang atau lebih | Ya |
| `status` | `konsep` / `prototipe` / `MVP` / `live` / `selesai` / `diarsipkan` | Ya |
| `tahun` | Tahun dimulai, sesuai repo | Ya |
| `bukti` | Minimal satu: `repo`, `demo`, atau `gambar` asli | Ya |
| `stack` | Sesuai isi repo | Ya |
| `masalah`, `solusi`, `fitur` | Ditulis pemilik project atau disetujui pemilik | Opsional |

Yang dihapus dari model lama: `contributors: ["Kairav Core"]` (bukan orang), `outcome` yang berisi klaim pemasaran, serta `projectMeta`/`projectGallery` yang ditulis langsung di halaman case study.

### 4.2 Project lama — tidak ditampilkan (K9)

Kelima project di bawah ini disembunyikan dari situs. Project boleh kembali tampil kalau pemiliknya mengajukan lewat formulir §3.1 dan datanya memenuhi §4.1.

### 4.2a Contoh project yang tampil: GENIUS UNU Jogja 2026

Sumber: halaman portofolio [ilhamkrnwan](https://ilhamkrnwan.vercel.app/portofolio/genius-unu) dan [Fauzan Arisanto](https://www.fauzanarisanto.my.id/projects/genius-unu), dibaca 20 Desember 2026. Repo tidak ditemukan di GitHub publik (kemungkinan private).

| Field | Isi | Sumber |
|---|---|---|
| `title` | GENIUS UNU Jogja 2026 | kedua halaman |
| `summary` | Platform orientasi mahasiswa baru UNU Yogyakarta: eksplorasi kampus bergaya RPG, tantangan interaktif, stempel digital, dan papan peringkat. Dipakai dalam PKKMB 2026. | halaman ilhamkrnwan |
| `jenis` | `kolaborasi` | kedua halaman |
| `anggota` | `JurisDataNerd` — memimpin tim (perannya di halaman sendiri: "Lead IT & Digital Support"); `ilhamkrnwan` — Backend Developer; `adianvel` dan `HudaMuliya` — anggota tim, peran belum disebut | kedua halaman; `adianvel` dan `HudaMuliya` dikonfirmasi tim lewat chat, 20 Desember 2026 |
| Institusi | Universitas Nahdlatul Ulama Yogyakarta | halaman ilhamkrnwan |
| `status` | `selesai` (K19) | halaman ilhamkrnwan |
| `tahun` | 2026 (tanggal di halaman: 23 September 2026) | halaman ilhamkrnwan |
| `stack` | Vue 3, Nuxt 4, Bun, Elysia.js, TypeScript, PostgreSQL, Drizzle ORM, WebSockets, Docker, Tailwind CSS | halaman Fauzan |
| `bukti` | Demo: https://genius-unujogja.vercel.app/ · Berita kampus: unu-jogja.ac.id (link ada, **belum terbaca** — server menolak koneksi) | halaman ilhamkrnwan |
| Gambar | `genius-unu.jpg`, `landing-page.avif`, `mission-workflow.avif`, `orientation-guide.avif` dari situs ilhamkrnwan — disalin ke repo ini (K20), jangan hot-link | halaman ilhamkrnwan |

**Klaim yang belum boleh dikutip** (hanya tertulis di halaman Fauzan, belum ada bukti kedua): "400+ incoming freshmen", "6 active building floors", "high-concurrency". Klaim ini boleh dipakai kalau berita kampus atau data panitia mengonfirmasi.

**Anggota tim lain:** halaman ilhamkrnwan menyebut ada kredit tim di LinkedIn Fauzan. Kalau ada anggota Kairav lain di tim itu, tambahkan setelah dikonfirmasi.

| Project | Data sekarang | Masalah | Nasib |
|---|---|---|---|
| BioLearn | Mobile, 2026, repo `Reyyy-05/BioLearn` | Ditulis "BioLearn Inc." dan disebut "flagship 2023" di timeline | Disembunyikan (K9) |
| MasjidFlow | Mobile, 2026, repo `Reyyy-05/masjidflow` | Diklaim "thousands of active users, 20+ communities" | Disembunyikan (K9) |
| StatProv | Research, 2026. Data situs tanpa repo, tapi repo `Reyyy-05/StatProv` ada di GitHub | Diklaim "72% latency reduction"; klien "StatProv Research" | Disembunyikan (K9) |
| Sistem Informasi Desa | Web, 2025, tanpa repo | Klien "Desa Digital Indonesia"; tidak ada bukti | Disembunyikan (K9) |
| Kairav Studio Landing | 2026, repo pribadi `ilhamkrnwan/kairav.studio` | Stack tertulis Astro padahal Nuxt; repo pribadi | Disembunyikan (K9); repo pindah ke org (K22) |

### 4.3 Bukti kolaborasi antar-anggota di GitHub

Hanya yang terlihat di API contributors. Ini **kandidat**, bukan daftar final — pemilik repo yang memutuskan project mana yang ditampilkan.

| Repo | Anggota yang tercatat berkontribusi | Catatan |
|---|---|---|
| `ilhamkrnwan/next-chain-aid` | ilhamkrnwan, JurisDataNerd | Ada demo publik |
| `JurisDataNerd/smart-corn-pest-control` | JurisDataNerd, zer005 | Ada repo backend terpisah |
| `JurisDataNerd/AgriNuklir` | ilhamkrnwan (+ 1 orang di luar 10 anggota) | Deskripsi repo menyebut tim 4 mahasiswa dan peringkat di Global Hackatom 2025 — **klaim repo, belum diverifikasi**, jangan dikutip sebelum ada bukti |

Yang **bukan** bukti kolaborasi: fork tanpa commit (misalnya `ilhamust` mem-fork `HudaMuliya/FrontEnd_HairCheck`), dan dua anggota yang sama-sama mem-fork repo pihak ketiga.

Belum ada GitHub org bersama untuk Kairav. Satu-satunya org publik di antara anggota adalah `Sijurutani` milik ilhamkrnwan, dan itu tidak terkait Kairav.

Project baru dari anggota ditambahkan setelah formulir §3.1 terisi.

---

## 5. Konten yang Harus Dihapus atau Diubah

Hasil audit 20 Desember 2026. Nomor baris mengacu ke working tree saat itu.

### 5.1 Framing satu orang → dihapus

- `app/components/sections/Hero.vue:65-95` — avatar stok "Founder", "Founded by Ilham, Ryan, and Core Team" ("Ryan" tidak ada di data).
- `app/components/sections/AboutTimelineAwardsSection.vue:142-193` — blok founder Ilham di homepage beserta kutipan orang pertama.
- `app/pages/about.vue:341-419` — "Founder & Leadership Dossier".
- `app/pages/teams.vue:18-23, 114` — badge "System Architect & Lead" dan FAQ berisi hierarki.
- `app/data/contributors.ts:17-18` — peran "Inisiator & Lead Engineer".
- `app/pages/contact.vue:686, 852` — "Direct to founder".
- `app/components/sections/WhyChooseSection.vue:99-116` — avatar stok "Founder/Tech Lead/Designer".
- `public/llms.txt:25` — "founder background".
- `app/utils/animations.ts:241-258, 531-556` — hook animasi `.founder-*` ikut dibersihkan.

### 5.2 Data karangan → dihapus

- **Statistik:** semua "250+", "50+", "98%", "4.9", "5 Star", "8+ years", "12 countries", "3x faster", "100% …", "0 tech debt", "70% async". Tersebar di `ServicesNumbersSection`, `about`, `services`, `contact`, `works`, `teams`, `Hero`, `WhyChoose`, `Footer`, dan `insights`.
- **Timeline 2022–2025:** `about.vue:53-86`, `AboutTimelineAwardsSection.vue:59-91`.
- **Penghargaan:** `AboutTimelineAwardsSection.vue:15-48, 262`, `Hero.vue:119-121`.
- **Testimoni & logo klien:** seluruh `TestimonialsCompaniesSection.vue`, `Hero.vue:103-106`.
- **Klien fiktif "Mustaka":** `Hero.vue:132-163`, `ProjectsShowcaseSection.vue:20-28`.
- **Metadata project karangan:** `works/index.vue:36-120, 237-250`, `case-studies/[slug].vue:30-102, 128-169, 407, 520`, `ProjectsShowcaseSection.vue:38, 63-94`.
- **Telemetri palsu:** `ObservabilityConsole.vue`, `TelemetryTicker.vue`.
- **Janji layanan:** `security-sla.vue` (seluruhnya), `terms.vue:33`, `privacy-policy.vue:28, 33`, garansi 30 hari (`about.vue:131`, `services.vue`), "24 jam / 2–4 jam" (`contact.vue`), FAQ sisa template (`FaqAccordionSection.vue:43-96`), FAQ JSON-LD (`index.vue:18-31`), dan `llms.txt:3, 9, 27`.
- **Sisa template layanan:** Branding, Paid Ads, Content & Video (`ServicesNumbersSection.vue:15-56`, `WhyChooseSection.vue:47-52`), class `clonix-*`, dan "Clonix blueprint" (`about.vue:82`).

### 5.3 Kontak & akun → sesuai K21–K22

- Alamat "17 Mataram St" — `Footer.vue:129`, `contact.vue:128-129`.
- WhatsApp `+62 822 4190 7338` — `contact.vue`, `FloatingActionDock.vue:65`, `Footer.vue:132`, `llms.txt:34`.
- Email: `info@` vs `hello@kairav.studio` — tidak konsisten.
- Akun `@kairavstudio` di GitHub, Twitter, LinkedIn, Threads, dan Instagram — `app.vue:63-67`, `Footer.vue:141-143`, `Header.vue`.

### 5.4 Masalah teknis yang ikut dibereskan

- `/works` dan section homepage belum memakai `app/data/projects` → satukan sumber datanya (§4.1).
- `case-studies/[slug]` jatuh ke project pertama kalau slug tidak dikenal → harus 404.
- `ProjectCard.vue` dan `TeamMemberCard.vue` tidak dipakai → pakai atau hapus.
- `content/blog/**` tidak dipakai dan isinya ganda dengan `app/data/blogs`.
- README menyebut folder `content/projects` dan `content/services` yang tidak ada.
- Gambar layanan diambil langsung dari framerusercontent (aset template).

---

## 6. Struktur Website

Karena redesign penuh (K13), setiap halaman dibangun ulang. Stack: Nuxt 4 dan i18n (K31; Nuxt UI dan GSAP dicopot).

| Route | Nasib | Isi |
|---|---|---|
| `/` | Bangun ulang | Urutan sesuai konsep (§1.1): (1) hero — konsep dalam satu kalimat, dengan visual peta studio: 10 anggota terhubung ke Kairav dan garis antar-anggota yang pernah berkolaborasi; (2) cara kerja — tiga kartu: karya mandiri, karya bersama, ajakan dari luar; (3) anggota — 10 orang, masing-masing menuju halamannya; (4) karya — terpisah mandiri/kolaborasi, GENIUS UNU sebagai satu contoh; (5) ajakan kolaborasi. "Aturan tampil" tidak di halaman depan |
| `/about` | Bangun ulang | Teks "Tentang Kami" (K11), cara kerja kolektif. Tanpa timeline karangan |
| `/teams` | Bangun ulang | 10 anggota setara, urut alfabetis |
| `/teams/[handle]` | **Baru** (K8) | Profil anggota dan project yang melibatkannya |
| `/works` | Bangun ulang | Dari data project tunggal. Filter mandiri/kolaborasi/anggota baru dibuat setelah ada lebih dari satu project |
| `/works/[slug]` | **Baru** (K17) | Detail project. `/case-studies/*` di-redirect ke sini |
| `/services` | **Hapus dulu** (K31) → "Bidang" nanti | Diturunkan dari keahlian anggota setelah formulir masuk. Sementara disembunyikan dari navigasi |
| `/insights` | **Hapus dulu** (K31) | Satu tulisan contoh (K12) setelah ada isinya |
| `/contact` | Bangun ulang | Email studio (F1), WhatsApp dan GitHub (K30), domisili Sleman. Tanpa alamat jalan |
| `/privacy-policy` | Sederhanakan | Hanya menjelaskan data form kontak |
| `/terms` | Sederhanakan | Syarat penggunaan situs saja, tanpa klausul kontrak |
| `/security-sla` | **Hapus** | K2 |

Komponen sisa template yang dibuang utuh: `Hero` (beserta `ObservabilityConsole`), `TelemetryTicker`, `TestimonialsCompaniesSection`, `AboutTimelineAwardsSection`, `ServicesNumbersSection`, `WhyChooseSection`, `ProjectsShowcaseSection`, `FaqAccordionSection`, `FloatingActionDock`, dan hook `.founder-*` di `animations.ts`.

Aset yang **dipertahankan**: `logo.avif`, `logo-mark.avif`, favicon, dan manifest. Gambar hero halaman (`hero-*.avif`), `footer.avif`, dan `public/images/**` dicek satu per satu, dan yang berasal dari template dibuang.

Arah visual: K16.

---

## 7. Urutan Kerja

1. ~~Finalkan dokumen ini.~~ Selesai (v1.0).
2. Kirim formulir §3.1 ke 10 anggota. Pengumpulan jawaban berjalan paralel dengan langkah berikutnya.
3. Buat satu halaman contoh sesuai K16 dan setujui dulu sebelum lanjut.
4. Buang komponen template dan halaman `security-sla` (§5, §6).
5. Bangun model data baru: anggota (snapshot GitHub + formulir), project (§4.1), insight.
6. Bangun ulang halaman sesuai §6 dengan teks Indonesia. Field yang kosong disembunyikan (K4).
7. Isi Genius, satu insight contoh, dan data anggota yang sudah terkonfirmasi.
8. Bersihkan SEO: JSON-LD, `llms.txt`, sitemap, dan README.
9. Terjemahkan ke bahasa Inggris.

---

## 8. Status Keputusan

Semua pertanyaan desain sudah dijawab (K1–K24). Tinggal fakta dan tindakan berikut, yang tidak menghalangi mulainya redesign:

| Kode | Butuh | Dari siapa | Menghalangi |
|---|---|---|---|
| F1 | ~~Email studio yang aktif~~ **Selesai:** `kairavstud@gmail.com` (20 Desember 2026), sudah dipakai di semua halaman `design/contoh` | Tim | — |
| F2 | Jawaban formulir §3.1 dari 10 anggota | Tiap anggota | Data profil lengkap; tidak menghalangi halaman contoh |
| F3 | Pembuatan GitHub org `kairavstudio` dan pemindahan repo situs | Tim | Link GitHub studio. Instagram dan Threads `@kairavstudio` juga belum dibuat; tombolnya disembunyikan di footer sampai akunnya ada |
| F4 | Penggantian display name GitHub `ilhamkrnwan` | ilhamkrnwan | Kartu anggota sebelum tayang |
| F5 | Izin mengunduh 4 gambar GENIUS UNU dari ilhamkrnwan.vercel.app | ilhamkrnwan | Halaman `/works/genius-unu` |
| F6 | Bagaimana ajakan dari luar dibagi ke anggota (siapa yang membaca, siapa yang memutuskan ikut) | Tim | Kalimat fungsi ke-3 di §1.1 |
| F7 | Asal-usul kolektif: apa yang mempertemukan kesepuluh anggota, dan boleh disebut di situs atau tidak | Tim | Paragraf "Tentang Kami" |
| F9 | Cara memilih 8 project unggulan di halaman depan (usulan pemilik project, giliran antar-anggota, atau keputusan bersama) | Tim | Isi grid karya |
| F8 | Bidang kerja yang mau ditonjolkan: web dan mobile saja, atau juga IoT, machine learning, Web3 (ada di repo beberapa anggota) | Tim | Hero dan halaman Bidang |

Riwayat: Ronde 1 → K1–K7, K21–K23. Ronde 2 → K8–K13, K24. Ronde 3 → K14–K17. Ronde 4 → K18–K20. Port Nuxt (21 Desember 2026) → K31.
