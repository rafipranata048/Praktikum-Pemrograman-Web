<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserHasRole
{
    public function handle(Request $request, Closure $next, string $role): Response
    {
        $pengguna = auth('api')->user();

        if (!$pengguna || $pengguna->role !== $role) {
            return response()->json([
                'message' => 'Akses ditolak. Anda tidak memiliki izin.'
            ], 403);
        }

        return $next($request);
    }
}
