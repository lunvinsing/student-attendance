<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AttendanceRecord;
use App\Models\CourseClass;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class TeacherClassController extends Controller
{
    private const STATUSES = ['present', 'absent', 'late', 'excused'];

    public function index(Request $request): JsonResponse
    {
        $classes = CourseClass::query()
            ->where('school_id', $request->user()->school_id)
            ->where('teacher_id', $request->user()->id)
            ->withCount('students')
            ->orderBy('code')
            ->get()
            ->map(fn (CourseClass $courseClass) => [
                ...$courseClass->only(['id', 'code', 'name', 'room', 'schedule']),
                'students_count' => $courseClass->students_count,
            ]);

        return response()->json(['classes' => $classes]);
    }

    public function attendance(Request $request, int $classId): JsonResponse
    {
        $filters = $request->validate([
            'date' => ['nullable', 'date_format:Y-m-d'],
        ]);
        $date = $filters['date'] ?? today()->toDateString();
        $courseClass = $this->assignedClass($request->user(), $classId);
        $records = AttendanceRecord::query()
            ->where('class_id', $courseClass->id)
            ->whereHas('student', fn ($query) => $query
                ->where('school_id', $request->user()->school_id))
            ->whereDate('date', $date)
            ->get()
            ->keyBy('student_id');

        $students = $courseClass->students()
            ->where('students.school_id', $request->user()->school_id)
            ->orderBy('students.name')
            ->get(['students.id', 'name', 'code'])
            ->map(function ($student) use ($records) {
                return [
                    ...$student->only(['id', 'name', 'code']),
                    'status' => $records->get($student->id)?->status,
                ];
            });

        return response()->json([
            'class' => $courseClass->only(['id', 'code', 'name', 'room', 'schedule']),
            'date' => $date,
            'students' => $students,
        ]);
    }

    public function saveAttendance(Request $request, int $classId): JsonResponse
    {
        $validated = $request->validate([
            'date' => ['required', 'date_format:Y-m-d'],
            'records' => ['required', 'array', 'min:1'],
            'records.*.student_id' => ['required', 'integer', 'distinct', 'exists:students,id'],
            'records.*.status' => ['required', Rule::in(self::STATUSES)],
        ]);
        $courseClass = $this->assignedClass($request->user(), $classId);
        $studentIds = collect($validated['records'])->pluck('student_id')->all();
        $enrolledIds = $courseClass->students()
            ->where('students.school_id', $request->user()->school_id)
            ->whereKey($studentIds)
            ->pluck('students.id')
            ->all();

        if (count($studentIds) !== count($enrolledIds)) {
            throw ValidationException::withMessages([
                'records' => 'Attendance can only be recorded for students enrolled in this class.',
            ]);
        }

        DB::transaction(function () use ($validated, $courseClass, $request) {
            foreach ($validated['records'] as $record) {
                AttendanceRecord::updateOrCreate(
                    [
                        'class_id' => $courseClass->id,
                        'student_id' => $record['student_id'],
                        'date' => $validated['date'],
                    ],
                    [
                        'status' => $record['status'],
                        'marked_by' => $request->user()->id,
                    ],
                );
            }
        });

        return response()->json(['message' => 'Attendance saved.']);
    }

    private function assignedClass(User $teacher, int $classId): CourseClass
    {
        return CourseClass::query()
            ->where('school_id', $teacher->school_id)
            ->where('teacher_id', $teacher->id)
            ->findOrFail($classId);
    }
}
