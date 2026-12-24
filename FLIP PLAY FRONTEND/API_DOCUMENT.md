# FlipPlay API Documentation

Base URL:
http://127.0.0.1:8000/api

## Authentication

API menggunakan JSON Web Token (JWT).

Endpoint yang membutuhkan autentikasi harus menyertakan header:

Authorization: Bearer <token>

Role pengguna:
- user
- creator

## 1. Authentication Endpoints

| Method | Endpoint | Auth | Role | Deskripsi |
|---|---|---|---|---|
| POST | /auth/register | Tidak | Semua | Registrasi pengguna baru |
| POST | /auth/login | Tidak | Semua | Login dan mendapatkan JWT |
| GET | /auth/me | Ya | Semua | Mendapatkan profil pengguna |
| POST | /auth/logout | Ya | Semua | Logout dan membatalkan token |

## 2. Media Endpoints

| Method | Endpoint | Auth | Role | Deskripsi |
|---|---|---|---|---|
| GET | /media | Tidak | Semua | Menampilkan daftar media |
| GET | /media/{id} | Tidak | Semua | Menampilkan detail media |
| POST | /creator/media | Ya | creator | Menambahkan media |
| GET | /creator/media | Ya | creator | Menampilkan media milik creator |
| GET | /creator/media/{id} | Ya | creator | Menampilkan detail media creator |
| PUT | /creator/media/{id} | Ya | creator | Memperbarui media |
| PATCH | /creator/media/{id} | Ya | creator | Memperbarui sebagian data media |
| DELETE | /creator/media/{id} | Ya | creator | Menghapus media |

## 3. Media Request Parameters

### POST /creator/media

Content-Type: multipart/form-data

| Parameter | Tipe | Keterangan |
|---|---|---|
| title | String | Judul media |
| type | String | Tipe media |
| genre | String | Genre media |
| thumbnail | File | Gambar thumbnail |

### PUT /creator/media/{id}

Content-Type: multipart/form-data

| Parameter | Tipe | Keterangan |
|---|---|---|
| title | String | Judul media |
| type | String | Tipe media |
| genre | String | Genre media |
| thumbnail | File | Thumbnail baru (opsional) |

Frontend mengirim POST dengan parameter `_method=PUT` untuk mendukung upload file melalui Laravel.

## 4. HTTP Response Codes

| Status | Keterangan |
|---|---|
| 200 | Request berhasil |
| 201 | Data berhasil dibuat |
| 401 | Belum terautentikasi atau token tidak valid |
| 403 | Tidak memiliki izin akses |
| 404 | Data tidak ditemukan |
| 422 | Validasi request gagal |
| 500 | Kesalahan server |
