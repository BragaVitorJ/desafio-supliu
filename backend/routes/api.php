<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MusicController;
use App\Http\Controllers\SuggestionController;
use App\Http\Controllers\AuthController;


Route::get('/musics', [MusicController::class, 'index']);
Route::post('/musics', [MusicController::class, 'store'])->middleware('admin');
Route::get('/musics/{id}', [MusicController::class, 'show']);
Route::put('/musics/{id}', [MusicController::class, 'update'])->middleware('admin');
Route::delete('/musics/{id}', [MusicController::class, 'destroy'])->middleware('admin');


Route::get('/suggestions', [SuggestionController::class, 'index']);


Route::middleware('auth:sanctum')->group(function () {
    Route::post('/suggestions', [SuggestionController::class, 'store']);
    Route::patch('/suggestions/{id}/approve', [SuggestionController::class, 'approve'])->middleware('admin');
    Route::patch('/suggestions/{id}/reject', [SuggestionController::class, 'reject'])->middleware('admin');

    Route::get('/me', [AuthController::class, 'me']);
});


Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
