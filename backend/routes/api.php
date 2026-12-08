
<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Models\Bird;
use App\Models\Habitat;
use App\Models\Article;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

// Birds
Route::get('/birds', function () {
    return Bird::all();
});

Route::get('/birds/{slug}', function (string $slug) {
    return Bird::where('slug', $slug)->firstOrFail();
});

// Habitats
Route::get('/habitats', function () {
    return Habitat::all();
});

Route::get('/habitats/{slug}', function (string $slug) {
    return Habitat::where('slug', $slug)->firstOrFail();
});

// Articles
Route::get('/articles', function () {
    return Article::all();
});

Route::get('/articles/{slug}', function (string $slug) {
    return Article::where('slug', $slug)->firstOrFail();
});
