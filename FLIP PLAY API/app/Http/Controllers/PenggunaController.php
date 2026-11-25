<?php

namespace App\Http\Controllers;

use App\Models\Pengguna;
use App\Models\Media;
use App\Http\Resources\PenggunaResource;
use App\Http\Resources\MediaResource;
use Illuminate\Http\JsonResponse;

class PenggunaController extends Controller
{
    // Menampilkan seluruh pengguna
    public function index()
    {
        $pengguna = Pengguna::all();

        return PenggunaResource::collection($pengguna);
    }

    // Menambahkan media ke koleksi pengguna
    public function tambahKoleksi($id, $mediaId): JsonResponse
    {
        $pengguna = Pengguna::findOrFail($id);
        $media = Media::findOrFail($mediaId);

        if ($pengguna->media()->where('media_id', $mediaId)->exists()) {
            return response()->json([
                'message' => 'Media sudah ada dalam koleksi pengguna.'
            ], 409);
        }

        $pengguna->media()->attach($mediaId);

        return response()->json([
            'message' => 'Media berhasil ditambahkan ke koleksi.'
        ], 201);
    }

    // Menampilkan koleksi media pengguna
    public function koleksi($id)
    {
        $pengguna = Pengguna::with('media')->findOrFail($id);

        return new PenggunaResource($pengguna);
    }

    // Menghapus media dari koleksi pengguna
    public function hapusKoleksi($id, $mediaId): JsonResponse
    {
        $pengguna = Pengguna::findOrFail($id);

        $terhapus = $pengguna->media()->detach($mediaId);

        if (!$terhapus) {
            return response()->json([
                'message' => 'Media tidak ditemukan dalam koleksi.'
            ], 404);
        }

        return response()->json([
            'message' => 'Media berhasil dihapus dari koleksi.'
        ]);
    }
}
