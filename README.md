# School Attendance

School Attendance is a student-attendance web application with separate
administrator and teacher portals. Student records are managed by
administrators and used for class attendance; student login is not enabled.

## Technology

- **Frontend:** Next.js 16 App Router, React 19, and JavaScript
- **Styling:** Tailwind CSS 4; Ubuntu is loaded with `next/font`
- **Backend:** Laravel 13, PHP 8.3+, and Eloquent ORM
- **Database:** MySQL 8+ for the website; automated tests use in-memory SQLite
- **Authentication:** Laravel web sessions, HTTP-only cookies, CSRF protection,
  and role-checked backend routes (not JWT tokens)
- **Testing:** Pest feature tests for backend authentication and workflows

## How the website works

The app has three parts:

```text
Browser
  -> Next.js frontend (http://localhost:3000)
       -> JSON requests + session cookie + CSRF token
            -> Laravel backend (http://localhost:8000)
                 -> Eloquent ORM
                      -> MySQL database
```

### A sign-in and API request

1. The browser displays the Next.js login or registration page.
2. The frontend's `apiRequest` helper calls Laravel. Before a request that
   changes data, it gets a CSRF token from `/api/auth/csrf`.
3. The request includes the CSRF token and browser credentials. Laravel checks
   the token and uses its session cookie to identify the signed-in user. By
   default, Laravel stores sessions in the database; the session cookie is
   HTTP-only.
4. Laravel returns JSON. The frontend sends the user to the admin or teacher
   portal based on the user's role.
5. `AuthGate` checks the current session when a protected portal loads. Laravel
   also checks the role on every protected backend route, so the frontend check
   is not the only access control.

The frontend URL is configured with `NEXT_PUBLIC_API_URL`. Laravel's
`FRONTEND_URL` setting controls which frontend origin can make credentialed
requests through CORS.

### How admin, teacher, and school data connect

1. Public registration creates a school workspace and its first admin together
   in a database transaction.
2. An admin creates teacher accounts in that school, then creates classes,
   assigns teachers, and enrolls students.
3. A teacher signs in and receives only classes assigned to that teacher in
   that school. The teacher can record attendance only for students enrolled in
   those classes.
4. Attendance records are saved in MySQL with the class, student, date, status,
   and teacher who marked them. Admins can review attendance and request
   date-range reports.

The backend scopes school-owned records by `school_id` and verifies class
assignments before returning a teacher's roster or accepting attendance.
Passwords are hashed by Laravel and are not returned by the API.

School registration is currently open to anyone; there is no invitation or
school-ownership verification step. Students are roster records only and do
not have login accounts yet.

### Main code locations

- `frontend/src/app/`: Next.js pages, role-protected portals, and API helper
- `frontend/src/app/api.js`: credentialed JSON requests and CSRF handling
- `backend/routes/web.php`: authentication, admin, and teacher API routes
- `backend/app/Http/Controllers/Api/`: request validation and workflow logic
- `backend/app/Models/`: Eloquent models and database relationships
- `backend/database/migrations/`: database tables and schema changes

The MySQL database stores schools, user accounts, students, classes, class
enrollments, attendance records, and (with Laravel's default database session
driver) session data. The session driver can be changed with `SESSION_DRIVER`.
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
