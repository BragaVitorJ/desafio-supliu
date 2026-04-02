<?php

namespace App\Http\Controllers;

use App\Models\Suggestion;
use App\Models\Music;
use Illuminate\Http\Request;

class SuggestionController extends Controller
{

    public function index()
    {
        return Suggestion::all();
    }


    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string',
            'youtube_url' => 'required|string'
        ]);

        $suggestion = Suggestion::create([
            'title' => $request->title,
            'youtube_url' => $request->youtube_url,
            'status' => 'pending',
            'user_id' => $request->user()->id
        ]);

        return response()->json($suggestion, 201);
    }


    public function approve($id)
    {
        $suggestion = Suggestion::findOrFail($id);

        $suggestion->status = 'approved';
        $suggestion->save();


        preg_match('/v=([^&]+)/', $suggestion->youtube_url, $matches);
        $youtubeId = $matches[1] ?? null;


        Music::create([
            'title' => $suggestion->title,
            'views' => 0,
            'youtube_id' => $youtubeId,
            'thumb' => "https://img.youtube.com/vi/{$youtubeId}/hqdefault.jpg"
        ]);

        return response()->json(['message' => 'Aprovado com sucesso']);
    }

    public function reject($id)
    {
        $suggestion = Suggestion::findOrFail($id);
        $suggestion->status = 'rejected';
        $suggestion->save();
        return response()->json(['message' => 'Reprovado com sucesso']);
    }
}
