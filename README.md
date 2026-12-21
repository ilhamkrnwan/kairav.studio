# Kairav Studio

Website Kairav Studio, tim developer dari Sleman, Yogyakarta, yang mengerjakan website, integrasi sistem, adopsi AI, dan IoT.

Keputusan isi dan desain ada di [kairavstudio.md](kairavstudio.md), istilah baku di [GLOSSARY.md](GLOSSARY.md).

## Struktur

| Folder | Isi |
| :-- | :-- |
| `app/pages` | Halaman: `/`, `/about`, `/teams`, `/teams/[handle]`, `/works`, `/works/[slug]`, `/contact`, `/privacy-policy`, `/terms` |
| `app/components` | `SiteNav`, `SiteFooter`, `KaikaiArt` (maskot) |
| `app/data` | `members.ts` (data publik GitHub anggota) dan `projects.ts`. Semua halaman membaca dari sini |
| `public/kit` | CSS dan JS desain dari prototipe `design/contoh`, disalin apa adanya. Dijalankan oleh `app/plugins/kit.client.ts` |
| `i18n/lang/id` | Terjemahan Indonesia. Key-nya kalimat bahasa Inggris, jadi bahasa Inggris tidak butuh file |
| `shared/utils/site.ts` | Email, WhatsApp, GitHub, dan domain studio |
| `design/contoh` | Prototipe HTML yang sudah disetujui, acuan sampai port selesai |

Bahasa Indonesia ada di `/`, bahasa Inggris di `/en`. Teks ditulis `$t('English sentence')` dan padanan Indonesianya di `i18n/lang/id/*.json`.

Tautan antarhalaman memakai `<a>` biasa (muat ulang penuh), karena script kit berjalan sekali per halaman.

## Development

Butuh [Bun](https://bun.sh).

```bash
bun install
bun run dev        # http://localhost:3000
bun run generate   # situs statis di .output/public
bun run preview
```

## Gambar saat tautan dibagikan

Nuxt mengambil gambar Open Graph dan X dari `public/og` sesuai rute dan bahasa di `app/data/og.json`. Build biasa menggunakan JPEG yang sudah tersimpan.

Jalankan ulang generator setelah mengubah anggota, project, terjemahan, domain, atau desain di `scripts/og.html`. Generator memakai Node.js 22.18+ dan Chromium untuk merender kartu 1200 × 630. Akses GitHub diperlukan untuk memuat avatar anggota.

```bash
bunx playwright install chromium
bun run og
bun run generate
```

Sertakan gambar, berkas JSON, dan metadata prototipe yang diperbarui dalam perubahan yang sama. Prototipe `anggota-detail.html?u=…` memakai sampul umum karena semua profil memakai satu HTML. Setiap halaman `/teams/[handle]` di Nuxt punya sampul sendiri.

## Kontak

- Email: [kairavstud@gmail.com](mailto:kairavstud@gmail.com)
- WhatsApp: [+62 877-6129-6676](https://api.whatsapp.com/send/?phone=6287761296676&text=Halo+Kairav+Studio%2C+saya+ingin+konsultasi+proyek.)
- GitHub: [KAIRAV-STUDIO](https://github.com/KAIRAV-STUDIO)

## Lisensi

Hak cipta © 2026 Kairav Studio. Source code website ini tidak untuk didistribusikan ulang tanpa izin tertulis.
