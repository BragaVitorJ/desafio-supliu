<?php

namespace Database\Factories;

use App\Models\Suggestion;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Suggestion>
 */
class SuggestionFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'title' => $this->faker->sentence,
            'youtube_url' => 'https://www.youtube.com/watch?v=' . $this->faker->randomNumber(9),
            'status' => 'pending',
            'user_id' => \App\Models\User::factory(),
        ];
    }
}
