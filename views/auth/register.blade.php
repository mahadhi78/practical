@extends('layouts.app')

@section('title', 'Register')

@section('content')
    <div class="login-container">
        <h2>Register Here</h2>

        <form method="POST" action="{{ route('register') }}">
            @csrf

            <div class="form-group">
                <label for="name">Name: </label>
                <input type="text" name="name" id="name" class="form-control"
                    class="form-control"value="{{ old('name') }}" required autofocus>
                @error('name')
                    <span class="text-red-600">{{ $message }}</span>
                @enderror
            </div>
            {{-- Email --}}
            <div class="form-group">
                <label for="email">Email</label>
                <input type="email" name="email" id="email" class="form-control" class="form-control"
                    value="{{ old('email') }}" required autofocus>
                @error('email')
                    <span class="text-red-600">{{ $message }}</span>
                @enderror
            </div>

            {{-- Password --}}
            <div class="form-group">
                <label for="password">Password</label>
                <input type="password" name="password" id="password" class="form-control" class="form-control" required>
                @error('password')
                    <span class="text-red-600">{{ $message }}</span>
                @enderror
            </div>

            <div class="form-group">
                <label for="password_confirmation">Confirm Password</label>
                <input type="password" name="password_confirmation" id="password_confirmation" class="form-control"
                    class="form-control" required>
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
