
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\MediaController;
use App\Http\Controllers\PenggunaController;

Route::get('/media', [MediaController::class, 'index']);
Route::get('/media/{media}', [MediaController::class, 'show']);


Route::post('/auth/register', [AuthController::class, 'register']);
Route::post ('/auth/login', [AuthController::class, 'login']);


Route::middleware('auth:api')->group(function () {

    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me', [AuthController::class, 'me']);

    Route::get('/pengguna', [PenggunaController::class, 'index']);

    Route::post('/pengguna/{id}/koleksi/{mediaId}', [PenggunaController::class, 'tambahKoleksi']);

    Route::get('/pengguna/{id}/koleksi', [PenggunaController::class, 'koleksi']);

    Route::delete('/pengguna/{id}/koleksi/{mediaId}', [PenggunaController::class, 'hapusKoleksi']);

    Route::delete('/pengguna/{id}', [PenggunaController::class, 'destroy']);
});

Route::prefix('creator')
    ->middleware(['auth:api', 'role:creator'])
    ->group(function () {

        Route::apiResource('media', MediaController::class)
            ->parameters(['media' => 'media']);
    });
