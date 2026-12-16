<?php

use App\Models\CourseClass;
use App\Models\Student;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;

uses(RefreshDatabase::class);

test('a user can sign in and retrieve their account', function () {
    $user = User::factory()->create([
        'email' => 'alex@example.com',
        'password' => 'demo-password',
    ]);

    $this->postJson('/api/auth/login', [
        'email' => 'alex@example.com',
        'password' => 'demo-password',
    ])
        ->assertOk()
        ->assertJsonPath('user.id', $user->id)
        ->assertJsonPath('user.role', 'teacher')
        ->assertJsonMissingPath('user.password');

    $this->assertAuthenticatedAs($user);

    $this->getJson('/api/auth/user')
        ->assertOk()
        ->assertJsonPath('user.email', 'alex@example.com')
        ->assertJsonPath('user.school.id', $user->school_id);
});

test('invalid credentials do not authenticate a user', function () {
    User::factory()->create([
        'email' => 'alex@example.com',
        'password' => 'demo-password',
    ]);

    $this->postJson('/api/auth/login', [
        'email' => 'alex@example.com',
        'password' => 'incorrect-password',
    ])
        ->assertUnprocessable()
        ->assertJsonPath('message', 'The email or password is incorrect.');

    $this->assertGuest();
});

test('an unauthenticated visitor cannot retrieve an account', function () {
    $this->getJson('/api/auth/user')
        ->assertUnauthorized()
        ->assertJsonPath('message', 'Unauthenticated.');
});

test('a signed-in user can end their session', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->postJson('/api/auth/logout')
        ->assertOk()
        ->assertJsonPath('message', 'Signed out.');

    $this->assertGuest();
});

test('the configured frontend origin can make credentialed API requests', function () {
    $this->call('OPTIONS', '/api/auth/login', [], [], [], [
        'HTTP_ORIGIN' => 'http://localhost:3000',
        'HTTP_ACCESS_CONTROL_REQUEST_METHOD' => 'POST',
        'HTTP_ACCESS_CONTROL_REQUEST_HEADERS' => 'content-type,x-csrf-token',
    ])
        ->assertNoContent()
        ->assertHeader('Access-Control-Allow-Origin', 'http://localhost:3000')
        ->assertHeader('Access-Control-Allow-Credentials', 'true');
});

test('an admin can create a teacher account that can sign in', function () {
    $admin = User::factory()->create(['role' => User::ROLE_ADMIN]);

    $this->actingAs($admin)
        ->postJson('/api/admin/teachers', [
            'name' => 'Taylor Reed',
            'email' => 'taylor@example.com',
            'phone' => '+1 555 123 4567',
            'password' => 'teacher-password',
        ])
        ->assertCreated()
        ->assertJsonPath('teacher.role', User::ROLE_TEACHER)
        ->assertJsonPath('teacher.email', 'taylor@example.com')
        ->assertJsonPath('teacher.assigned', 0);

    $teacher = User::where('email', 'taylor@example.com')->firstOrFail();

    expect($teacher->role)->toBe(User::ROLE_TEACHER)
        ->and(Hash::check('teacher-password', $teacher->password))->toBeTrue();

    $this->postJson('/api/auth/login', [
        'email' => 'taylor@example.com',
        'password' => 'teacher-password',
    ])
        ->assertOk()
        ->assertJsonPath('user.role', User::ROLE_TEACHER);
});

test('a teacher cannot manage teacher accounts', function () {
    $teacher = User::factory()->create(['role' => User::ROLE_TEACHER]);

    $this->actingAs($teacher)
        ->getJson('/api/admin/teachers')
        ->assertForbidden();
});

test('an admin can create students and assign them to a class', function () {
    $admin = User::factory()->create(['role' => User::ROLE_ADMIN]);
    $teacher = User::factory()->create([
        'role' => User::ROLE_TEACHER,
        'school_id' => $admin->school_id,
    ]);

    $studentResponse = $this->actingAs($admin)
        ->postJson('/api/admin/students', [
            'name' => 'Morgan Lee',
            'code' => 'STU-001',
            'email' => 'morgan@example.com',
            'gender' => 'Non-binary',
            'birth_date' => '2005-04-18',
            'phone' => '+1 555 111 2222',
        ])
        ->assertCreated()
        ->assertJsonPath('student.code', 'STU-001');
    $studentId = $studentResponse->json('student.id');

    $classResponse = $this->postJson('/api/admin/classes', [
        'name' => 'Algorithms',
        'code' => 'CS-301',
        'room' => 'Room 402',
        'teacher_id' => $teacher->id,
    ])
        ->assertCreated()
        ->assertJsonPath('courseClass.teacher.id', $teacher->id);
    $classId = $classResponse->json('courseClass.id');

    $this->putJson("/api/admin/classes/{$classId}/students", [
        'student_ids' => [$studentId],
    ])
        ->assertOk()
        ->assertJsonPath('courseClass.students.0.id', $studentId);
});

