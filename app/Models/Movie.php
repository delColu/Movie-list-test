<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Movie extends Model
{
    protected $primaryKey = 'movie_id';
    protected $fillable = [
        'poster',
        'title',
        'year',
        'rating',
        'description',
        'favorite',
    ];
}
