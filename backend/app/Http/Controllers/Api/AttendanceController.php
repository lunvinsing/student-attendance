<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AttendanceRecord;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class AttendanceController extends Controller
{
    private const STATUSES = ['present', 'absent', 'late', 'excused'];

    public function index(Request $request): JsonResponse
    {
        $filters = $request->validate([
            'date' => ['nullable', 'date_format:Y-m-d'],
            'class_id' => [
                'nullable',
                'integer',
                Rule::exists('classes', 'id')->where('school_id', $request->user()->school_id),
            ],
            'status' => ['nullable', Rule::in(self::STATUSES)],
        ]);

        $records = AttendanceRecord::query()
            ->with([
                'student:id,name,code',
                'courseClass:id,code,name',
                'marker:id,name',
            ])
            ->whereHas('student', fn ($query) => $query
                ->where('school_id', $request->user()->school_id))
            ->whereHas('courseClass', fn ($query) => $query
                ->where('school_id', $request->user()->school_id))
            ->whereDate('date', $filters['date'] ?? today()->toDateString())
            ->when($filters['class_id'] ?? null, fn ($query, $classId) => $query->where('class_id', $classId))
            ->when($filters['status'] ?? null, fn ($query, $status) => $query->where('status', $status))
            ->orderBy('class_id')
            ->orderBy('student_id')
            ->get();

        return response()->json([
            'records' => $records->map(fn (AttendanceRecord $record) => [
                'id' => $record->id,
                'date' => $record->date->format('Y-m-d'),
                'status' => $record->status,
                'student' => $record->student->only(['id', 'name', 'code']),
                'class' => $record->courseClass->only(['id', 'name', 'code']),
                'marked_by' => $record->marker?->name,
            ]),
        ]);
    }

    public function report(Request $request): JsonResponse
    {
        $filters = $request->validate([
            'start_date' => ['required', 'date_format:Y-m-d'],
            'end_date' => ['required', 'date_format:Y-m-d', 'after_or_equal:start_date'],
            'class_id' => [
                'nullable',
                'integer',
                Rule::exists('classes', 'id')->where('school_id', $request->user()->school_id),
            ],
        ]);

        $records = AttendanceRecord::query()
            ->with([
                'student:id,name,code',
                'courseClass:id,code,name',
            ])
            ->whereHas('student', fn ($query) => $query
                ->where('school_id', $request->user()->school_id))
            ->whereHas('courseClass', fn ($query) => $query
                ->where('school_id', $request->user()->school_id))
            ->whereBetween('date', [$filters['start_date'], $filters['end_date']])
            ->when($filters['class_id'] ?? null, fn ($query, $classId) => $query->where('class_id', $classId))
            ->get()
            ->groupBy(fn (AttendanceRecord $record) => "{$record->class_id}:{$record->student_id}")
            ->map(function ($studentRecords) {
                $firstRecord = $studentRecords->first();
                $student = $firstRecord->student;
                $counts = collect(self::STATUSES)->mapWithKeys(fn ($status) => [
                    $status => $studentRecords->where('status', $status)->count(),
                ]);
                $counted = $studentRecords->where('status', '!=', 'excused')->count();
                $attended = $counts['present'] + $counts['late'];

                return [
                    'class' => $firstRecord->courseClass->only(['id', 'code', 'name']),
                    'student' => $student->only(['id', 'name', 'code']),
                    ...$counts->all(),
                    'rate' => $counted === 0 ? 0 : round($attended / $counted * 100, 1),
                ];
            })
            ->values();

        return response()->json(['rows' => $records]);
    }
}
