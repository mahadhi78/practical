<?php

namespace App\Http\Controllers\Auth;

use App\Models\User;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use App\Http\Requests\Auth\RegisterRequest;

class RegisterController extends Controller
{
    /**
     * Show registration form
     */
    public function showForm()
    {
        return view('auth.register');
    }

    /**
     * Handle registration
     */
    public function register(RegisterRequest $request)
    {
        // Get validated data
        $data = $request->validated();

        // Create user
        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => Hash::make($data['password']),
        ]);

        // Option 1: Auto-login after registration
        // Auth::login($user);

        // Option 2: Redirect to login page if you don't want auto-login
        return redirect()->route('login')->with('success', 'Registration successful! Please login.');

        // Redirect to dashboard
        // return redirect()->route('dashboard');
    }
}
