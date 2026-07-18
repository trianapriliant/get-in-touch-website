# Portfolio

Website portfolio berbasis Next.js 15, React 19, TypeScript, Tailwind CSS 4, dan
Framer Motion. Konten utama dipisahkan dari komponen agar data proyek,
pengalaman, pendidikan, sertifikat, dan skill mudah diperbarui.

## Menjalankan secara lokal

Gunakan Node.js 20 LTS. File `.nvmrc` sudah disediakan untuk pengguna `nvm`.

```bash
nvm use
npm ci
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000). Jika `nvm use` belum dapat
menemukan Node 20, jalankan `nvm install` terlebih dahulu.

> Node 25 tidak direkomendasikan untuk versi Next.js yang digunakan proyek ini
> karena Web Storage eksperimentalnya dapat menyebabkan error saat development.

## Pemeriksaan sebelum commit

```bash
npm run lint
npm run build
```

Kedua perintah tersebut juga memeriksa TypeScript. Build menghasilkan seluruh
halaman sebagai konten statis.

## Lokasi yang sering diperbarui

- `data/projects.ts` — proyek yang sudah selesai
- `data/projectsOngoing.ts` — proyek yang masih berjalan
- `data/experience.ts` — pengalaman
- `data/education.ts` — pendidikan
- `data/certificates.ts` — sertifikat
- `data/skills.ts` — daftar skill
- `data/siteMetadata.ts` — identitas dan metadata situs
- `public/images/` — gambar profil, proyek, sertifikat, dan skill

Halaman berada di `app/`, komponen reusable di `components/`, dan styling global
di `styles/globals.css`.
