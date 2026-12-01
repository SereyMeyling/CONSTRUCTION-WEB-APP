<?php

namespace App\Services;
use Livewire\Component;
use Illuminate\Support\Facades\Http; 
class OpenAllAPI
{
    public static function callAPI($prompt)
    {
        $response = Http::withHeaders([
            "Content-Type" => "application/json",
            "Authorization" => "Bearer " . env("OPENAI_API_KEY")
        ])->post("https://api.openai.com/v1/chat/completions", [
                    "model" => "gpt-4o-mini",
                    "input" => $prompt
                ]);
        if ($response->successful()) {
            $text = $response->json()['output'][0]['content'][0]['text'];

        } else {
            $text = "Something is wrong";
        }
        return $text;
    }
}
?>