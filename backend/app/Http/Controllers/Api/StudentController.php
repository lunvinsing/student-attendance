<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Student;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class StudentController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $filters = $request->validate([
            'search' => ['nullable', 'string', 'max:255'],
            'class_id' => [
                'nullable',
                'integer',
                Rule::exists('classes', 'id')->where('school_id', $request->user()->school_id),
            ],
        ]);

        $students = Student::query()
            ->where('school_id', $request->user()->school_id)
            ->with('classes:id,code,name')
            ->when($filters['search'] ?? null, function ($query, $search) {
                $query->where(function ($query) use ($search) {
                    $query->where('name', 'like', "%{$search}%")
                        ->orWhere('code', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%");
                });
            })
            ->when($filters['class_id'] ?? null, fn ($query, $classId) => $query
                ->whereHas('classes', fn ($classes) => $classes->where('classes.id', $classId)))
            ->orderBy('name')
            ->get()
            ->map(fn (Student $student) => $this->present($student));

        return response()->json(['students' => $students]);
    }

    public function show(Request $request, Student $student): JsonResponse
    {
        $student = $this->schoolStudent($request, $student->id);

        return response()->json(['student' => $this->present($student)]);
    }

    public function store(Request $request): JsonResponse
    {
        $student = Student::create([
            ...$this->validated($request),
            'school_id' => $request->user()->school_id,
        ]);

        return response()->json(['student' => $this->present($student)], 201);
    }

    public function update(Request $request, Student $student): JsonResponse
    {
        $student = $this->schoolStudent($request, $student->id);
        $student->update($this->validated($request, $student));

        return response()->json(['student' => $this->present($student->fresh())]);
    }

    public function destroy(Request $request, Student $student): JsonResponse
    {
        $student = $this->schoolStudent($request, $student->id);
        $student->delete();

        return response()->json(['message' => 'Student deleted.']);
    }

    private function validated(Request $request, ?Student $student = null): array
    {
        $codeRule = Rule::unique('students', 'code')
            ->where('school_id', $request->user()->school_id);
        $emailRule = Rule::unique('students', 'email')
            ->where('school_id', $request->user()->school_id);

        if ($student) {
            $codeRule->ignore($student->id);
            $emailRule->ignore($student->id);
        }

        return $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'code' => ['required', 'string', 'max:40', $codeRule],
            'email' => ['required', 'email', 'max:255', $emailRule],
            'gender' => ['nullable', 'string', 'max:40'],
            'birth_date' => ['nullable', 'date'],
            'phone' => ['nullable', 'string', 'max:30'],
        ]);
    }

    private function present(Student $student): array
    {
        return [
            ...$student->only([
                'id',
                'name',
                'code',
                'email',
                'gender',
                'birth_date',
                'phone',
            ]),
            'classes' => $student->classes()
                ->where('classes.school_id', $student->school_id)
                ->get(['classes.id', 'classes.code', 'classes.name'])
                ->map(fn ($courseClass) => [
                    'id' => $courseClass->id,
                    'code' => $courseClass->code,
                    'name' => $courseClass->name,
                ]),
        ];
    }

    private function schoolStudent(Request $request, int $studentId): Student
    {
        return Student::query()
            ->where('school_id', $request->user()->school_id)
            ->findOrFail($studentId);
    }
}
