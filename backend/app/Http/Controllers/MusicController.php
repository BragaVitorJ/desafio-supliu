<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class MusicController extends Controller
{
    public function index(Request $request)
    {
        $top5 = Music::orderBy('views', 'desc')->take(5)->get();
        $others = Music::orderBy('views', 'desc')->skip(5)->paginate(10);
        return response()->json(['top5' => $top5, 'others' => $others]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string',
            'views' => 'required|integer',
            'youtube_id' => 'required|string',
            'thumb' => 'required|string'
        ]);

        $music = Music::create($request->all());

        return response()->json($music, 201);
    }

    public function show($id)
    {
        return Music::findOrFail($id);
    }

    public function update(Request $request, $id)
    {
        $music = Music::findOrFail($id);
        $music->update($request->all());
        return $music;
    }

    public function destroy($id)
    {
        Music::findOrFail($id)->delete();
        return response()->noContent();
    }
}
