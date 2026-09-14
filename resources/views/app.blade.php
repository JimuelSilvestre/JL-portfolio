<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" class="scroll-smooth">
    <head>
        <meta charset="utf-8">

        <meta
            name="viewport"
            content="width=device-width, initial-scale=1"
        >

        <meta name="theme-color" content="#080D18">
        
        <link rel="icon" type="image/png" href="/jl.png">

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx'])

        @inertiaHead
    </head>

    <body class="bg-[#080D18] text-white antialiased">
        @inertia
    </body>
</html>