test('a teacher can record and an admin can view attendance', function () {
    $admin = User::factory()->create(['role' => User::ROLE_ADMIN]);
    $teacher = User::factory()->create([
        'role' => User::ROLE_TEACHER,
        'school_id' => $admin->school_id,
    ]);
    $student = Student::create([
        'school_id' => $admin->school_id,
        'name' => 'Morgan Lee',
        'code' => 'STU-002',
        'email' => 'morgan2@example.com',
    ]);
    $courseClass = CourseClass::create([
        'school_id' => $admin->school_id,
        'name' => 'Algorithms',
        'code' => 'CS-302',
        'teacher_id' => $teacher->id,
    ]);
    $courseClass->students()->attach($student);

    $this->actingAs($teacher)
        ->getJson("/api/teacher/classes/{$courseClass->id}/attendance?date=2026-12-16")
        ->assertOk()
        ->assertJsonPath('students.0.status', null);

    $this->putJson("/api/teacher/classes/{$courseClass->id}/attendance", [
        'date' => '2026-12-16',
        'records' => [
            ['student_id' => $student->id, 'status' => 'present'],
        ],
    ])->assertOk();

    $this->assertDatabaseHas('attendance_records', [
        'class_id' => $courseClass->id,
        'student_id' => $student->id,
        'date' => '2026-12-16',
        'status' => 'present',
        'marked_by' => $teacher->id,
    ]);

    $this->actingAs($admin)
        ->getJson('/api/admin/attendance?date=2026-12-16')
        ->assertOk()
        ->assertJsonPath('records.0.student.id', $student->id);

    $this->getJson('/api/admin/reports?start_date=2026-12-16&end_date=2026-12-16')
        ->assertOk()
        ->assertJsonPath('rows.0.class.id', $courseClass->id)
        ->assertJsonPath('rows.0.rate', 100);
});

test('the admin dashboard uses database counts instead of sample totals', function () {
    $admin = User::factory()->create(['role' => User::ROLE_ADMIN]);

    $this->actingAs($admin)
        ->getJson('/api/admin/dashboard')
        ->assertOk()
        ->assertJsonPath('students', 0)
        ->assertJsonPath('teachers', 0)
        ->assertJsonPath('classes', 0)
        ->assertJsonPath('attendance_rate', 0)
        ->assertJsonPath('recent_attendance', []);
});

test('public registration creates a school and its first admin without demo data', function () {
    $this->postJson('/api/auth/register', [
        'school_name' => 'River School',
        'name' => 'Riley Admin',
        'email' => 'riley@river.example',
        'password' => 'a-strong-password',
        'password_confirmation' => 'a-strong-password',
    ])
        ->assertCreated()
        ->assertJsonPath('user.role', User::ROLE_ADMIN)
        ->assertJsonPath('user.school.name', 'River School');

    $this->assertAuthenticated();
    $this->assertDatabaseCount('schools', 1);
    $this->assertDatabaseCount('users', 1);

    $this->getJson('/api/admin/teachers')
        ->assertOk()
        ->assertJsonCount(0, 'teachers');
});

test('schools cannot see or manage each other records or teachers', function () {
    $adminA = User::factory()->create(['role' => User::ROLE_ADMIN]);
    $adminB = User::factory()->create(['role' => User::ROLE_ADMIN]);
    $teacherA = User::factory()->create([
        'role' => User::ROLE_TEACHER,
        'school_id' => $adminA->school_id,
    ]);
    $teacherB = User::factory()->create([
        'role' => User::ROLE_TEACHER,
        'school_id' => $adminB->school_id,
    ]);
    $studentB = Student::create([
        'school_id' => $adminB->school_id,
        'name' => 'School B Student',
        'code' => 'B-001',
        'email' => 'student@school-b.example',
    ]);
    $classB = CourseClass::create([
        'school_id' => $adminB->school_id,
        'teacher_id' => $teacherB->id,
        'name' => 'School B Class',
        'code' => 'B-CLASS',
    ]);

    $this->actingAs($adminA)
        ->getJson('/api/admin/teachers')
        ->assertOk()
        ->assertJsonCount(1, 'teachers')
        ->assertJsonPath('teachers.0.id', $teacherA->id);

    $this->getJson('/api/admin/students')
        ->assertOk()
        ->assertJsonCount(0, 'students');
    $this->getJson("/api/admin/students/{$studentB->id}")->assertNotFound();
    $this->getJson("/api/admin/classes/{$classB->id}")->assertNotFound();
    $this->deleteJson("/api/admin/teachers/{$teacherB->id}")->assertNotFound();

    $this->postJson('/api/admin/classes', [
        'name' => 'Cross school class',
        'code' => 'CROSS-1',
        'teacher_id' => $teacherB->id,
    ])->assertUnprocessable();

    $this->postJson('/api/admin/students', [
        'name' => 'School A Student',
        'code' => 'LOCAL-001',
        'email' => 'local@school.example',
    ])->assertCreated();

    $this->actingAs($adminB)
        ->postJson('/api/admin/students', [
            'name' => 'Another School Student',
            'code' => 'LOCAL-001',
            'email' => 'local@school.example',
        ])
        ->assertCreated();

    $this->actingAs($teacherA)
        ->getJson('/api/teacher/classes')
        ->assertOk()
        ->assertJsonCount(0, 'classes');

    $this->getJson("/api/teacher/classes/{$classB->id}/attendance")
        ->assertNotFound();
});
