<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CourseClass;
use App\Models\Student;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ClassController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $classes = CourseClass::query()
            ->where('school_id', $request->user()->school_id)
            ->with('teacher:id,name,email')
            ->withCount('students')
            ->orderBy('code')
            ->get()
            ->map(fn (CourseClass $courseClass) => $this->present($courseClass));

        return response()->json(['classes' => $classes]);
    }

    public function show(Request $request, CourseClass $courseClass): JsonResponse
    {
        $courseClass = $this->schoolClass($request, $courseClass->id);
        $courseClass->load([
            'teacher' => fn ($query) => $query
                ->where('school_id', $request->user()->school_id)
                ->select(['id', 'name', 'email']),
            'students' => fn ($query) => $query
                ->where('students.school_id', $request->user()->school_id)
                ->select(['students.id', 'name', 'code', 'email']),
        ]);

        $availableStudents = Student::query()
            ->where('school_id', $request->user()->school_id)
            ->whereDoesntHave('classes', fn ($query) => $query->whereKey($courseClass->id))
            ->orderBy('name')
            ->get(['id', 'name', 'code', 'email']);

        return response()->json([
            'courseClass' => [
                ...$this->present($courseClass),
                'students' => $courseClass->students->map(fn (Student $student) => $student->only([
                    'id',
                    'name',
                    'code',
                    'email',
                ])),
            ],
            'availableStudents' => $availableStudents,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $courseClass = CourseClass::create([
            ...$this->validated($request),
            'school_id' => $request->user()->school_id,
        ]);

        return response()->json([
            'courseClass' => $this->present($courseClass->load('teacher:id,name,email')),
        ], 201);
    }

    public function update(Request $request, CourseClass $courseClass): JsonResponse
    {
        $courseClass = $this->schoolClass($request, $courseClass->id);
        $courseClass->update($this->validated($request, $courseClass));

        return response()->json([
            'courseClass' => $this->present($courseClass->fresh()->load('teacher:id,name,email')),
        ]);
    }

    public function syncStudents(Request $request, CourseClass $courseClass): JsonResponse
    {
        $courseClass = $this->schoolClass($request, $courseClass->id);
        $validated = $request->validate([
            'student_ids' => ['present', 'array'],
            'student_ids.*' => ['integer', 'distinct', 'exists:students,id'],
        ]);

        $studentCount = Student::query()
            ->where('school_id', $request->user()->school_id)
            ->whereIn('id', $validated['student_ids'])
            ->count();

        if ($studentCount !== count($validated['student_ids'])) {
            return response()->json(['message' => 'Students must belong to your school.'], 422);
        }

        $courseClass->students()->sync($validated['student_ids']);

        return $this->show($request, $courseClass);
    }

    public function destroy(Request $request, CourseClass $courseClass): JsonResponse
    {
        $courseClass = $this->schoolClass($request, $courseClass->id);
        $courseClass->delete();

        return response()->json(['message' => 'Class deleted.']);
    }

    private function validated(Request $request, ?CourseClass $courseClass = null): array
    {
        $codeRule = Rule::unique('classes', 'code')
            ->where('school_id', $request->user()->school_id);

        if ($courseClass) {
            $codeRule->ignore($courseClass->id);
        }

        return $request->validate([
            'code' => ['required', 'string', 'max:40', $codeRule],
            'name' => ['required', 'string', 'max:255'],
            'room' => ['nullable', 'string', 'max:255'],
            'schedule' => ['nullable', 'string', 'max:255'],
            'teacher_id' => [
                'required',
                'integer',
                Rule::exists('users', 'id')
                    ->where('role', User::ROLE_TEACHER)
                    ->where('school_id', $request->user()->school_id),
            ],
        ]);
    }

    private function present(CourseClass $courseClass): array
    {
        return [
            ...$courseClass->only(['id', 'code', 'name', 'room', 'schedule', 'teacher_id']),
            'teacher' => $courseClass->teacher?->only(['id', 'name', 'email']),
            'students_count' => $courseClass->students_count
                ?? $courseClass->students()->count(),
        ];
    }

    private function schoolClass(Request $request, int $classId): CourseClass
    {
        return CourseClass::query()
            ->where('school_id', $request->user()->school_id)
            ->findOrFail($classId);
    }
}
