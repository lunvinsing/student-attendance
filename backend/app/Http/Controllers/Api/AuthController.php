<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\School;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rules\Password;

class AuthController extends Controller
{
    public function csrf(): JsonResponse
    {
        return response()->json(['csrfToken' => csrf_token()]);
    }

    public function register(Request $request): JsonResponse
    {
        $attributes = $request->validate([
            'school_name' => ['required', 'string', 'max:255'],
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'confirmed', Password::min(12)],
        ]);

        [$school, $user] = DB::transaction(function () use ($attributes) {
            $school = School::create(['name' => $attributes['school_name']]);
            $user = User::create([
                'school_id' => $school->id,
                'name' => $attributes['name'],
                'email' => $attributes['email'],
                'password' => $attributes['password'],
                'role' => User::ROLE_ADMIN,
            ]);

            return [$school, $user];
        });

        Auth::guard('web')->login($user);
        $request->session()->regenerate();

        return response()->json([
            'user' => [
                ...$user->only(['id', 'name', 'email', 'role']),
                'school' => $school->only(['id', 'name']),
            ],
        ], 201);
    }

    public function login(Request $request): JsonResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required', 'string'],
        ]);

        if (! Auth::guard('web')->attempt($credentials)) {
            return response()->json([
                'message' => 'The email or password is incorrect.',
            ], 422);
        }

        $user = Auth::guard('web')->user();

        if (! in_array($user->role, User::ROLES, true) || ! $user->school_id) {
            Auth::guard('web')->logout();
            $request->session()->invalidate();
            $request->session()->regenerateToken();

            return response()->json([
                'message' => 'This account role is not available yet.',
            ], 403);
        }

        $request->session()->regenerate();

        return response()->json([
            'user' => [
                ...$user->only(['id', 'name', 'email', 'role']),
                'school' => $user->school?->only(['id', 'name']),
            ],
        ]);
    }

    public function user(): JsonResponse
    {
        $user = Auth::guard('web')->user();

        if (! $user) {
            return response()->json(['message' => 'Unauthenticated.'], 401);
        }

        return response()->json([
            'user' => [
                ...$user->only(['id', 'name', 'email', 'role']),
                'school' => $user->school?->only(['id', 'name']),
            ],
        ]);
    }

    public function logout(Request $request): JsonResponse
    {
        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json(['message' => 'Signed out.']);
    }
}
