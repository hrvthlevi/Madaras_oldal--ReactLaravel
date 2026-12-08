<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Bird;

class BirdSeeder extends Seeder
{
    public function run(): void
    {
        Bird::insert([
            [
                'name' => 'Vörösbegy',
                'latin_name' => 'Erithacus rubecula',
                'description' => 'A vörösbegy apró termetű, jellegzetes narancsvörös mellű énekesmadár.',
                'image' => null,
                'category' => 'Erdei madarak',
                'slug' => 'vorosbegy',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Széncinege',
                'latin_name' => 'Parus major',
                'description' => 'A széncinege gyakori, könnyen felismerhető madár fekete fejjel és sárga hassal.',
                'image' => null,
                'category' => 'Erdei madarak',
                'slug' => 'szencinege',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Fekete rigó',
                'latin_name' => 'Turdus merula',
                'description' => 'A fekete rigó gyakori városi és erdei madár, jellegzetes énekéről is ismert.',
                'image' => null,
                'category' => 'Városi madarak',
                'slug' => 'fekete-rigo',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
