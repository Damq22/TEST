# Project Logbook: Mosque Course Attendance System

This is a logbook specifically for the **Mosque Course Attendance System** project. Each week records activities, achievements, challenges, and next steps. Focus is on what I do personally (not copying a friend's logbook).

---

## Week 1 – Setup & Concept Planning

**Approximate dates:**

**Activities:**
- Defined the project goal (attendance system for mosque courses with admin + user interfaces).
- Set up the Node.js + Express project structure.
- Decided to use XAMPP (MySQL) as the database backend.
- Created the initial `README.md` with project feature list.

**Challenges:**
- Making sure I understood the flow of registration vs attendance.

**Next steps:**
- Build the data model (courses, users, attendance) and connect to MySQL.

---

## Week 2 – Database & Data Models

**Approximate dates:**

**Activities:**
- Created `database.js` to connect to MySQL (via XAMPP).
- Defined table structure: `courses`, `registrations`, `attendance`.
- Added initialization logic to create tables if they do not exist.

**Challenges:**
- Deciding required columns (e.g., `timestamp` for attendance).

**Next steps:**
- Build API endpoints for course registration and attendance logging.

---

## Week 3 – Core API (Express)

**Approximate dates:**

**Activities:**
- Built `server.js` using Express.
- Added basic routes: `/api/health`, `/api/courses`.
- Tested endpoints using Postman / curl.

**Challenges:**
- Designing consistent error handling for the API.

**Next steps:**
- Add endpoints for user registration and attendance.

---

## Week 4 – Course Registration (Frontend + API)

**Approximate dates:**

**Activities:**
- Built registration form in `public/index.html`.
- Added frontend JavaScript to POST data to `/api/register`.
- Persisted registration data into the `registrations` table.

**Challenges:**
- Adding basic form validation (name, ID, course).

**Next steps:**
- Prevent duplicate registrations (same ID + course) if needed.

---

## Week 5 – Attendance System (Frontend + API)

**Approximate dates:**

**Activities:**
- Created the "Mark Attendance" form in the frontend.
- Built `POST /api/attendance` to log attendance.
- Stored attendance with timestamp and status.

**Challenges:**
- Figuring out how to look up and validate users by ID + course.

**Next steps:**
- Add UI feedback for success/failure.

---

## Week 6 – Admin Login & Basic Dashboard

**Approximate dates:**

**Activities:**
- Added a simple admin login (`/api/admin/login`).
- Created the admin dashboard in `public/` (two tabs: Registrations, Attendance).
- Used a simple session/token mechanism to restrict access.

**Challenges:**
- Keeping credentials secure (hardcoded vs database storage).

**Next steps:**
- Display registration and attendance data in the admin dashboard.

---

## Week 7 – Admin Data Views

**Approximate dates:**

**Activities:**
- Added endpoints `GET /api/admin/registrations` and `GET /api/admin/attendance`.
- Added filtering by course, date, name, ID.
- Rendered data tables in the admin UI.

**Challenges:**
- Making date filters flexible and search inputs responsive.

**Next steps:**
- Add export/download buttons (CSV) as an extra feature.

---

## Week 8 – UI/UX Improvements

**Approximate dates:**

**Activities:**
- Improved styling (Bootstrap + custom CSS) for a cleaner UI.
- Made forms responsive for mobile.
- Added notifications/alerts after registration/attendance actions.

**Challenges:**
- Balancing simplicity with usability.

**Next steps:**
- Improve user flow (redirects after submit, form reset).

---

## Week 9 – Validation & Error Handling

**Approximate dates:**

**Activities:**
- Added server-side validation for all API endpoints.
- Ensured each endpoint returns clear JSON error responses.
- Handled cases where a user tries to mark attendance without registering.

**Challenges:**
- Making the UI display friendly error messages.

**Next steps:**
- Add simple server-side logging for debugging (console or log file).

---

## Week 10 – Database Integration Testing

**Approximate dates:**

**Activities:**
- Performed manual end-to-end tests: register, mark attendance, view admin.
- Verified data integrity in the MySQL database via XAMPP phpMyAdmin.
- Fixed duplicate data issues and foreign key handling.

**Challenges:**
- Changing table structure without losing existing data.

**Next steps:**
- Add import/export utilities (JSON/CSV).

---

## Week 11 – Additional Feature: Reports & Export

**Approximate dates:**

**Activities:**
- Added "Export CSV" buttons for registrations and attendance.
- Created endpoint `GET /api/admin/attendance/export`.
- Ensured exported data respects course/date filters.

**Challenges:**
- Ensuring correct CSV encoding and formatting (UTF-8, commas, headers).

**Next steps:**
- Add a small summary report view in the dashboard.

---

## Week 12 – Security Improvements

**Approximate dates:**

**Activities:**
- Restricted admin access (session/cookie-based auth).
- Moved secret values into environment variables (dotenv).
- Sanitized all user input to prevent injection.

**Challenges:**
- Managing `.env` file format on Windows the right way.

**Next steps:**
- Add CSRF protection / origin checks if needed.

---

## Week 13 – Documentation & Review

**Approximate dates:**

**Activities:**
- Updated `README.md` with the latest usage guide.
- Wrote a brief API documentation section.
- Refactored code to clean up the structure.

**Challenges:**
- Keeping documentation in sync with code changes.

**Next steps:**
- Create a list of remaining tasks and a roadmap.

---

## Week 14 – Finalization & Demo Prep

**Approximate dates:**

**Activities:**
- Reviewed the entire project and fixed minor issues.
- Prepared a live demo (run server, show UI flows).
- Created simple notes/slides for the presentation.

**Challenges:**
- Ensuring all core features work without errors.

**Next steps:**
- Provide post-demo bugfix support.

---

> **Note:** Keep this logbook updated weekly with real dates and actual work done. The above is a starting plan and can be adjusted as the project progresses.

## Performance Reflection

### Tasks Completed
- Built a full end-to-end attendance system: registration, attendance logging, admin dashboard, and export features.
- Implemented server-side validation, admin authentication, and database persistence using XAMPP MySQL.
- Created a responsive UI with clear feedback and filtering controls.

### Commitment & Responsibility
- Maintained steady weekly progress and documented each step.
- Took ownership of security improvements (input sanitization, session control, environment variables).
- Followed through on fixes and enhancements based on testing feedback.

### Initiative & Problem-Solving
- Identified and resolved duplicate registration/attendance issues.
- Added CSV export and data filtering to meet user needs.
- Used debugging tools (Postman, phpMyAdmin) to validate data integrity.

### Professional Attitude & Engagement
- Kept documentation up to date (`README.md`, API notes).
- Structured work into weekly goals and maintained clarity in the logbook.
- Focused on user experience, responsiveness, and reliability.

### Planning & Time Management
- Broke the project into weekly milestones and tracked next steps.
- Balanced development between backend, frontend, and documentation.
- Adapted the plan when needed while keeping progress steady.

---

## Logbook Entry (Answering All Sections in Order)

```
Tasks Completed:
- Developed the complete Mosque Course Attendance System with user registration, attendance tracking, and admin dashboard.
- Implemented data persistence using XAMPP/MySQL and created API endpoints for registration, attendance, and admin views.
- Added export functionality (CSV) and responsive UI with clear action feedback.

Commitment & Responsibility:
- Completed weekly milestones and maintained consistent progress notes in the logbook.
- Ensured security best practices (input sanitization, session control, environment variables).
- Troubleshot issues and applied fixes proactively.

Initiative & Problem-Solving:
- Identified and resolved duplicate registration/attendance issues through validation and unique checks.
- Added filtering, search, and export features based on user needs.
- Used Postman and phpMyAdmin to validate API behavior and data integrity.

Professional Attitude & Engagement:
- Kept project documentation (README, API notes) up to date and well-structured.
- Maintained clear organization in the logbook and planned next steps for each week.
- Focused on user experience, reliability, and clean UI design.

Planning & Time Management:
- Broke development into weekly goals and tracked progress against them.
- Balanced backend, frontend, and documentation tasks to maintain steady delivery.
- Adapted the plan as needed while keeping the core schedule on track.
```

## Weekly Copy (Week 1–14)

```
Week 1:
- Set project goals and architecture.
- Set up Node.js/Express and XAMPP/MySQL.
- Created initial README.

Week 2:
- Created database connection file and defined tables (courses, registrations, attendance).
- Added table initialization logic.

Week 3:
- Built core API with Express (health, courses).
- Tested endpoints with Postman/curl.

Week 4:
- Created registration form (frontend).
- Posted registration data to server and stored in MySQL.

Week 5:
- Created attendance form and endpoint.
- Stored attendance with timestamps.

Week 6:
- Implemented admin login and simple dashboard.
- Used session/token protection for admin routes.

Week 7:
- Added admin endpoints for registrations and attendance.
- Added filtering (course, date, name, ID).

Week 8:
- Improved UI with Bootstrap and responsive layouts.
- Added feedback alerts and better form flow.

Week 9:
- Added server-side validation and clear JSON errors.
- Handled unregistered attendance attempts.

Week 10:
- Performed end-to-end testing (register, attendance, admin).
- Verified data in phpMyAdmin and fixed duplicates.

Week 11:
- Added CSV export for registration and attendance.
- Created export endpoint with filtering.

Week 12:
- Tightened security (sessions, env vars, input sanitization).
- Started planning CSRF/origin checks.

Week 13:
- Updated README and API documentation.
- Refactored code and cleaned structure.

Week 14:
- Final review, demo prep, and minor fixes.
- Prepared notes/slides for presentation.
```

## Weekly Logbook (Week 1–14) — Structured by Categories

```
Week 1:
Tasks Completed: Defined project goals, built initial Node/Express setup, chose XAMPP/MySQL.
Commitment & Responsibility: Documented project scope and maintained focus on core requirements.
Initiative & Problem-Solving: Picked a straightforward stack and created initial README.
Professional Attitude & Engagement: Organized work clearly and kept notes on next steps.
Planning & Time Management: Planned database model in advance and set week objectives.

Week 2:
Tasks Completed: Built database connection file, defined tables (courses, registrations, attendance).
Commitment & Responsibility: Ensured schema supports required features and can be extended.
Initiative & Problem-Solving: Added table auto-creation logic to reduce setup friction.
Professional Attitude & Engagement: Kept documentation accuracy as tables evolved.
Planning & Time Management: Allocated time for schema design and initial DB testing.

Week 3:
Tasks Completed: Created core Express API routes (/api/health, /api/courses).
Commitment & Responsibility: Verified API functionality with Postman/curl.
Initiative & Problem-Solving: Implemented consistent error handling.
Professional Attitude & Engagement: Kept code organized and easy to follow.
Planning & Time Management: Scheduled testing and API structure early.

Week 4:
Tasks Completed: Built frontend registration form and connected it to POST /api/register.
Commitment & Responsibility: Validated form inputs (name, ID, course).
Initiative & Problem-Solving: Ensured data saved correctly to MySQL.
Professional Attitude & Engagement: Kept UI simple and feedback clear.
Planning & Time Management: Balanced frontend work with API integration.

Week 5:
Tasks Completed: Added attendance form and POST /api/attendance endpoint.
Commitment & Responsibility: Stored attendance with timestamps and status.
Initiative & Problem-Solving: Implemented user lookup by ID+course.
Professional Attitude & Engagement: Confirmed UI feedback for success/failure.
Planning & Time Management: Allocated time to connect frontend flow.

Week 6:
Tasks Completed: Implemented admin login and basic dashboard UI.
Commitment & Responsibility: Restricted admin routes with sessions/tokens.
Initiative & Problem-Solving: Added simple auth mechanism for admin.
Professional Attitude & Engagement: Structured dashboard layout clearly.
Planning & Time Management: Dedicated week to admin access control.

Week 7:
Tasks Completed: Added admin endpoints for registrations and attendance.
Commitment & Responsibility: Offered filtering by course/date/name/ID.
Initiative & Problem-Solving: Designed responsive search/filter UI.
Professional Attitude & Engagement: Kept admin view readable and useful.
Planning & Time Management: Scheduled extra time for filtering logic.

Week 8:
Tasks Completed: Improved UI styling with Bootstrap and alerts.
Commitment & Responsibility: Made forms responsive for mobile.
Initiative & Problem-Solving: Added feedback workflows after actions.
Professional Attitude & Engagement: Focused on ease-of-use for users.
Planning & Time Management: Balanced UI polish with existing features.

Week 9:
Tasks Completed: Added server-side validation and error responses.
Commitment & Responsibility: Handled invalid attendance attempts.
Initiative & Problem-Solving: Created clear JSON error structure.
Professional Attitude & Engagement: Ensured UI displays friendly messages.
Planning & Time Management: Allocated time for robust validation.

Week 10:
Tasks Completed: Performed end-to-end testing and data verification.
Commitment & Responsibility: Checked data integrity in phpMyAdmin.
Initiative & Problem-Solving: Fixed duplicate entries and FK issues.
Professional Attitude & Engagement: Documented testing results.
Planning & Time Management: Scheduled time for manual testing cycles.

Week 11:
Tasks Completed: Added CSV export feature with filter support.
Commitment & Responsibility: Ensured exported data is correct/formatted.
Initiative & Problem-Solving: Created export endpoints with filtering.
Professional Attitude & Engagement: Kept export feature simple and reliable.
Planning & Time Management: Added export as a deliverable milestone.

Week 12:
Tasks Completed: Strengthened security (sessions, env vars, sanitization).
Commitment & Responsibility: Secured backend inputs and storage.
Initiative & Problem-Solving: Planned CSRF/origin checks.
Professional Attitude & Engagement: Kept security improvements organized.
Planning & Time Management: Dedicated week to hardening the system.

Week 13:
Tasks Completed: Updated README and API docs; refactored code.
Commitment & Responsibility: Kept documentation aligned with code.
Initiative & Problem-Solving: Cleaned up project structure.
Professional Attitude & Engagement: Maintained clarity in documentation.
Planning & Time Management: Balanced refactor with documentation updates.

Week 14:
Tasks Completed: Final review, demo prep, and minor bugfixes.
Commitment & Responsibility: Prepared presentation notes and demo flow.
Initiative & Problem-Solving: Resolved last-minute issues quickly.
Professional Attitude & Engagement: Confirmed the system works for demo.
Planning & Time Management: Ensured the project is demo-ready on time.
```
