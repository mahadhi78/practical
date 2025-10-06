@extends('layouts.app')

@section('title', 'Login')

@section('content')
    <div class="login-container">
        <h2>Login</h2>

        <form method="POST" action="{{ route('login') }}">
            @csrf

            {{-- Email --}}
            <div class="form-group">
                <label for="email">Email</label>
                <input type="email" name="email" id="email" class="form-control" value="{{ old('email') }}" required autofocus>
                @error('email')
                    <span class="text-red-600">{{ $message }}</span>
                @enderror
            </div>

            {{-- Password --}}
            <div class="form-group">
                <label for="password">Password</label>
                <input type="password" name="password" id="password" class="form-control" required>
                @error('password')
                    <span class="text-red-600">{{ $message }}</span>
                @enderror
            </div>

            {{-- Remember Me --}}
            <div class="form-group">
                <label>
                    <input type="checkbox" name="remember" {{ old('remember') ? 'checked' : '' }}> Remember Me
                </label>
            </div>

            {{-- Submit Button --}}
            <div class="form-group">
                <button type="submit">Login</button>
            </div>

            {{-- Forgot Password --}}
            {{-- <div class="form-group">
                <a href="{{ route('password.request') }}">Forgot Your Password?</a>
            </div> --}}
        </form>
    </div>
@endsection
