<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Habitat;

class HabitatSeeder extends Seeder
{
    public function run(): void
    {
        $habitats = [
            [
                'name' => 'Erdők',
                'description' => 'Az erdők számos madárfaj számára biztosítanak táplálékot, búvóhelyet és fészkelési lehetőséget. A lombkorona, a cserjék és az erdő talajának élővilága különböző fajok számára nyújt ideális környezetet.',
                'image' => null,
                'slug' => 'erdok',
            ],
            [
                'name' => 'Vizes élőhelyek',
                'description' => 'A tavak, folyók, mocsarak és nádasok rendkívül gazdag élővilággal rendelkeznek. Ezek az élőhelyek fontos táplálkozási, pihenési és szaporodási területek a vízhez kötődő madarak számára.',
                'image' => null,
                'slug' => 'vizes-elohelyek',
            ],
            [
                'name' => 'Mezők és rétek',
                'description' => 'A nyílt füves területek számos olyan madárfajnak adnak otthont, amelyek a talajon vagy a növényzet között keresik táplálékukat. A természetes rétek különösen fontosak a rovarokban gazdag környezetet kedvelő madarak számára.',
                'image' => null,
                'slug' => 'mezok-es-retek',
            ],
            [
                'name' => 'Városi környezet',
                'description' => 'A parkok, kertek és városi zöldterületek meglepően sok madárfaj számára jelentenek élőhelyet. Egyes fajok kiválóan alkalmazkodtak az emberi környezethez, és a városokban is megtalálják a szükséges táplálékot és fészkelőhelyeket.',
                'image' => null,
                'slug' => 'varosi-kornyezet',
            ],
        ];

        foreach ($habitats as $habitat) {
            Habitat::updateOrCreate(
                ['slug' => $habitat['slug']],
                $habitat
            );
        }
    }
}
