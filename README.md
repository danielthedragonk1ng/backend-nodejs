# Backend Node.js - Tugas
Backend sederhana berbasis Node.js, Express, dan Prisma ORM. API ini menyediakan CRUD untuk `users` dan `products`, menggunakan SQLite untuk pengembangan lokal.


## 📷 Screenshoot Project
### API Health Check
![API Health Check](./assets/screenshots/check-status.png)

### Get All Users
![Get Users API](./assets/screenshots/get-users.png)

### Get All Products
![Get Products API](./assets/screenshots/get-products.png)

### Prisma Studio - Users Table
![Prisma Studio Users](./assets/screenshots/prisma-studio-user.png)

### Prisma Studio - Products Table
![Prisma Studio Products](./assets/screenshots/prisma-studio-products.png)

### Prisma Studio - Edit Data
![Prisma Studio Edit](./assets/screenshots/prisma-studio-edit.png)


## ✨ Fitur Utama

- CRUD Users & Products
- Validasi input dengan Zod
- Sanitasi input (XSS prevention) dengan `sanitize-html`
- Helmet untuk HTTP security headers
- CORS terbatas (whitelist untuk development)
- Rate limiting (express-rate-limit)
- Structured logging dengan Pino
- Graceful shutdown dan global error handler
- Prisma ORM + Prisma Studio

## 📁 Struktur Folder

```
backend-tugas/
├── prisma/
│   ├── migrations/              # Database migrations
│   │   └── 20251125085607_phone_to_string/
│   ├── schema.prisma            # Prisma schema (User & Product models)
│   └── dev.db                   # SQLite database (local development)
│
├── src/
│   ├── controllers/             # Business logic untuk endpoints
│   │   ├── user.controller.js
│   │   └── product.controller.js
│   │
│   ├── routes/                  # Route definitions
│   │   ├── user.routes.js
│   │   └── product.routes.js
│   │
│   ├── validators/              # Input validation schemas (Zod)
│   │   ├── user.validator.js
│   │   └── product.validator.js
│   │
│   ├── middlewares/             # Custom middleware
│   │   └── sanitize.js          # XSS prevention (sanitize-html)
│   │
│   └── utils/                   # Utility functions
│       └── logger.js            # Pino logger configuration
│
├── assets/
│   ├── readme-screenshot.svg    # Preview image untuk README
│   └── screenshots/             # Screenshots folder (opsional)
│
├── .env                         # Environment variables (local)
├── .env.example                 # Example environment variables
├── .gitignore                   # Git ignore rules
├── package.json                 # Dependencies & scripts
├── package-lock.json            # Dependency lock file
├── server.js                    # Express server entry point
└── README.md                    # Project documentation
```

### Penjelasan struktur

- **prisma/** — Konfigurasi database, schema, dan migrations.
- **src/controllers/** — Logika bisnis untuk setiap endpoint (CRUD operations).
- **src/routes/** — Definisi route dan middleware validation.
- **src/validators/** — Zod schema untuk validasi input (users, products).
- **src/middlewares/** — Custom middleware (sanitasi HTML, logger, dll).
- **src/utils/** — Fungsi utility seperti logger configuration.
- **assets/** — File statis (gambar, screenshot, dll).
- **server.js** — Entry point aplikasi (Express setup, middleware, routes).

## 🚀 Quick Start

1. Install dependencies

```powershell
npm install
```

2. Pastikan file `.env` ada di root (contoh):

```
PORT=4000
NODE_ENV=development
DATABASE_URL=file:./dev.db
LOG_LEVEL=info
```

3. Generate Prisma client + jalankan migrasi

```powershell
npx prisma generate --schema=prisma/schema.prisma
npx prisma migrate dev --name init --schema=prisma/schema.prisma
```

4. Jalankan server

```powershell
# development (requires nodemon)
npm run dev

# production
npm start
```

Server berjalan di: `http://localhost:4000` (atau sesuai `PORT` di `.env`).

## 📋 API Endpoints

Users
- GET `/users` — Ambil semua user
- GET `/users/:id` — Ambil user berdasarkan ID
- POST `/users` — Buat user baru
- PUT `/users/:id` — Update user
- DELETE `/users/:id` — Hapus user

Products
- GET `/products` — Ambil semua produk
- GET `/products/:id` — Ambil produk berdasarkan ID
- POST `/products` — Buat produk baru
- PUT `/products/:id` — Update produk
- DELETE `/products/:id` — Hapus produk

Health
- GET `/` — Root welcome message

## 📄 Contoh Request

Create user
```powershell
curl -X POST http://localhost:4000/users -H "Content-Type: application/json" -d '{"name":"Frans","email":"frans@mail.com","phoneNumbers":"081234567890"}'
```

Update user (contoh)
```powershell
curl -X PUT http://localhost:4000/users/1 -H "Content-Type: application/json" -d '{"name":"Frans Updated","phoneNumbers":"0812340000"}'
```

Create product
```powershell
curl -X POST http://localhost:4000/products -H "Content-Type: application/json" -d '{"name":"Tas", "price":100000, "stock":10}'
```

## 🧭 Prisma & Database

- Schema: `prisma/schema.prisma` (SQLite by default)
- Buka Prisma Studio untuk mengelola data:

```powershell
npx prisma studio --schema=prisma/schema.prisma
```

Prisma Studio default membuka di: `http://localhost:5556`.

### Ringkasan model (sesuai repository saat ini)

User
```prisma
model User {
  id           Int      @id @default(autoincrement())
  name         String
  email        String   @unique
  phoneNumbers String?
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt
}
```

Product
```prisma
model Product {
  id        Int      @id @default(autoincrement())
  name      String
  price     Int
  stock     Int      @default(0)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

## 🔒 Security (apa yang sudah ada)

- Helmet untuk HTTP headers
- CORS whitelist (development origins)
- Rate limiting via `express-rate-limit`
- Input validation (Zod) dan sanitasi (sanitize-html)
- Error handling dan logging (pino)

Rekomendasi keamanan tambahan (opsional):
- Tambahkan authentication/authorization (JWT/session)
- Konfigurasi CSP via Helmet di production
- Pastikan `pino-pretty` hanya dipakai di development
- Jalankan `npm audit` dan perbaiki vulnerabilities

## 📦 NPM Scripts (sesuai repository)

```json
{
  "start": "node server.js",
  "dev": "nodemon server.js",
  "prisma:migrate": "prisma migrate dev",
  "prisma:generate": "prisma generate",
  "prisma:studio": "prisma studio"
}
```

## 🛠 Troubleshooting

- Port sudah dipakai (EADDRINUSE): ubah `PORT` di `.env` atau hentikan proses yang menggunakan port.
- Prisma errors: pastikan `DATABASE_URL` di `.env` benar, jalankan `npx prisma generate` setelah mengubah schema.
- Phone number error: schema sekarang menggunakan `String?` untuk phoneNumbers — migrasi harus dijalankan agar perubahan tersimpan.


Made with ❤️ — adaptasi README sesuai project Anda.
