# Belajar Backend Authentication Node.js by Edwin Kurnia Rahman

Selamat datang di repositori workshop backend! Project ini dirancang untuk mempermudah pemahaman tentang sistem autentikasi modern menggunakan Node.js, Express, dan MySQL.

---

## 🚀 Fitur Utama

- **User Registration**: Pendaftaran pengguna baru dengan hashing password otomatis menggunakan `bcryptjs`.
- **User Login**: Autentikasi aman yang menghasilkan JSON Web Token (JWT).
- **Forgot & Reset Password**: Sistem pemulihan password yang aman menggunakan token unik dan integrasi pengiriman email via **Mailtrap**.
- **Interactive API Documentation**: Dokumentasi API lengkap dan interaktif menggunakan **Swagger UI**.
- **Security Best Practices**: Implementasi hashing password, token-based authentication, dan environment variables.

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **Authentication**: JSON Web Token (JWT)
- **Security**: Bcrypt.js
- **Documentation**: Swagger UI / OpenAPI 3.0
- **Email Service**: Mailtrap (Nodemailer)

---

## 📋 1. Prasyarat (Wajib Install)

Sebelum memulai, pastikan software berikut sudah terinstall di laptop Anda:

1.  **Node.js (Versi LTS)** - [Download di sini](https://nodejs.org/)
2.  **XAMPP / Laragon / MAMP** (Untuk Database MySQL)
3.  **Visual Studio Code** (Text Editor)
4.  **Postman / Insomnia** (Untuk testing API)
5.  **Git** (Opsional)

### ✅ Cek Versi (Verifikasi Instalasi)
Buka terminal (CMD / PowerShell / Terminal VS Code), lalu ketik perintah berikut untuk memastikan Node.js sudah terbaca:

```bash
# Cek versi Node.js (Minimal v16.x atau lebih baru)
node -v

# Cek versi NPM
npm -v

# Install Library
npm install express mysql2 bcryptjs jsonwebtoken nodemailer dotenv body-parser mailtrap swagger-jsdoc swagger-ui-express
```

### 📁 Struktur Folder
```text
my-api/
├── node_modules/       (Otomatis muncul setelah npm install)
├── config/
│   └── db.js           (Koneksi Database)
│   └── swagger.js      (Dokumentasi API)
├── controllers/
│   └── authController.js (Logika Utama)
├── routes/
│   └── authRoutes.js   (Alamat URL)
├── .env                (Konfigurasi Rahasia)
├── app.js              (File Utama)
├── database.sql        (Script SQL)
└── package.json
```

### 🔐 Konfigurasi Environment (`.env`)
Buat file baru bernama `.env` di root directory dan masukkan konfigurasi berikut:

```env
# Konfigurasi Database
DB_HOST=ppiygf.h.filess.io
DB_PORT=61031
DB_USER=learning_db_atethosego
DB_PASSWORD=faRdun-fiqpis-rycqu7
DB_NAME=learning_db_atethosego

# Konfigurasi Token JWT
JWT_SECRET=rahasia_super_aman

# Konfigurasi Port
PORT=3000

# Konfigurasi Mailtrap
MAIL_USER=693fb4de5d5efc
MAIL_PASS=cfd6655220477d
MAIL_TOKEN_MAILTRAP=a7899a7b7bdfb8029af4e283cbc46708
```

### ▶️ Menjalankan Aplikasi
```bash
node app.js
```