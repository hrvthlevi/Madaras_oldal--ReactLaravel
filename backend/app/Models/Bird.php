<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Bird extends Model
{
    protected $fillable = [
        'name',
        'latin_name',
        'description',
        'image',
        'category',
        'slug',
    ];
}
