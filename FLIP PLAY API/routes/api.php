
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MediaController;

Route::apiResource('media', MediaController::class)
    ->parameters(['media' => 'media']);



use App\Http\Controllers\PenggunaController;

Route::get('/pengguna', [PenggunaController::class, 'index']);

Route::post('/pengguna/{id}/koleksi/{mediaId}', [PenggunaController::class, 'tambahKoleksi']);

Route::get('/pengguna/{id}/koleksi', [PenggunaController::class, 'koleksi']);

Route::delete('/pengguna/{id}/koleksi/{mediaId}', [PenggunaController::class, 'hapusKoleksi']);

