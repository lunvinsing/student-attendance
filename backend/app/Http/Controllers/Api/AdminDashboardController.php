<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AttendanceRecord;
use App\Models\CourseClass;
use App\Models\Student;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminDashboardController extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        $schoolId = $request->user()->school_id;
        $todayRecords = AttendanceRecord::query()
            ->whereHas('student', fn ($query) => $query->where('school_id', $schoolId))
            ->whereHas('courseClass', fn ($query) => $query->where('school_id', $schoolId))
            ->whereDate('date', today())
            ->get(['status']);
        $countedRecords = $todayRecords->where('status', '!=', 'excused');
        $attendedRecords = $countedRecords->whereIn('status', ['present', 'late']);

        return response()->json([
            'students' => Student::where('school_id', $schoolId)->count(),
            'teachers' => User::where('school_id', $schoolId)
                ->where('role', User::ROLE_TEACHER)
                ->count(),
            'classes' => CourseClass::where('school_id', $schoolId)->count(),
            'attendance_rate' => $countedRecords->isEmpty()
                ? 0
                : round($attendedRecords->count() / $countedRecords->count() * 100, 1),
            'recent_attendance' => AttendanceRecord::query()
                ->with([
                    'student:id,name,code',
                    'courseClass:id,code,name',
                    'marker:id,name',
                ])
                ->whereHas('student', fn ($query) => $query->where('school_id', $schoolId))
                ->whereHas('courseClass', fn ($query) => $query->where('school_id', $schoolId))
                ->orderByDesc('date')
                ->orderByDesc('updated_at')
                ->limit(8)
                ->get()
                ->map(fn (AttendanceRecord $record) => [
                    'id' => $record->id,
                    'date' => $record->date->format('Y-m-d'),
                    'status' => $record->status,
                    'student' => $record->student->only(['id', 'name', 'code']),
                    'class' => $record->courseClass->only(['id', 'name', 'code']),
                    'marked_by' => $record->marker?->name,
                ]),
        ]);
    }
}
