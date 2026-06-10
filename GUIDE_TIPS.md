# SISTECH CAFE — Complete Guide & Tips
## Front-End Engineering Selection Task (Sisters in Tech 2026)

---

## BAGIAN 1: Setup & Clone di VS Code

### Langkah 1 — Install Prerequisites
Pastikan sudah install:
- Node.js v18+ → download di https://nodejs.org/ (pilih LTS)
- Git → download di https://git-scm.com/
- VS Code → download di https://code.visualstudio.com/

Cek apakah sudah terinstall dengan buka terminal/cmd:
```bash
node --version    # harus muncul v18.x.x atau lebih
npm --version     # harus muncul angka versi
git --version     # harus muncul git version x.x.x
```

### Langkah 2 — Extract dan Buka Project
1. Extract file ZIP `sistech-cafe.zip` yang sudah di-download
2. Buka VS Code
3. Klik `File > Open Folder...`
4. Pilih folder `sistech-cafe` yang sudah di-extract
5. VS Code akan membuka project-nya

### Langkah 3 — Install Dependencies
1. Buka terminal di VS Code: tekan `Ctrl + `` (backtick) atau klik `Terminal > New Terminal`
2. Ketik command ini lalu Enter:
```bash
npm install
```
3. Tunggu sampai selesai (biasanya 1-3 menit, tergantung koneksi internet)
4. Kalau ada warning, abaikan saja. Yang penting tidak ada ERROR merah.

---

## BAGIAN 2: Menjalankan Frontend (Development Server)

### Cara Run
Di terminal VS Code, ketik:
```bash
npm run dev
```

### Cara Buka di Browser
Setelah muncul tulisan seperti:
```
  ▲ Next.js 14.2.15
  - Local:        http://localhost:3000
```

Buka browser (Chrome/Firefox), lalu ketik di address bar:
```
http://localhost:3000
```

### Halaman yang Tersedia
- http://localhost:3000           → Home Page (Hero Section)
- http://localhost:3000/menu      → Menu Page (10 menu items)
- http://localhost:3000/about     → About Us Page (story + reviews)
- http://localhost:3000/promo     → Promo Page (5 promos)
- http://localhost:3000/login     → Login Page

### Cara Stop Server
Tekan `Ctrl + C` di terminal, lalu ketik `y` kalau diminta konfirmasi.

---

## BAGIAN 3: Upload ke GitHub

### Langkah 1 — Buat Repository Baru di GitHub
1. Buka https://github.com/new
2. Isi:
   - Repository name: `sistech-cafe`
   - Description: (opsional) "Sistech Cafe website - SISTECH 2026 Selection Task"
   - Pilih **Public**
   - JANGAN centang "Add a README file" (sudah ada di project)
   - JANGAN centang "Add .gitignore" (sudah ada di project)
3. Klik **Create repository**
4. GitHub akan menampilkan halaman dengan instruksi — kita pakai yang "push an existing repository"

### Langkah 2 — Push Code dari VS Code
1. Buka terminal di VS Code
2. Jalankan command ini satu per satu:

```bash
git init
```
```bash
git add .
```
```bash
git commit -m "Initial commit - Sistech Cafe website"
```
```bash
git branch -M main
```
```bash
git remote add origin https://github.com/NAMA_GITHUB_KAMU/sistech-cafe.git
```
(ganti NAMA_GITHUB_KAMU dengan username GitHub kamu yang asli)

```bash
git push -u origin main
```

3. Kalau diminta login, masukkan username dan password/token GitHub kamu
4. Refresh halaman GitHub repo kamu — semua file harus sudah muncul

---

## BAGIAN 4: Deploy ke Vercel (Step-by-Step)

### Langkah 1 — Daftar/Login Vercel
1. Buka https://vercel.com/
2. Klik **Sign Up**
3. Pilih **Continue with GitHub**
4. Authorize Vercel untuk akses GitHub kamu

### Langkah 2 — Import Project
1. Setelah login, klik **"Add New..."** (tombol di kanan atas)
2. Pilih **"Project"**
3. Cari repository `sistech-cafe` di daftar
4. Klik **Import** di sebelahnya

### Langkah 3 — Configure & Deploy
1. Vercel otomatis mendeteksi sebagai Next.js project
2. Framework Preset: **Next.js** (sudah auto-detect)
3. Root Directory: biarkan default (`.`)
4. Build and Output Settings: biarkan default
5. Environment Variables: tidak perlu tambah apa-apa
6. Klik tombol **Deploy**

### Langkah 4 — Tunggu Build
1. Vercel akan mulai build project kamu
2. Tunggu sampai muncul tulisan **"Congratulations!"** dan confetti
3. Biasanya 1-2 menit

### Langkah 5 — Ambil Link
1. Setelah deploy selesai, Vercel akan menampilkan URL seperti:
   `https://sistech-cafe-xxxxx.vercel.app`
2. Klik URL tersebut untuk test — pastikan website kamu buka dengan benar
3. COPY link ini — masukkan ke dalam dokumen essay kamu!

