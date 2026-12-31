# FlipPlay

## 1. Deskripsi Proyek

**FlipPlay** merupakan aplikasi pengelolaan dan penayangan konten media yang dikembangkan sebagai proyek praktikum Pemrograman Web. Aplikasi ini mengintegrasikan frontend dengan backend berbasis Laravel melalui REST API.

FlipPlay menyediakan fitur autentikasi pengguna, pengelolaan konten, serta pengunggahan gambar sampul. Aplikasi juga menerapkan pembagian hak akses berdasarkan peran pengguna sehingga fitur tertentu hanya dapat digunakan oleh pengguna dengan hak akses yang sesuai.

## 2. Instalasi, Konfigurasi, dan Cara Menjalankan

### A. Persyaratan

Pastikan perangkat telah memiliki:
- PHP dan Composer.
- MySQL.
- Node.js dan npm (jika diperlukan oleh frontend).
- Web browser.
- Git.

### B. Instalasi Proyek

1. Clone repository FlipPlay:

   ```bash
   git clone [URL_REPOSITORY]
   ```

2. Masuk ke direktori proyek:

   ```bash
   cd FlipPlay
   ```

3. Instal dependensi backend:

   ```bash
   composer install
   ```

4. Buat file konfigurasi environment:

   ```bash
   cp .env.example .env
   ```

   Pada Windows PowerShell, perintahnya:

   ```powershell
   Copy-Item .env.example .env
   ```

### C. Konfigurasi

1. Buka file `.env`.
2. Sesuaikan konfigurasi database dengan database lokal:

   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=nama_database
   DB_USERNAME=root
   DB_PASSWORD=
   ```

3. Generate application key:

   ```bash
   php artisan key:generate
   ```

4. Jalankan migrasi database:

   ```bash
   php artisan migrate
   ```

5. Jika proyek menggunakan penyimpanan file Laravel, jalankan:

   ```bash
   php artisan storage:link
   ```

### D. Menjalankan Proyek

1. Jalankan backend Laravel:

   ```bash
   php artisan serve
   ```

2. Jalankan frontend sesuai konfigurasi proyek yang digunakan.
3. Buka frontend melalui browser.
4. Pastikan backend dan frontend sudah terhubung sehingga permintaan data melalui REST API dapat berjalan.

## 3. Fitur dan Cara Penggunaan

### A. Registrasi dan Login

**Deskripsi:**  
Fitur autentikasi digunakan untuk membuat akun dan masuk ke dalam aplikasi.

**Cara penggunaan:**
1. Buka halaman registrasi.
2. Masukkan informasi akun yang diminta.
3. Kirim formulir registrasi.
4. Setelah akun berhasil dibuat, masuk melalui halaman login.
5. Masukkan kredensial akun untuk memperoleh akses ke aplikasi.

### B. Hak Akses Berdasarkan Role

**Deskripsi:**  
Aplikasi membedakan hak akses pengguna berdasarkan role, yaitu user dan creator.

**Cara penggunaan:**
1. Login menggunakan akun yang telah terdaftar.
2. Sistem memeriksa role akun.
3. Pengguna dengan role user hanya dapat mengakses fitur yang diizinkan untuk user.
4. Pengguna dengan role creator dapat mengakses fitur pengelolaan konten melalui Creator Studio.

### C. Creator Studio

**Deskripsi:**  
Creator Studio merupakan halaman untuk mengelola konten yang tersedia di aplikasi.

**Cara penggunaan:**
1. Login menggunakan akun creator.
2. Buka halaman Creator Studio.
3. Gunakan fitur pengelolaan konten yang tersedia.

### D. Menambahkan Konten

**Deskripsi:**  
Fitur ini digunakan creator untuk menambahkan konten baru.

**Cara penggunaan:**
1. Buka Creator Studio.
2. Pilih fitur tambah konten.
3. Isi informasi konten sesuai formulir.
4. Kirim formulir untuk menyimpan konten.
5. Sistem akan mengirim data ke backend melalui REST API.

### E. Mengunggah Cover Konten

**Deskripsi:**  
Fitur upload digunakan untuk menambahkan gambar sampul pada konten.

**Cara penggunaan:**
1. Buka formulir tambah atau ubah konten.
2. Pilih gambar sampul dari perangkat.
3. Kirim formulir.
4. Sistem mengunggah file ke backend.
5. Gambar yang berhasil diunggah ditampilkan sebagai cover konten.

### F. Mengubah Konten

**Deskripsi:**  
Fitur ini digunakan untuk memperbarui informasi konten yang sudah tersimpan.

**Cara penggunaan:**
1. Buka Creator Studio.
2. Pilih konten yang ingin diubah.
3. Perbarui informasi yang diperlukan.
4. Simpan perubahan.

### G. Menghapus Konten

**Deskripsi:**  
Fitur ini digunakan untuk menghapus konten yang sudah tidak diperlukan.

**Cara penggunaan:**
1. Buka Creator Studio.
2. Pilih konten yang ingin dihapus.
3. Gunakan tombol hapus.
4. Konfirmasi penghapusan jika tersedia.

### H. Validasi dan Penanganan Error

**Deskripsi:**  
Sistem melakukan validasi terhadap data yang dikirimkan dan memberikan respons ketika terjadi kesalahan.

**Cara penggunaan:**
1. Masukkan data pada formulir.
2. Kirim formulir.
3. Jika data tidak sesuai ketentuan, sistem menampilkan pesan kesalahan.
4. Perbaiki data berdasarkan pesan yang ditampilkan, kemudian kirim kembali.

---

**Catatan:** Sesuaikan nama fitur, tampilan, dan langkah penggunaan dengan implementasi akhir aplikasi FlipPlay. Hapus fitur yang belum diimplementasikan agar isi README sesuai dengan kondisi proyek sebenarnya.