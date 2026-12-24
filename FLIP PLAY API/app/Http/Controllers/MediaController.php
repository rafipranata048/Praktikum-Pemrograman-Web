<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreMediaRequest;
use App\Http\Requests\UpdateMediaRequest;
use App\Http\Resources\MediaResource;
use App\Models\Media;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class MediaController extends Controller
{
    public function index(Request $request)
    {
        $media = Media::query()
            ->when($request->search, function ($query, $search) {
                $query->where('title', 'like', "%{$search}%");
            })
            ->latest()
            ->get();

        return MediaResource::collection($media);
    }

    public function show(Media $media)
    {
        $media->load('pengguna');

        return new MediaResource($media);
    }

    public function store(StoreMediaRequest $request)
    {
        $data = $request->validated();

        $data['thumbnail'] = $request->file('thumbnail')
            ->store('thumbnails', 'public');

        $media = Media::create($data);

        return (new MediaResource($media))
            ->response()
            ->setStatusCode(201);
    }

    public function update(UpdateMediaRequest $request, Media $media)
    {
        $data = $request->validated();

        if ($request->hasFile('thumbnail')) {
            if ($media->thumbnail) {
                Storage::disk('public')->delete($media->thumbnail);
            }

            $data['thumbnail'] = $request->file('thumbnail')
                ->store('thumbnails', 'public');
        }

        $media->update($data);

        return new MediaResource($media);
    }

    public function destroy(Media $media)
    {
        if ($media->thumbnail) {
            Storage::disk('public')->delete($media->thumbnail);
        }

        $media->delete();

        return response()->json([
            'message' => 'Media berhasil dihapus.'
        ]);
    }
}
