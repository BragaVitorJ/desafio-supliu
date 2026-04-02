<?php

namespace Tests\Feature;

use App\Models\User;
use App\Models\Suggestion;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SuggestionTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_can_suggest_music()
    {
        $user = User::factory()->create();
        $this->actingAs($user, 'sanctum');

        $response = $this->postJson('/api/suggestions', [
            'title' => 'Test Music',
            'youtube_url' => 'https://www.youtube.com/watch?v=123456789'
        ]);

        $response->assertStatus(201)
                 ->assertJson(['title' => 'Test Music']);
    }

    public function test_admin_can_approve_suggestion()
    {
        $admin = User::factory()->create(['is_admin' => true]);
        $suggestion = Suggestion::factory()->create(['status' => 'pending']);

        $this->actingAs($admin, 'sanctum');

        $response = $this->patchJson("/api/suggestions/{$suggestion->id}/approve");

        $response->assertStatus(200)
                 ->assertJson(['message' => 'Aprovado com sucesso']);
    }

    public function test_non_admin_cannot_approve_suggestion()
    {
        $user = User::factory()->create(['is_admin' => false]);
        $suggestion = Suggestion::factory()->create(['status' => 'pending']);

        $this->actingAs($user, 'sanctum');

        $response = $this->patchJson("/api/suggestions/{$suggestion->id}/approve");

        $response->assertStatus(403);
    }
}
