<?php

namespace App\Models;

use Override;

class Anime extends Media
{
    private int $episode;

    public function __construct(
        string $title, 
        string $genre,
        int $episode
        )
    {
        parent::__construct($title, $genre);

        $this->episode = $episode;
    }

    public function getInfo(): string
    {
        return parent::getInfo()
        . "\nEpisode: {$this->episode}";
    }

}

