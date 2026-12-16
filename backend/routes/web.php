<?php

use App\Http\Controllers\Api\AdminDashboardController;
use App\Http\Controllers\Api\AttendanceController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ClassController;
use App\Http\Controllers\Api\StudentController;
use App\Http\Controllers\Api\TeacherClassController;
use App\Http\Controllers\Api\TeacherController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::prefix('api/auth')->name('api.auth.')->group(function () {
    Route::get('/csrf', [AuthController::class, 'csrf'])->name('csrf');
    Route::post('/register', [AuthController::class, 'register'])
        ->middleware('throttle:5,1')
        ->name('register-admin');
    Route::post('/login', [AuthController::class, 'login'])
        ->middleware('throttle:6,1')
        ->name('login');
    Route::get('/user', [AuthController::class, 'user'])->name('user');
    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');
});

Route::middleware(['auth', 'role:admin'])
    ->prefix('api/admin')
    ->name('api.admin.')
    ->group(function () {
        Route::get('/dashboard', AdminDashboardController::class)->name('dashboard');
        Route::get('/teachers', [TeacherController::class, 'index'])->name('teachers.index');
        Route::post('/teachers', [TeacherController::class, 'store'])->name('teachers.store');
        Route::delete('/teachers/{teacher}', [TeacherController::class, 'destroy'])
            ->name('teachers.destroy');
        Route::get('/students', [StudentController::class, 'index'])->name('students.index');
        Route::post('/students', [StudentController::class, 'store'])->name('students.store');
        Route::get('/students/{student}', [StudentController::class, 'show'])->name('students.show');
        Route::put('/students/{student}', [StudentController::class, 'update'])->name('students.update');
        Route::delete('/students/{student}', [StudentController::class, 'destroy'])->name('students.destroy');
        Route::get('/classes', [ClassController::class, 'index'])->name('classes.index');
        Route::post('/classes', [ClassController::class, 'store'])->name('classes.store');
        Route::get('/classes/{courseClass}', [ClassController::class, 'show'])->name('classes.show');
        Route::put('/classes/{courseClass}', [ClassController::class, 'update'])->name('classes.update');
        Route::delete('/classes/{courseClass}', [ClassController::class, 'destroy'])->name('classes.destroy');
        Route::put('/classes/{courseClass}/students', [ClassController::class, 'syncStudents'])
            ->name('classes.students.sync');
        Route::get('/attendance', [AttendanceController::class, 'index'])->name('attendance.index');
        Route::get('/reports', [AttendanceController::class, 'report'])->name('reports.index');
    });

Route::middleware(['auth', 'role:teacher'])
    ->prefix('api/teacher')
    ->name('api.teacher.')
    ->group(function () {
        Route::get('/classes', [TeacherClassController::class, 'index'])->name('classes.index');
        Route::get('/classes/{classId}/attendance', [TeacherClassController::class, 'attendance'])
            ->name('classes.attendance');
        Route::put('/classes/{classId}/attendance', [TeacherClassController::class, 'saveAttendance'])
            ->name('classes.attendance.save');
    });
