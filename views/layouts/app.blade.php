<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <title>@yield('title', 'Page-title') | {{ config('app.name') }}</title>
    <!-- Optional: Include CSS files -->
    <link rel="stylesheet" href="{{ asset('css/app.css') }}">
</head>

<body>

    {{-- Header for authenticated users only --}}
    @auth
        <header class="header">
            <div class="logo">
                <a href="{{ route('dashboard') }}">{{ config('app.name') }}</a>
            </div>
            <nav class="nav-menu">
                <ul>
                    <li><a href="{{ route('dashboard') }}">Dashboard</a></li>
                    <li><a href="#">Profile</a></li>
                    <li>
                        <form action="{{ route('logout') }}" method="POST">
                            @csrf
                            <button type="submit">Logout</button>
                        </form>
                    </li>
                </ul>
            </nav>
        </header>

    @endauth

    {{-- Page Content --}}
    <main class="container mx-auto mt-6">
        @yield('content')
    </main>

</body>

</html>
