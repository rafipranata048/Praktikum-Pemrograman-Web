# FlipPlay Frontend

Frontend aplikasi FlipPlay yang dibangun menggunakan HTML, CSS, dan JavaScript Native serta terintegrasi dengan REST API Laravel.

## Teknologi

- HTML5
- CSS3
- JavaScript ES Modules
- Laravel REST API
- JWT Authentication
- Fetch API
- FormData

## Fitur

- Registrasi dan login pengguna.
- Autentikasi menggunakan JWT.
- Menampilkan daftar media dari API.
- Creator Studio khusus pengguna dengan role creator.
- Menambahkan media.
- Mengedit media.
- Menghapus media.
- Upload thumbnail.
- Validasi input dan penanganan error API.
- Logout.

## Struktur Folder

FLIP PLAY FRONTEND/
├── index.html
├── login.html
├── register.html
├── README.md
├── css/
│   └── style.css
└── js/
    ├── config.js
    ├── api.js
    ├── auth.js
    └── app.js


## Konfigurasi

Atur alamat backend API pada file `js/config.js`.


export const API_BASE_URL = "http://127.0.0.1:8000/api";


## Cara Menjalankan

1. Jalankan backend Laravel.
2. Pastikan database sudah aktif.
3. Pastikan endpoint API dapat diakses.
4. Jalankan frontend menggunakan Live Server.
5. Buka halaman `index.html` melalui Live Server.

## Autentikasi

Aplikasi menggunakan JWT sebagai mekanisme autentikasi. Token disimpan di localStorage dan dikirim melalui header Authorization menggunakan format Bearer Token.


## Environment Configuration

File .env.example berisi contoh konfigurasi alamat backend API.

Untuk menjalankan frontend saat ini, alamat API diatur melalui file `js/config.js`.

Pastikan alamat API sesuai dengan alamat server backend Laravel.


## Demo Accounts

Aplikasi menyediakan dua jenis akun untuk pengujian:

### User
- Email: [email akun user]
- Password: [password akun user]
- Role: user

### Creator
- Email: [email akun creator]
- Password: [password akun creator]
- Role: creator

Akun creator digunakan untuk mengakses Creator Studio dan melakukan pengelolaan media.
