const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Get attendance for user by IC
app.get('/api/attendance', async (req, res) => {
  try {
    const { ic } = req.query;
    if (!ic) {
      return res.status(400).json({ success: false, message: 'Missing IC parameter' });
    }
    // Get all attendance for this IC
    const rows = await db.getAllAttendance({ ic });
    res.json(rows);
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching attendance: ' + error.message });
  }
});

// Attendance statistics for admin
app.get('/api/admin/attendance-stat', async (req, res) => {
  try {
    const courseId = req.query.course_id;
    // Get all registrations (optionally filter by course)
    const regs = courseId ? await db.getRegistrationsByParams(null, courseId) : await db.getAllRegistrations();
    const total = regs.length;
    // Get all attendance (optionally filter by course)
    const attendance = courseId ? await db.getAllAttendance({ courseId }) : await db.getAllAttendance();
    // Gabung IC+course_id supaya statistik ikut course betul-betul
    const hadirKey = new Set(attendance.filter(a => a.status === 'present').map(a => `${a.ic}_${a.course_id}`));
    // Bilangan hadir = bilangan IC+course_id unik yang hadir sekurang-kurangnya sekali
    const hadir = regs.filter(r => hadirKey.has(`${r.ic}_${r.course_id}`)).length;
    // Bilangan tak hadir = bilangan IC+course_id yang register tapi tak pernah hadir
    const tak_hadir = regs.filter(r => !hadirKey.has(`${r.ic}_${r.course_id}`)).length;
    const percent_hadir = total ? Math.round((hadir / total) * 100) : 0;
    const percent_tak_hadir = total ? Math.round((tak_hadir / total) * 100) : 0;
    res.json({ total, hadir, tak_hadir, percent_hadir, percent_tak_hadir });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Admin Login
app.post('/api/admin/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const admin = await db.getAdmin(username, password);
    if (admin) {
      res.json({ success: true, message: 'Login successful' });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Database error: ' + error.message });
  }
});

// Get all courses
app.get('/api/courses', async (req, res) => {
  try {
    const rows = await db.getAllCourses();
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Register new user for course
app.post('/api/register', async (req, res) => {
  try {
    const { name, ic, email, phone, course_id } = req.body;
    if (!name || !ic || !course_id) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }
    const result = await db.registerUser(name, ic, email, phone, course_id);
    const allRegistrations = await db.getAllRegistrations();
    const registration = allRegistrations.find(r => r.id === result.lastInsertRowid);
    res.json({
      success: true,
      message: 'Registration successful',
      registration_id: result.lastInsertRowid,
      registration
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Registration failed: ' + error.message });
  }
});

// Get user profile by registration id
app.get('/api/profile/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const allRegistrations = await db.getAllRegistrations();
    const registration = allRegistrations.find(r => r.id == id);
    if (registration) {
      res.json({ success: true, registration });
    } else {
      res.status(404).json({ success: false, message: 'Registration not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching profile: ' + error.message });
  }
});

// Get all registrations for admin
app.get('/api/admin/registrations', async (req, res) => {
  try {
    const { course_filter, search } = req.query;
    const rows = await db.getRegistrationsByParams(search, course_filter);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Mark attendance
app.post('/api/attendance', async (req, res) => {
  try {
    const { registration_id, name, ic, phone, email, course_id } = req.body;
    if (!name || !ic || !course_id) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }
    // If registration_id is provided, use it, else try to find registration by IC and course
    let regId = registration_id;
    if (!regId) {
      const allRegistrations = await db.getAllRegistrations();
      const reg = allRegistrations.find(r => r.ic === ic && r.course_id == course_id);
      if (reg) regId = reg.id;
    }
    const result = await db.recordAttendance(regId, name, ic, phone, email, course_id, 'present');
    res.json({
      success: true,
      message: 'Attendance marked successfully',
      attendance_id: result.lastInsertRowid
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Attendance marking failed: ' + error.message });
  }
});

// Get attendance with filters
app.get('/api/admin/attendance', async (req, res) => {
  try {
    const { course_filter, search, date_filter, status } = req.query;
    const rows = await db.getAllAttendance({
      courseId: course_filter,
      searchTerm: search,
      date: date_filter,
      status: status
    });
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update user registration (by IC)
app.post('/api/user/update-registration', async (req, res) => {
  try {
    const { name, ic, email, phone, course_id } = req.body;
    if (!ic || !name || !course_id) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }
    // Update registration by IC (assume IC is unique per user)
    const connection = await db.getConnection();
    const [result] = await connection.query(
      'UPDATE registrations SET name = ?, email = ?, phone = ?, course_id = ? WHERE ic = ?',
      [name, email, phone, course_id, ic]
    );
    connection.release();
    
    if (result.affectedRows > 0) {
      // Get updated registration (with course_name)
      const [rows] = await db.pool.execute(`
        SELECT r.*, c.course_name FROM registrations r
        LEFT JOIN courses c ON r.course_id = c.id
        WHERE r.ic = ?
      `, [ic]);
      const updated = rows[0];
      res.json({ success: true, message: 'Registration updated successfully', registration: updated });
    } else {
      res.status(404).json({ success: false, message: 'User not found or no changes made' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Update failed: ' + error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server running' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('Admin credentials: username=admin, password=admin123');
});
