<?php

namespace App\Services;

use App\Models\Media;

class MediaLibrary
{
    private array $mediaList = [];

    public function addMedia(Media $media): void
    {
        $this->mediaList[] = $media;
    }

    public function listMedia(): array
    {
        return $this->mediaList;
    }

    public function findMedia(string $title): ?Media
    {
        foreach ($this->mediaList as $media ){
            if (strtolower($media->getTitle()) === strtolower($title)) {
                return $media;
            }
        }

        return null;
    }


}