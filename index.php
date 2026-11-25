
<?php

use App\Models\Anime;
use App\Services\MediaLibrary;

require_once __DIR__ . '/src/Models/Media.php';
require_once __DIR__ . '/src/Models/Anime.php';
require_once __DIR__ . '/src/Services/MediaLibrary.php';


$library = new MediaLibrary();

$library->addMedia(
    new Anime("Naruto", "Action", 220)
);

$library->addMedia(
    new Anime("One Piece", "Adventure", 1100)
);

$library->addMedia(
    new Anime("Demon Slayer", "Action", 63)
);

$library->addMedia(
    new Anime("Attack on Titan", "Action", 87)
);

$library->addMedia(
    new Anime("Jujutsu Kaisen", "Fantasy", 47)
);

$library->addMedia(
    new Anime("Haikyuu", "Sports", 85)
);

$running = true;

while ($running) {

    echo "\n";
    echo "====================================\n";
    echo "       FLIPPLAY MEDIA LIBRARY       \n";
    echo "====================================\n";
    echo "1. Tambah Anime ke Library\n";
    echo "2. Tampilkan Daftar Media\n";
    echo "3. Cari Media berdasarkan Judul\n";
    echo "4. Lihat Detail Anime\n";
    echo "5. Keluar\n";
    echo "====================================\n";

    $choice = trim(readline("Pilih menu (1-5): "));

    switch ($choice) {

        case "1":
            echo "\n=== TAMBAH ANIME ===\n";

            $title = trim(readline("Masukkan judul anime: "));
            $genre = trim(readline("Masukkan genre anime: "));
            $episodesInput = trim(readline("Masukkan jumlah episode: "));

            if (
                $title === "" ||
                $genre === "" ||
                filter_var($episodesInput, FILTER_VALIDATE_INT) === false ||
                (int) $episodesInput <= 0
            ) {
                echo "\nInput tidak valid. Anime gagal ditambahkan.\n";
                break;
            }

            $anime = new Anime(
                $title,
                $genre,
                (int) $episodesInput
            );

            $library->addMedia($anime);

            echo "\nAnime berhasil ditambahkan!\n";
            break;

        case "2":
            echo "\n=== DAFTAR MEDIA FLIPPLAY ===\n";

            $mediaList = $library->listMedia();

            if (empty($mediaList)) {
                echo "Belum ada media di dalam library.\n";
                break;
            }

            foreach ($mediaList as $index => $media) {
                echo "\nMedia ke-" . ($index + 1) . "\n";
                echo $media->getInfo() . "\n";
                echo "------------------------------------\n";
            }

            break;

        case "3":
            echo "\n=== CARI MEDIA ===\n";

            $searchTitle = trim(readline("Masukkan judul anime: "));

            if ($searchTitle === "") {
                echo "Judul tidak boleh kosong.\n";
                break;
            }

            $searchResult = $library->findMedia($searchTitle);

            if ($searchResult !== null) {
                echo "\nMedia ditemukan!\n";
                echo "Judul: " . $searchResult->getTitle() . "\n";
                echo "Genre: " . $searchResult->getGenre() . "\n";
            } else {
                echo "\nMedia tidak ditemukan.\n";
            }

            break;

        case "4":
            echo "\n=== DETAIL ANIME ===\n";

            $detailTitle = trim(readline("Masukkan judul anime: "));

            if ($detailTitle === "") {
                echo "Judul tidak boleh kosong.\n";
                break;
            }

            $detail = $library->findMedia($detailTitle);

            if ($detail !== null) {
                echo "\nInformasi Detail Anime\n";
                echo "------------------------------------\n";
                echo $detail->getInfo() . "\n";
                echo "------------------------------------\n";
            } else {
                echo "\nAnime tidak ditemukan.\n";
            }

            break;

        
        case "5":
            echo "\nTerima kasih telah menggunakan FlipPlay!\n";
            $running = false;
            break;

        default:
            echo "\nPilihan tidak tersedia. Silakan pilih 1-5.\n";
            break;
    }
}