### Troubleshooting Deploy
- Kalau build error, cek log error di Vercel dashboard
- Pastikan `npm run build` berhasil di lokal dulu sebelum push
- Cara test build lokal:
```bash
npm run build
```
Kalau tidak ada error, berarti siap deploy.

---

## BAGIAN 5: 20 Fitur Kreatif (Level 5)

Berikut 20 fitur kreatif yang sudah diimplementasikan di project ini:

### Visual & Animation
1. **Shimmer gradient text** — Judul "SISTECH CAFE" di hero section punya efek gradient yang bergerak (shimmer), memberikan kesan premium dan hidup.

2. **Parallax dot pattern** — Background hero section punya pattern titik-titik yang bergerak lebih lambat saat scroll (parallax effect), menambah kedalaman visual.

3. **Scroll-triggered fade-in animations** — Setiap section dan card muncul dengan animasi fade-in dari bawah saat user scroll ke posisinya, membuat browsing terasa smooth.

4. **Glassmorphism navbar on scroll** — Navbar berubah dari solid gelap menjadi semi-transparan dengan efek blur (glass morphism) saat user scroll ke bawah.

5. **Animated hamburger menu icon** — Icon hamburger di mobile berubah menjadi tanda X dengan animasi rotate yang smooth saat menu dibuka.

6. **Pulsing glow effect on CTA button** — Tombol "See our Menu" di hero punya efek glow yang berdenyut (pulse), menarik perhatian tanpa mengganggu.

7. **Custom pink scrollbar** — Scrollbar browser di-custom dengan warna pink sesuai tema cafe.

### Interaktivitas & Fungsionalitas
8. **Interactive star rating** — Di halaman About Us, user bisa klik bintang untuk memberi rating (1-5). Bintang menyala kuning saat diklik, dan ada hover preview sebelum klik.

9. **Review submission form** — User bisa menulis nama, memilih rating, dan mengirim review tentang cafe. Review langsung muncul di halaman setelah submit.

10. **Toast notification system** — Setiap kali user submit review atau copy promo code, muncul notifikasi kecil di pojok kanan atas yang hilang otomatis setelah 3 detik.

11. **Copy promo code button** — Di halaman Promo, setiap kartu promo punya tombol "Copy Code" yang langsung menyalin kode promo ke clipboard. Tombol berubah jadi "Copied!" setelah diklik.

12. **Countdown timer on promos** — Setiap kartu promo menampilkan sisa waktu promo (hari, jam, menit) yang dihitung otomatis berdasarkan tanggal kadaluarsa.

13. **Login form with validation** — Form login punya validasi real-time: email harus format valid, password minimal 6 karakter. Error message muncul di bawah field yang salah.

14. **Show/hide password toggle** — Di form login, ada icon mata yang bisa diklik untuk menampilkan atau menyembunyikan password.

15. **Loading spinner on login** — Setelah klik "Sign In", muncul animasi loading spinner selama proses login (simulasi), memberikan feedback ke user.

### Layout & UX
16. **Menu category filter** — Di halaman Menu, ada 3 tombol filter (All / Drinks / Food) yang langsung menyaring menu items saat diklik.

17. **Scroll-to-top button** — Tombol panah ke atas muncul di pojok kanan bawah saat user scroll ke bawah, dan menghilang saat di atas. Klik untuk scroll smooth ke atas.

18. **Responsive mobile design** — Semua halaman fully responsive. Navbar berubah jadi hamburger menu di mobile, grid layout menyesuaikan ukuran layar.

19. **Sticky notes story cards** — Di halaman About Us, cerita cafe ditampilkan dalam 3 kartu bergaya sticky note yang sedikit miring (rotated), memberikan kesan personal dan handmade.

20. **Hover effects on menu cards** — Setiap menu card punya efek hover: card naik ke atas (translateY) dengan shadow yang membesar, dan gambar di dalamnya zoom in sedikit. Tag "Best Seller" dan "New" ditampilkan di pojok kiri atas.

---

## Tips Tambahan

### Mengganti Nama di Footer
Buka file `src/components/Footer.tsx`, cari baris:
```tsx
<span className="font-semibold">Sabbia</span>
```
Ganti "Sabbia" dengan nama lengkap kamu.

### Menambah/Mengubah Menu Items
Buka file `src/app/menu/page.tsx`, edit array `menuItems` untuk menambah, mengubah, atau menghapus item menu.

### Menambah/Mengubah Promo
Buka file `src/app/promo/page.tsx`, edit array `promos`.

### Mengganti Gambar
Semua gambar menggunakan URL dari Unsplash (gratis). Untuk ganti gambar:
1. Buka https://unsplash.com/
2. Cari gambar yang kamu mau (misal: "coffee latte")
3. Klik gambar, klik kanan gambar, pilih "Copy image address"
4. Paste URL tersebut di property `img` pada menu item

---

Selamat mengerjakan! Semoga diterima di SISTECH 2026.
