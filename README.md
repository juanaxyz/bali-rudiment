# Bali Rudiment — Website

Website resmi **Bali Rudiment Music Course & Performing Arts** — sekolah musik dan performing arts di Bali sejak 2007. Repo ini berisi landing page sinematik dan situs multi-halaman (program, events, lokasi, pricing, kontak, booking trial).

Dibangun dengan React 19, Vite 8, Tailwind CSS v4, dan Framer Motion.

## Menjalankan

Butuh Node.js 20+.

```bash
npm install
npm run dev
```

Dev server default: `http://localhost:5173`.

## Script

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Dev server + HMR |
| `npm run build` | Build produksi ke `dist/` |
| `npm run preview` | Menjalankan hasil build lokal |
| `npm run lint` | Cek statis `oxlint` |

Urutan wajib setelah perubahan: `npm run lint && npm run build`.

## Struktur

```
src/
├── App.jsx              # Router + Header/Footer + ScrollToTop
├── index.css            # Tailwind v4 @theme (token warna & font)
├── pages/               # Satu file per halaman
│   ├── Home.jsx         # Gabungan section dari components/
│   ├── About.jsx        # Our Story, Timeline, Why/How, Staff, Achievements
│   ├── Programs.jsx     # Overview hybrid
│   ├── ProgramDetail.jsx
│   ├── Events.jsx · Locations.jsx · Pricing.jsx
│   └── Contact.jsx · Book.jsx
├── components/          # Section & UI reusable (Header, Hero, Staff, dll.)
└── data/
    ├── programs.js      # Sumber tunggal data program + body detail
    └── staff.js         # 49 staf asli dari situs owner
public/staff/            # Foto staf (WebP, ~1,2 MB total)
docs/                    # Sitemap & roadmap
PRODUCT.md               # Product truth: user, positioning, brand
```

## Halaman & Routing

| Route | Halaman |
|---|---|
| `/` | Homepage — hero curtain split, programs teaser, staff Leadership, pricing, locations |
| `/about` | Our Story, timeline 2007–2026, Why Learn Music, How We Teach, 49 staf, achievements |
| `/programs` | Overview program: group classes, special programs gratis, private lessons, FAQ |
| `/programs/:slug` | Detail program (9 halaman dari copy owner) |
| `/events` | Event & showcase (jadwal masih sampel) |
| `/locations` | 6 outlet + alamat, telepon, link Maps |
| `/pricing` | Tier harga (rate masih ilustratif) |
| `/contact` | Kontak, program, cabang |
| `/book` | Form booking trial → state konfirmasi + link WhatsApp |

## Design System

Token didefinisikan via `@theme` di `src/index.css` (Tailwind v4, tanpa `tailwind.config.js`).

| Token | Nilai | Pemakaian |
|---|---|---|
| `--color-bg-page` | `#111111` | Latar utama |
| `--color-bg-footer` | `#090909` | Footer |
| `--color-action-primary` | `#c47f4d` | Accent / CTA |
| `--color-text-primary` | `#f4f0ea` | Teks utama |
| `--color-text-secondary` | `#b5ada4` | Teks sekunder |
| `--font-display` | Bebas Neue | Headline |
| `--font-body` | DM Sans | Body & nav |

Aturan motion utama ada di `src/components/Hero.jsx`: kolase 16 kartu dekoratif (`pointer-events-none`), entrance ~1,5 detik, curtain split, dan fallback `useReducedMotion` yang harus tetap utuh.

## Data & Konten

- **Program** — `src/data/programs.js`: 8 program reguler + 4 program spesial gratis. Hanya program yang punya body copy owner mendapat halaman detail; sisanya mengarah ke `/book`.
- **Staff** — `src/data/staff.js`: 49 staf bernama dari `bali-rudiment.com/team` (Leadership 9 · Operations 8 · Support 3 · Instructors 29). 10 entri lowongan `N/A` sengaja disembunyikan. Foto di `public/staff/`.
- **Kontak resmi** — WhatsApp `+62 812-3643-8878`, `marketing@bali-rudiment.com`.
- **Placeholder** ditandai komentar `ponytail:` di kode, tidak pernah dirender ke UI. Jangan hapus penanda tanpa mengganti datanya dengan data owner.

## Aksesibilitas

- Mega menu Programs: hover intent + close-delay, keyboard access (`aria-expanded`, Escape).
- Header tersembunyi memakai `invisible` agar tidak masuk tab order.
- Semua entrance motion menghormati `prefers-reduced-motion`.
- Grid staff: chip `aria-pressed`, flip card `aria-expanded`, Escape mengembalikan fokus ke tombol pembuka.

## Dokumentasi

- [`docs/sitemap.md`](docs/sitemap.md) — struktur halaman & peta navigasi
- [`docs/roadmap.md`](docs/roadmap.md) — status pengerjaan, sisa critique, blocker owner
- [`PRODUCT.md`](PRODUCT.md) — product truth & brand commitments
- [`AGENTS.md`](AGENTS.md) — konvensi kerja di repo ini

## Status

Halaman inti sudah online. Yang masih menunggu owner: harga final, jadwal events, jam operasional per cabang, detail copy Music Theory & Teacher Training, serta foto fasilitas/program otentik. Backend form booking/contact belum terpasang (saat ini client-side + WhatsApp).
