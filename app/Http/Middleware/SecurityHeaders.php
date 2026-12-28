<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class SecurityHeaders
{
    public function handle(Request $request, Closure $next)
    {
        $response = $next($request);

        // Quita el aviso de Chrome (Local Network Access) y refuerza la seguridad
        $response->headers->set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), local-network-access=(), local-network=(), loopback-network=()');
        $response->headers->set('X-Content-Type-Options', 'nosniff');
        $response->headers->set('Referrer-Policy', 'strict-origin-when-cross-origin');
        $response->headers->set('X-Frame-Options', 'SAMEORIGIN');

        return $response;
    }
}
