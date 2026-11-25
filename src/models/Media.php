<?php

namespace App\Models;

class Media
{
    private string $title;
    private string $genre;

    public function __construct(string $title, string $genre)
    {
        $this->title = $title;
        $this->genre = $genre;
    }

    public function getTitle(): string
    {
        return $this->title;
    }

    public function getGenre(): string
    {
        return $this->genre;
    }

    public function getInfo(): string
    {
        return "Judul: {$this->title}\nGenre: {$this->genre}";
    }
}