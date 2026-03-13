# Mosque Attendance System (KEHADIRAN KE MASJID)

A complete web application for managing mosque attendance registration and tracking with separate interfaces for admin and users.

## Features

### Admin Features
- **Secure Login**: Username and password authentication
- **View Registrations**: See all user course registrations with filtering
- **View Attendance**: Track attendance records with detailed information
- **Search & Filter**: Filter by course, date, and search by name/IC number
- **Real-time Data**: All records with timestamp and time tracking

### User Features
- **Course Registration**: Register for available courses
- **Attendance Marking**: Mark attendance with personal information
- **Easy Navigation**: Simple and intuitive user interface

## System Requirements

- Node.js (v14 or higher)
- npm (comes with Node.js)
- Windows/Mac/Linux

## Installation & Setup

1. **Navigate to the project directory:**
   ```
   cd KEHADIRAN_KE_MASJID
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Start the server:**
   ```
   npm start
   ```

4. **Open in browser:**
   ```
   http://localhost:3000
   ```

## Default Credentials

**Admin Login:**
- Username: `admin`
- Password: `admin123`

**Available Courses:**
1. Quran Reading Class
2. Islamic Studies
3. Arabic Language

## Usage Guide

### For Users

1. **Register for Course:**
   - Click "User Registration" on login page
   - Fill in your details (Name, IC, Email, Phone)
   - Select a course
   - Click "Register"

2. **Mark Attendance:**
   - Enter your details (Name, IC, Phone, Email)
   - Select your registered course
   - Click "Mark Present"
   - System will automatically record time

### For Admin

1. **Login:**
   - Enter credentials (admin/admin123)
   - Access dashboard

2. **View Registrations:**
   - Go to "Registrations" tab
   - View all registered users
   - Filter by course
   - Search by name or IC number

3. **View Attendance:**
   - Go to "Attendance" tab
   - Filter by course and date
   - Search by name or IC number
   - See attendance time and status

## Project Structure

```
KEHADIRAN_KE_MASJID/
├── server.js              # Express server and API routes
├── database.js            # SQLite database setup
├── package.json          # Project dependencies
├── public/
│   ├── index.html        # Main HTML file
│   ├── app.js            # Frontend JavaScript
│   └── styles.css        # Custom styling
└── kehadiran.db          # SQLite database (auto-created)
```

## API Endpoints

### Authentication
- `POST /api/admin/login` - Admin login

### Courses
- `GET /api/courses` - Get all courses

### Registrations
- `POST /api/register` - Register new user
- `GET /api/admin/registrations` - Get all registrations (filterable)

### Attendance
- `POST /api/attendance` - Mark attendance
- `GET /api/admin/attendance` - Get attendance records (filterable)

### Health Check
- `GET /api/health` - Server status

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript, Bootstrap 5
- **Backend**: Node.js, Express.js
- **Database**: SQLite3
- **UI Framework**: Bootstrap 5, Font Awesome Icons

## Features Implemented

✅ Admin authentication with password protection
✅ Course registration system
✅ Multiple data input methods (manual form entry)
✅ Attendance tracking with timestamp
✅ Advanced filtering and search capabilities
✅ Responsive design for all devices
✅ Real-time data management
✅ Beautiful and modern UI design
✅ 3 predefined courses
✅ Complete data persistence

## Navigation Flow

1. **Login Page** - Initial entry point
   - Admin login → Admin Dashboard
   - User Registration → Course Registration
   - From Registration → Mark Attendance

2. **Admin Dashboard** - Two main sections
   - Registrations Tab - View and search registrations
   - Attendance Tab - View and filter attendance records

3. **User Pages**
   - Course Registration - Quick registration form
   - Mark Attendance - Quick attendance submission

## Notes

- Database is automatically created on first run
- All timestamps are saved in local timezone
- Admin login is required to view statistics
- Users don't need to be logged in to register or mark attendance
- Search is case-insensitive

## Troubleshooting

**Port 3000 is already in use:**
- Change PORT in server.js to another port
- Or kill the process using port 3000

**Database errors:**
- Delete `kehadiran.db` file
- Restart the server to recreate it

**Cannot fetch data:**
- Make sure server is running on http://localhost:3000
- Check browser console for errors
- Verify CORS is enabled

## Future Enhancements

- QR Code generation for quick registration
- Email notifications
- Export attendance reports to Excel
- Multiple admin accounts
- Dashboard statistics and charts
- SMS notifications

## Support

For issues or questions, please check the browser console for error messages.

---

**Created**: 2026
**Version**: 1.0.0
**Language**: English
