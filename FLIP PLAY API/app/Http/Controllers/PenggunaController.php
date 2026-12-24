<?php

namespace App\Http\Controllers;

use App\Models\Pengguna;
use App\Models\Media;
use App\Http\Resources\PenggunaResource;
use App\Http\Resources\MediaResource;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PenggunaController extends Controller
{

    public function index()
    {
        $pengguna = Pengguna::all();

        return PenggunaResource::collection($pengguna);
    }

    public function store(Request $request): JsonResponse
    {
    $validated = $request->validate([
        'nama' => 'required|string',
        'email' => 'required|email|unique:pengguna,email',
        'password' => 'required|string|min:8',
    ]);

    $validated['password'] = bcrypt($validated['password']);

    $pengguna = Pengguna::create($validated);

    return response()->json([
        'message' => 'Pengguna berhasil ditambahkan.',
        'data' => new PenggunaResource($pengguna)
    ], 201);
    }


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


    public function koleksi($id)
    {
        $pengguna = Pengguna::with('media')->findOrFail($id);

        return new PenggunaResource($pengguna);
    }

    public function destroy($id): JsonResponse
    {
    $pengguna = Pengguna::findOrFail($id);

    $pengguna->delete();

    return response()->json([
        'message' => 'Pengguna berhasil dihapus.'
    ], 200);
    }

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
