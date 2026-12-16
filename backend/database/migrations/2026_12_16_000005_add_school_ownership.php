<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('schools', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->timestamps();
        });

        Schema::table('users', function (Blueprint $table) {
            $table->foreignId('school_id')->nullable()->after('id')->constrained()->nullOnDelete();
            $table->index(['school_id', 'role']);
        });

        Schema::table('students', function (Blueprint $table) {
            $table->foreignId('school_id')->nullable()->after('id')->constrained()->nullOnDelete();
            $table->unique(['school_id', 'code']);
            $table->unique(['school_id', 'email']);
        });

        Schema::table('classes', function (Blueprint $table) {
            $table->foreignId('school_id')->nullable()->after('id')->constrained()->nullOnDelete();
            $table->unique(['school_id', 'code']);
            $table->index(['school_id', 'teacher_id']);
        });

        foreach ([
            ['students', 'code'],
            ['students', 'email'],
            ['classes', 'code'],
        ] as [$tableName, $column]) {
            if (Schema::hasIndex($tableName, [$column], 'unique')) {
                Schema::table($tableName, function (Blueprint $table) use ($column) {
                    $table->dropUnique([$column]);
                });
            }
        }

        $hasUnassignedRecords = collect(['users', 'students', 'classes'])
            ->contains(fn (string $table) => DB::table($table)->whereNull('school_id')->exists());

        if ($hasUnassignedRecords) {
            $now = now();
            $schoolId = DB::table('schools')->insertGetId([
                'name' => 'Existing school',
                'created_at' => $now,
                'updated_at' => $now,
            ]);

            foreach (['users', 'students', 'classes'] as $table) {
                DB::table($table)
                    ->whereNull('school_id')
                    ->update(['school_id' => $schoolId]);
            }
        }
    }

    public function down(): void
    {
        Schema::table('classes', function (Blueprint $table) {
            $table->unique('code');
        });

        Schema::table('classes', function (Blueprint $table) {
            $table->dropUnique(['school_id', 'code']);
            $table->dropIndex(['school_id', 'teacher_id']);
            $table->dropConstrainedForeignId('school_id');
        });

        Schema::table('students', function (Blueprint $table) {
            $table->unique('code');
            $table->unique('email');
            $table->dropUnique(['school_id', 'code']);
            $table->dropUnique(['school_id', 'email']);
            $table->dropConstrainedForeignId('school_id');
        });

        Schema::table('users', function (Blueprint $table) {
            $table->dropIndex(['school_id', 'role']);
            $table->dropConstrainedForeignId('school_id');
        });

        Schema::dropIfExists('schools');
    }
};
