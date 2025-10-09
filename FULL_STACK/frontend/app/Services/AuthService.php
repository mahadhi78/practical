<?php

namespace App\Services;

use App\Repository\AuthRepository;
use Illuminate\Support\Facades\Auth;

class AuthService
{
    /**
     * Create a new class instance.
     */
    protected $auth;
    public function __construct(AuthRepository $authRepository)
    {
        $this->auth = $authRepository;
        //
    }


    /**
     * *
     * @param mixed $request
     * @return mixed array{email: string, token: mixed, user: \App\Models\User|bool}
     */
    public function login($request)
    {
        if (!Auth::attempt(['email' => $request['email'], "password" => $request['password']])) {
            return false;
        }

        $user = Auth::user();
        $token = $user->createToken('token')->accessToken;

        return [
            'token' => $token,
            'email' => $user->email,
            'user' => [
                "email" =>$user->email,
                "name" =>$user->name,
                "role" =>$user->role ?? "admin",
            ]
        ];
    }



    /**
     * Summary of register
     * @param mixed $request
     * @return mixed array{token: null, user: \App\Models\User|bool}
     */
    public function register($request)
    {
        $data['name'] = $request['name'];
        $data['email'] = $request['email'];
        $data['password'] = bcrypt($request['password']);

        // check Email first
        // if (!$this->auth->findByEmail($data['email'])) {
        //     return false;
        // }

        $user = $this->auth->create($data);

        return [
            'user' => $user,
            'token' => null
        ];
    }

    public function logout($request)
    {
        Auth::logout();

        $request->session()->regenerateToken();
        $request->session()->regenerate();
        $request->session()->invalidate();
        return [
            "user" => null,
            "token" => null,
            "email" => null
        ];
    }
}
