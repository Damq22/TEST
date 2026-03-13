const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

// MySQL connection configuration for XAMPP
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '', // Default XAMPP MySQL password is empty
  database: 'mosque_attendance',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

// Create connection pool
let pool;

async function createPool() {
  try {
    pool = mysql.createPool(dbConfig);
    console.log('✓ MySQL connection pool created');
    
    // Test connection
    const connection = await pool.getConnection();
    await connection.release();
    console.log('✓ MySQL connection test successful');
  } catch (error) {
    console.error('❌ MySQL connection error:', error.message);
    throw error;
  }
}

// Initialize database and tables
async function initDatabase() {
  try {
    // Create database if it doesn't exist
    const tempPool = mysql.createPool({
      host: 'localhost',
      user: 'root',
      password: '',
      waitForConnections: true,
      connectionLimit: 1
    });
    
    await tempPool.execute('CREATE DATABASE IF NOT EXISTS mosque_attendance');
    await tempPool.end();
    console.log('✓ Database created or already exists');

    // Now create the pool with the database
    await createPool();

    // Create tables
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS admins (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✓ Created admins table');

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS courses (
        id INT AUTO_INCREMENT PRIMARY KEY,
        course_name VARCHAR(255) NOT NULL,
        course_code VARCHAR(50) UNIQUE NOT NULL,
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log('✓ Created courses table');

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS registrations (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        ic VARCHAR(20) NOT NULL,
        email VARCHAR(255),
        phone VARCHAR(20),
        course_id INT,
        registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(course_id) REFERENCES courses(id)
      )
    `);
    console.log('✓ Created registrations table');

    await pool.execute(`
      CREATE TABLE IF NOT EXISTS attendance (
        id INT AUTO_INCREMENT PRIMARY KEY,
        registration_id INT,
        name VARCHAR(255) NOT NULL,
        ic VARCHAR(20) NOT NULL,
        phone VARCHAR(20),
        email VARCHAR(255),
        course_id INT,
        attendance_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        attendance_time TIME,
        status VARCHAR(20) DEFAULT 'present',
        FOREIGN KEY(registration_id) REFERENCES registrations(id),
        FOREIGN KEY(course_id) REFERENCES courses(id)
      )
    `);
    console.log('✓ Created attendance table');

    // Insert default admin if not exists
    await pool.execute(`
      INSERT IGNORE INTO admins (username, password) 
      VALUES ('admin', 'admin123')
    `);
    console.log('✓ Inserted default admin (username: admin, password: admin123)');

    // Insert default courses if not exists
    const courses = [
      ['Quran Reading Class', 'QRDN-001'],
      ['Islamic Studies', 'ISLM-001'],
      ['Arabic Language', 'ARAB-001']
    ];

    for (const [name, code] of courses) {
      await pool.execute(`
        INSERT IGNORE INTO courses (course_name, course_code) 
        VALUES (?, ?)
      `, [name, code]);
    }
    console.log('✓ Inserted default courses');

    console.log('\n✓✓✓ MySQL Database initialized successfully! ✓✓✓\n');
  } catch (error) {
    console.error('\n❌ Database initialization error:', error.message, '\n');
    throw error;
  }
}

// Initialize on startup
initDatabase().catch(console.error);



// Helper functions for database operations
const dbHelpers = {
  // Admin functions
  getAdmin: async (username, password) => {
    const [rows] = await pool.execute('SELECT * FROM admins WHERE username = ? AND password = ?', [username, password]);
    return rows[0];
  },

  // Course functions
  getAllCourses: async () => {
    const [rows] = await pool.execute('SELECT * FROM courses ORDER BY created_at DESC');
    return rows;
  },

  getCourseById: async (courseId) => {
    const [rows] = await pool.execute('SELECT * FROM courses WHERE id = ?', [courseId]);
    return rows[0];
  },

  // Registration functions
  registerUser: async (name, ic, email, phone, courseId) => {
    const [result] = await pool.execute(`
      INSERT INTO registrations (name, ic, email, phone, course_id)
      VALUES (?, ?, ?, ?, ?)
    `, [name, ic, email, phone, courseId]);
    return { lastInsertRowid: result.insertId, changes: result.affectedRows };
  },

  getAllRegistrations: async () => {
    const [rows] = await pool.execute(`
      SELECT r.*, c.course_name FROM registrations r
      LEFT JOIN courses c ON r.course_id = c.id
      ORDER BY r.registration_date DESC
    `);
    return rows;
  },

  getRegistrationsByParams: async (searchTerm, courseId) => {
    let query = `
      SELECT r.*, c.course_name FROM registrations r
      LEFT JOIN courses c ON r.course_id = c.id
      WHERE 1=1
    `;
    const params = [];

    if (searchTerm) {
      query += ` AND (r.name LIKE ? OR r.ic LIKE ? OR r.email LIKE ?)`;
      params.push(`%${searchTerm}%`, `%${searchTerm}%`, `%${searchTerm}%`);
    }

    if (courseId && courseId !== 'all') {
      query += ` AND r.course_id = ?`;
      params.push(courseId);
    }

    query += ' ORDER BY r.registration_date DESC';

    const [rows] = await pool.execute(query, params);
    return rows;
  },

  // Attendance functions
  recordAttendance: async (registrationId, name, ic, phone, email, courseId, status) => {
    const [result] = await pool.execute(`
      INSERT INTO attendance (registration_id, name, ic, phone, email, course_id, attendance_time, status)
      VALUES (?, ?, ?, ?, ?, ?, CURTIME(), ?)
    `, [registrationId, name, ic, phone, email, courseId, status]);
    return { lastInsertRowid: result.insertId, changes: result.affectedRows };
  },

  getAllAttendance: async (params = {}) => {
    let query = `
      SELECT a.*, c.course_name FROM attendance a
      LEFT JOIN courses c ON a.course_id = c.id
      WHERE 1=1
    `;
    const queryParams = [];

    if (params.searchTerm) {
      query += ` AND (a.name LIKE ? OR a.ic LIKE ? OR a.email LIKE ?)`;
      queryParams.push(`%${params.searchTerm}%`, `%${params.searchTerm}%`, `%${params.searchTerm}%`);
    }

    if (params.courseId && params.courseId !== 'all') {
      query += ` AND a.course_id = ?`;
      queryParams.push(params.courseId);
    }

    if (params.date) {
      query += ` AND DATE(a.attendance_date) = ?`;
      queryParams.push(params.date);
    }

    if (params.status && params.status !== 'all') {
      query += ` AND a.status = ?`;
      queryParams.push(params.status);
    }

    if (params.ic) {
      query += ` AND a.ic = ?`;
      queryParams.push(params.ic);
    }

    query += ' ORDER BY a.attendance_date DESC, a.attendance_time DESC';

    const [rows] = await pool.execute(query, queryParams);
    return rows;
  }
};

// Export helpers as a promise-based pool-like interface
module.exports = {
  getConnection: async () => ({
    query: async (sql, params = []) => {
      const [rows, fields] = await pool.execute(sql, params);
      return [rows, { lastID: rows.insertId, changes: rows.affectedRows }];
    },
    release: () => { }
  }),
  ...dbHelpers,
  pool // Export pool for direct queries if needed
};
