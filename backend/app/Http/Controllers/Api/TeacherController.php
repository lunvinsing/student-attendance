<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TeacherController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $teachers = User::query()
            ->where('school_id', $request->user()->school_id)
            ->where('role', User::ROLE_TEACHER)
            ->withCount([
                'classes' => fn ($query) => $query->where('school_id', $request->user()->school_id),
            ])
            ->orderBy('name')
            ->get(['id', 'name', 'email', 'phone'])
            ->map(fn (User $teacher) => [
                ...$teacher->only(['id', 'name', 'email', 'phone']),
                'role' => $teacher->role,
                'assigned' => $teacher->classes_count,
            ]);

        return response()->json(['teachers' => $teachers]);
    }

    public function store(Request $request): JsonResponse
    {
        $attributes = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', 'unique:users,email'],
            'phone' => ['nullable', 'string', 'max:30'],
            'password' => ['required', 'string', 'min:8'],
        ]);

        $teacher = User::create([
            ...$attributes,
            'role' => User::ROLE_TEACHER,
            'school_id' => $request->user()->school_id,
        ]);

        return response()->json([
            'teacher' => [
                ...$teacher->only(['id', 'name', 'email', 'phone']),
                'role' => $teacher->role,
                'assigned' => 0,
            ],
        ], 201);
    }

    public function destroy(Request $request, int $teacher): JsonResponse
    {
        User::query()
            ->where('school_id', $request->user()->school_id)
            ->where('role', User::ROLE_TEACHER)
            ->findOrFail($teacher)
            ->delete();

        return response()->json(['message' => 'Teacher account deleted.']);
    }
}
