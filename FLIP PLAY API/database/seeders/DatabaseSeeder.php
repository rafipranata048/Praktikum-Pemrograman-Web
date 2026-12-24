<?php

namespace Database\Seeders;

use App\Models\Pengguna;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        Pengguna::updateOrCreate(
            ['email' => 'creator@gmail.com'],
            [
                'nama' => 'Creator FlipPlay',
                'password' => Hash::make('creator123'),
                'role' => 'creator',
            ]
        );
    }
}
