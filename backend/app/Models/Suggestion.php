<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Suggestion extends Model
{
    use HasFactory;
    protected $fillable = [
        'title',
        'youtube_url',
        'status',
        'user_id'
    ];
}
