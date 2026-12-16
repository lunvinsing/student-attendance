# School Attendance

School Attendance is a student-attendance web application with separate
administrator and teacher portals. Student records are managed by
administrators and used for class attendance; student login is not enabled.

## Technology

- **Frontend:** Next.js 16 App Router, React 19, JavaScript, and Tailwind CSS 4
- **Backend:** Laravel 13, PHP 8.3+, Eloquent ORM
- **Database:** MySQL 8+ (automated tests use in-memory SQLite)
- **Authentication:** Laravel sessions, HTTP-only cookies, CSRF protection, and
  role-checked backend routes

## How the application connects

The browser serves Next.js at `http://localhost:3000`. The frontend calls the
Laravel API at `http://localhost:8000`; credentialed requests carry Laravel's
session cookie. Laravel CORS only allows the configured `FRONTEND_URL`.

Each public admin sign-up creates a separate school workspace and its first
admin in one database transaction. Any visitor can register a school; there is
no invitation or school-ownership verification in this setup. Admins can create
teacher accounts inside their school. School IDs scope each account, student,
class, and admin API query, and backend role middleware protects admin and
teacher endpoints. Passwords are hashed by Laravel and are never returned by
the API.

Students, classes, class enrollments, and dated attendance records are stored in
separate tables. Admins manage the roster and assign teachers to classes.
Teachers can see only their assigned classes and record attendance for enrolled
students. Admins can view daily attendance and export date-range reports.
If the school ownership migration finds unassigned records from an earlier
single-school installation, it places them in an "Existing school" workspace.

## Run locally (Windows / PowerShell)

### 1. Create a MySQL database

Start your MySQL server and create this database using MySQL Workbench or a
MySQL client:

```sql
CREATE DATABASE student_attendance CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. Configure and start Laravel

Open a PowerShell terminal from the repository root:

```powershell
cd backend
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
notepad .env
```

Set `DB_CONNECTION=mysql`, `DB_HOST`, `DB_PORT`, `DB_DATABASE`,
`DB_USERNAME`, and `DB_PASSWORD` for your MySQL server. Also set
`FRONTEND_URL=http://localhost:3000`. Keep any existing `APP_KEY`; generate one
only if it is blank.

Then run:

```powershell
composer install
# Run this only if APP_KEY is blank.
php artisan key:generate
php artisan migrate
php artisan serve --host 127.0.0.1 --port 8000
```

The database seeder intentionally creates no demo accounts.

### 3. Configure and start Next.js

Open a **second** PowerShell terminal from the repository root:

```powershell
cd frontend
notepad .env.local
```

Set this value in `frontend\.env.local`:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:8000
```

Then run:

```powershell
npm install
npm run dev
```

Open <http://localhost:3000/register> to create a school and its first admin
account. You will be signed in and taken to that school's admin portal. From
the Teachers page, create teacher accounts for that school; each teacher can
then sign in and use their assigned classes. Returning users can sign in at
<http://localhost:3000/login>.

## Main workflows

1. As an admin, create teacher accounts and student records.
2. Create classes, assign a teacher, and enroll students.
3. Sign in as the assigned teacher, choose a class and date, and save each
   student's attendance status.
4. As an admin, review attendance or export reports for a selected date range.

Students do not have login accounts yet.

## API overview

| Method | Path | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/api/auth/csrf` | Public | Start a session and return a CSRF token |
| POST | `/api/auth/register` | Public | Create a school and its first admin |
| POST | `/api/auth/login` | Public | Verify credentials and sign in |
| GET | `/api/auth/user` | Signed in | Read the current user and role |
| POST | `/api/auth/logout` | Signed in | End the session |
| GET/POST/DELETE | `/api/admin/teachers` | Admin | List, create, or delete teacher accounts |
| GET/POST/PUT/DELETE | `/api/admin/students` | Admin | Manage student records |
| GET/POST/PUT/DELETE | `/api/admin/classes` | Admin | Manage classes |
| PUT | `/api/admin/classes/{id}/students` | Admin | Save a class roster |
| GET | `/api/admin/attendance` | Admin | Filter recorded attendance |
| GET | `/api/admin/reports` | Admin | Get date-range attendance totals |
| GET | `/api/teacher/classes` | Teacher | List assigned classes |
| GET/PUT | `/api/teacher/classes/{id}/attendance` | Assigned teacher | Read or save class attendance |

## Tests

Backend feature tests use an in-memory SQLite database and need no running
MySQL service:

```powershell
cd backend
php artisan test
```
