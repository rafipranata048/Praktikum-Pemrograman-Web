<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;


class Pengguna extends Model
{
    protected $table = 'pengguna';

    protected $fillable = [
        'nama',
        'email',
        'password',
    ];

    protected $hidden = [
        'password',
    ];

    public function media(): BelongsToMany
    {
        return $this->belongsToMany(
            Media::class,
            'media_pengguna',
            'pengguna_id',
            'media_id'
        )->withTimestamps();
    }
}
