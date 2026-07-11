<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Laravel\Socialite\Facades\Socialite;
use Illuminate\Http\Request;

class GoogleController extends Controller
{
    public function redirect()
    {
        return Socialite::driver('google')->redirect();
    }

    public function callback(Request $request)
    {

        if ($request->has('error')) {
            return redirect()
                ->route('login')
                ->with('error', 'La connexion avec Google a été annulée.');
        }

        $googleUser = Socialite::driver('google')->stateless()->user();

        // 1. Recherche par Google ID
        $user = User::where('google_id', $googleUser->id)->first();

        if ($user) {
            Auth::login($user);

            return redirect()->intended('/dashboard');
        }

        // 2. Recherche par email
        $user = User::where('email', $googleUser->email)->first();

        if ($user) {
            $user->update([
                'google_id' => $googleUser->id,
            ]);

            Auth::login($user);

            return redirect()->intended('/dashboard');
        }

        // 3. Création du compte
        $user = User::create([
            'name' => $googleUser->name,
            'email' => $googleUser->email,
            'google_id' => $googleUser->id,
            'password' => Hash::make(Str::random(32)),
            'email_verified_at' => now(),
        ]);

        Auth::login($user);

        return redirect()->intended('/dashboard');
    }
}