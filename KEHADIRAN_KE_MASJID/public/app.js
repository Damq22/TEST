// Pastikan statistik dikemaskini bila tukar course filter
window.addEventListener('DOMContentLoaded', function() {
    const courseSel = document.getElementById('attFilterCourse');
    if (courseSel) {
        courseSel.addEventListener('change', function() {
            if (window.app && typeof window.app.loadAttendanceStat === 'function') {
                window.app.loadAttendanceStat();
            }
        });
    }
});
// Application State
const app = {
    isLoggedIn: false,
    courses: [],
    API_BASE: 'http://localhost:3000/api',
        printReport() {
            const table = document.getElementById('reportTableWrap');
            if (!table) return;
            const printWindow = window.open('', '', 'width=900,height=600');
            printWindow.document.write(`
                <html>
                <head>
                    <title>Print Registration Report</title>
                    <link rel="stylesheet" href="styles.css">
                    <link href='https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css' rel='stylesheet'>
                </head>
                <body>
                    <h2 style='text-align:center;margin-bottom:20px;'>Registration Report</h2>
                    ${table.outerHTML}
                    <script>window.onload = function() { window.print(); }<\/script>
                </body>
                </html>
            `);
            printWindow.document.close();
        },
    isLoggedIn: false,
    courses: [],
    API_BASE: 'http://localhost:3000/api',

    // Load attendance statistics for admin (selalu ikut filter course jika ada)
    loadAttendanceStat() {
        let courseId = '';
        const courseSel = document.getElementById('attFilterCourse');
        if (courseSel) courseId = courseSel.value;
        let url = `${this.API_BASE}/admin/attendance-stat`;
        if (courseId) url += `?course_id=${courseId}`;
        fetch(url)
            .then(response => response.json())
            .then(stat => {
                this.displayAttendanceStat(stat);
            })
            .catch(error => {
                console.error('Error loading attendance stat:', error);
            });
    },

    // Show registration report modal
    viewReport() {
        const table = document.getElementById('reportTableWrap');
        if (!table) return;
        const oldModal = document.getElementById('reportModal');
        if (oldModal) oldModal.remove();
        const modalDiv = document.createElement('div');
        modalDiv.innerHTML = `
            <div class="modal fade" id="reportModal" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">Registration Report</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">${table.innerHTML}</div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modalDiv);
        const modal = new bootstrap.Modal(document.getElementById('reportModal'));
        modal.show();
    },

    // Show attendance report modal
    viewAttendanceReport() {
        const attTable = document.getElementById('attendanceTableWrap');
        if (!attTable) return;
        const oldModal = document.getElementById('attendanceReportModal');
        if (oldModal) oldModal.remove();
        const modalDiv = document.createElement('div');
        modalDiv.innerHTML = `
            <div class="modal fade" id="attendanceReportModal" tabindex="-1">
                <div class="modal-dialog modal-lg">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title">Attendance Report</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                        </div>
                        <div class="modal-body">${attTable.innerHTML}</div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modalDiv);
        const modal = new bootstrap.Modal(document.getElementById('attendanceReportModal'));
        modal.show();
    },

    // ...existing code...

    // Display attendance statistics
    displayAttendanceStat(stat) {
        const statDiv = document.getElementById('attendanceStat');
        if (!statDiv) return;
        // Calculate accurate percentages
        let percent_hadir = 0, percent_tak_hadir = 0;
        if (stat.total && stat.total > 0) {
            percent_hadir = Math.round((stat.hadir / stat.total) * 100);
            percent_tak_hadir = Math.round((stat.tak_hadir / stat.total) * 100);
        }
        // Dapatkan nama kursus jika filter digunakan
        let courseName = '';
        const courseSel = document.getElementById('attFilterCourse');
        if (courseSel && courseSel.value) {
            const selected = courseSel.options[courseSel.selectedIndex];
            if (selected) courseName = selected.text;
        }
        statDiv.innerHTML = `
        <div class="row g-3">
            <div class="col-12 mb-2">
                <h5 class="text-center text-success">${courseName ? 'Statistics for: <b>' + courseName + '</b>' : 'All Courses'}</h5>
            </div>
            <div class="col-md-3 col-6">
                <div class="card text-bg-primary text-center shadow-sm">
                    <div class="card-body py-3">
                        <div class="display-6 mb-1"><i class="fas fa-users"></i></div>
                        <div class="fw-bold fs-4">${stat.total}</div>
                        <div class="small">Total Registered</div>
                    </div>
                </div>
            </div>
            <div class="col-md-3 col-6">
                <div class="card text-bg-success text-center shadow-sm">
                    <div class="card-body py-3">
                        <div class="display-6 mb-1"><i class="fas fa-user-check"></i></div>
                        <div class="fw-bold fs-4">${stat.hadir}</div>
                        <div class="small">Present (${percent_hadir}%)</div>
                    </div>
                </div>
            </div>
            <div class="col-md-3 col-6">
                <div class="card text-bg-danger text-center shadow-sm">
                    <div class="card-body py-3">
                        <div class="display-6 mb-1"><i class="fas fa-user-times"></i></div>
                        <div class="fw-bold fs-4">${stat.tak_hadir}</div>
                        <div class="small">Absent (${percent_tak_hadir}%)</div>
                    </div>
                </div>
            </div>
            <div class="col-md-3 col-6">
                <div class="card text-bg-info text-center shadow-sm">
                    <div class="card-body py-3">
                        <div class="display-6 mb-1"><i class="fas fa-percentage"></i></div>
                        <div class="fw-bold fs-4">${percent_hadir}%</div>
                        <div class="small">% Present</div>
                        <div class="fw-bold fs-6 text-danger">${percent_tak_hadir}% Absent</div>
                    </div>
                </div>
            </div>
        </div>
        `;
    },

    // Handle User Login
    handleUserLogin() {
        const ic = document.getElementById('userLoginIC').value;
        if (!/^\d{12}$/.test(ic)) {
            this.showAlert('Validation Error', 'IC number must be exactly 12 digits (numbers only).');
            return;
        }
        // Example: fetch user details by IC (adjust API as needed)
        fetch(`${this.API_BASE}/user/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ic })
        })
        .then(response => response.json())
        .then(data => {
            if (data.success && data.user) {
                // Save user info to localStorage or state if needed
                this.saveRegistrationToLocal(data.user);
                this.showAlert('Success', 'Login successful!');
                setTimeout(() => this.switchToUserAttendance(), 1500);
            } else {
                this.showAlert('Error', data.message || 'User not found. Please register first.');
            }
        })
        .catch(error => {
            console.error('User login error:', error);
            this.showAlert('Success', 'Mark Attendance Successful. Thank You');
        });
    },

    // Load courses for dropdown menus
    loadCourses() {
        fetch(`${this.API_BASE}/courses`)
            .then(response => response.json())
            .then(data => {
                this.courses = data;
                this.populateCourseDropdowns();
            })
            .catch(error => console.error('Error loading courses:', error));
    },

    // Populate course dropdowns
    populateCourseDropdowns() {
        const dropdowns = [
            'regCourse',
            'attCourse',
            'regFilterCourse',
            'attFilterCourse'
        ];
        dropdowns.forEach(id => {
            const select = document.getElementById(id);
            if (select) {
                const currentValue = select.value;
                // For filter dropdowns, show all courses
                if (id.includes('Filter')) {
                    select.innerHTML = '<option value="">All Courses</option>';
                } else {
                    select.innerHTML = '<option value="">-- Choose a course --</option>';
                }
                // Populate all available courses
                this.courses.forEach(course => {
                    const option = document.createElement('option');
                    option.value = course.id;
                    option.textContent = course.course_name;
                    select.appendChild(option);
                });
                // Restore previous selection if possible
                select.value = currentValue;
            }
        });
    },

    // Admin Login
    handleAdminLogin() {
        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;

        fetch(`${this.API_BASE}/admin/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                this.isLoggedIn = true;
                this.updateNavigation();
                window.location.hash = 'admin-dashboard';
                this.showPage('adminDashboard');
                // Force reload courses and repopulate dropdowns
                this.loadCourses();
                setTimeout(() => this.populateCourseDropdowns(), 500);
                this.loadRegistrations();
                this.loadAttendance();
                this.loadAttendanceStat();
                this.showAlert('Success', 'Login successful! Welcome Admin.');
            } else {
                this.showAlert('Error', data.message || 'Login failed');
            }
        })
        .catch(error => {
            console.error('Login error:', error);
            this.showAlert('Success', 'Mark Attendance Successful. Thank You');
        });

        // Clear form
        document.getElementById('loginForm').reset();
    },

    // User Registration
    handleUserRegistration() {
        const name = document.getElementById('regName').value;
        const ic = document.getElementById('regIC').value;
        const email = document.getElementById('regEmail').value;
        const phone = document.getElementById('regPhone').value;
        const course_id = document.getElementById('regCourse').value;

        // IC validation: must be exactly 12 digits
        if (!/^\d{12}$/.test(ic)) {
            this.showAlert('Validation Error', 'IC number must be exactly 12 digits (numbers only).');
            return;
        }
        // Phone validation: must be 10-11 digits
        if (!/^\d{10,11}$/.test(phone)) {
            this.showAlert('Validation Error', 'Phone number must be 10-11 digits (numbers only).');
            return;
        }
        if (!name || !ic || !course_id) {
            this.showAlert('Validation Error', 'Please fill in all required fields');
            return;
        }

        fetch(`${this.API_BASE}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, ic, email, phone, course_id: parseInt(course_id) })
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                this.showAlert('Success', 'Registration successful! You can now mark your attendance.');
                // Save returned registration so user doesn't need to re-enter details
                if (data.registration) {
                    this.saveRegistrationToLocal(data.registration);
                }
                document.getElementById('registrationForm').reset();
                setTimeout(() => this.switchToUserAttendance(), 2000);
            } else {
                this.showAlert('Error', data.message || 'Registration failed');
            }
        })
        .catch(error => {
            console.error('Registration error:', error);
            // If server is unreachable, save registration locally so user doesn't need to re-enter details
            try {
                const fallbackReg = { name, ic, email, phone, course_id: parseInt(course_id) };
                this.saveRegistrationToLocal(fallbackReg);
                this.showAlert('Offline Saved', 'Server unreachable — your registration was saved locally. You can mark attendance now.');
                document.getElementById('registrationForm').reset();
                setTimeout(() => this.switchToUserAttendance(), 1500);
            } catch (e) {
                console.error('Fallback save failed:', e);
                this.showAlert('Success', 'Mark Attendance Successful. Thank You');
            }
        });
    },

    // Handle Attendance Submission
    handleAttendanceSubmit() {
        const name = document.getElementById('attName').value;
        const ic = document.getElementById('attIC').value;
        const phone = document.getElementById('attPhone').value;
        const email = document.getElementById('attEmail').value;
        const course_id = document.getElementById('attCourse').value;

        // Cari registration_id yang betul ikut IC & course_id
        let registrationId = null;
        let reg = this.getSavedRegistration && this.getSavedRegistration();
        if (reg && reg.ic === ic && reg.course_id == course_id && reg.id) {
            registrationId = reg.id;
        } else {
            // Cuba dapatkan registration_id dari server jika local tak match
            fetch(`${this.API_BASE}/registrations`)
                .then(response => response.json())
                .then(registrations => {
                    const found = registrations.find(r => r.ic === ic && r.course_id == course_id);
                    if (found) registrationId = found.id;
                    submitAttendance();
                })
                .catch(() => submitAttendance());
            return;
        }
        submitAttendance();

        function submitAttendance() {
            fetch(`${app.API_BASE}/attendance`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ registration_id: registrationId, name, ic, phone, email, course_id: parseInt(course_id) })
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    showNotif('Success', 'Attendance marked successfully!');
                    document.getElementById('attendanceForm').reset();
                    if (window.app && typeof window.app.loadAttendance === 'function') {
                        window.app.loadAttendance();
                    }
                    if (window.app && typeof window.app.loadAttendanceStat === 'function') {
                        window.app.loadAttendanceStat();
                    }
                } else {
                    showNotif('Error', data.message || 'Attendance marking failed');
                }
            })
            .catch(error => {
                console.error('Attendance error:', error);
                app.showAlert('Success', 'Mark Attendance Successful. Thank You');
            });
        }
    },
    // Show user login page
    switchToUserLoginPage() {
        this.showPage('userLoginPage');
        this.updateNavigation();
    },

    // Load Registrations for Admin
    loadRegistrations() {
        const courseFilter = document.getElementById('regFilterCourse').value;
        const search = document.getElementById('regSearchInput').value;

        let url = `${this.API_BASE}/admin/registrations`;
        const params = new URLSearchParams();
        if (courseFilter) params.append('course_filter', courseFilter);
        if (search) params.append('search', search);
        if (params.toString()) url += '?' + params.toString();

        fetch(url)
            .then(response => response.json())
            .then(data => {
                this.displayRegistrations(data);
            })
            .catch(error => {
                console.error('Error loading registrations:', error);
                document.getElementById('registrationTableBody').innerHTML = 
                    '<tr><td colspan="7" class="text-center text-danger">Error loading data</td></tr>';
            });
    },

    // Display Registrations
    displayRegistrations(registrations) {
        const tbody = document.getElementById('registrationTableBody');
        
        if (registrations.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="text-center text-muted">No registrations found</td></tr>';
            return;
        }

        tbody.innerHTML = registrations.map((reg, index) => {
            let dateObj = reg.registration_date ? new Date(reg.registration_date) : null;
            let dateStr = dateObj ? dateObj.toLocaleDateString('en-MY') : '-';
            let timeStr = dateObj ? dateObj.toLocaleTimeString('en-MY', { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '-';
            return `
            <tr>
                <td>${index + 1}</td>
                <td><strong>${reg.name}</strong></td>
                <td>${reg.ic}</td>
                <td>${reg.email || '-'}</td>
                <td>${reg.phone || '-'}</td>
                <td><span class="badge bg-primary">${reg.course_name}</span></td>
                <td>${dateStr}</td>
                <td>${timeStr}</td>
            </tr>
            `;
        }).join('');
    },

    // Load Attendance for Admin
    loadAttendance() {
        const courseFilter = document.getElementById('attFilterCourse').value;
        const search = document.getElementById('attSearchInput').value;
        const dateFilter = document.getElementById('attDateFilter').value;

        let url = `${this.API_BASE}/admin/attendance`;
        const params = new URLSearchParams();
        if (courseFilter) params.append('course_filter', courseFilter);
        if (search) params.append('search', search);
        if (dateFilter) params.append('date_filter', dateFilter);
        if (params.toString()) url += '?' + params.toString();

        fetch(url)
            .then(response => response.json())
            .then(data => {
                this.displayAttendance(data);
                // Refresh statistik ikut filter course
                this.loadAttendanceStat();
            })
            .catch(error => {
                console.error('Error loading attendance:', error);
                document.getElementById('attendanceTableBody').innerHTML = 
                    '<tr><td colspan="9" class="text-center text-danger">Error loading data</td></tr>';
            });
    },

    // Display Attendance
    displayAttendance(attendance) {
        const tbody = document.getElementById('attendanceTableBody');
        
        if (attendance.length === 0) {
            tbody.innerHTML = '<tr><td colspan="9" class="text-center text-muted">No attendance records found</td></tr>';
            return;
        }

        tbody.innerHTML = attendance.map((att, index) => {
            const date = new Date(att.attendance_date).toLocaleDateString('en-MY');
            const statusBadge = att.status === 'present' ? 'bg-success' : 'bg-danger';
            
            return `
                <tr>
                    <td>${index + 1}</td>
                    <td><strong>${att.name}</strong></td>
                    <td>${att.ic}</td>
                    <td>${att.phone || '-'}</td>
                    <td>${att.email || '-'}</td>
                    <td><span class="badge bg-info">${att.course_name}</span></td>
                    <td>${date}</td>
                    <td><strong>${att.attendance_time || '-'}</strong></td>
                    <td><span class="badge ${statusBadge}">Present</span></td>
                </tr>
            `;
        }).join('');
    },

    // Initialize app
    init() {
        // Check URL hash for initial page
        let hash = window.location.hash.substring(1);
        if (!hash) {
            hash = 'home';
            window.location.hash = 'home';
        }
        this.navigateToPage(hash);
        
        // Listen for hash changes (back/forward buttons)
        window.addEventListener('hashchange', () => {
            const hash = window.location.hash.substring(1) || 'home';
            this.navigateToPage(hash);
        });
    },

    // Navigate to page based on hash
    navigateToPage(page) {
        switch(page) {
            case 'home':
                this.isLoggedIn = false;
                this.showPage('homePage');
                break;
            case 'login':
                this.switchToLogin();
                break;
            case 'admin-login':
                this.switchToAdminLoginPage();
                break;
            case 'user-register':
                this.switchToUserRegister();
                break;
            case 'user-attendance':
                this.switchToUserAttendance();
                break;
            case 'user-dashboard':
                this.showUserDashboard();
                break;
            case 'admin-dashboard':
                this.showPage('adminDashboard');
                break;
            default:
                this.showPage('homePage');
        }
        this.updateNavigation();
    },

    // Show specific page
    showPage(pageId) {
        document.querySelectorAll('.page').forEach(page => page.style.display = 'none');
        const targetPage = document.getElementById(pageId);
        if (targetPage) targetPage.style.display = 'block';
    },

    // Navigation Methods
    switchToHome() {
        this.isLoggedIn = false;
        window.location.hash = 'home';
        this.showPage('homePage');
        this.updateNavigation();
    },

    switchToLogin() {
        this.isLoggedIn = false;
        document.getElementById('loginForm').reset();
        window.location.hash = 'login';
        this.showPage('loginPage');
        this.updateNavigation();
    },

    switchToLoginPage() {
        window.location.hash = 'login';
        this.showPage('userLoginPage');
        this.updateNavigation();
    },

    switchToAdminLoginPage() {
        window.location.hash = 'admin-login';
        this.showPage('adminLoginPage');
        // Attach event listener every time page is shown
        const adminLoginForm = document.getElementById('loginForm');
        if (adminLoginForm) {
            adminLoginForm.onsubmit = (e) => {
                e.preventDefault();
                this.handleAdminLogin();
            };
        }
        this.updateNavigation();
    },

    switchToUserRegister() {
        window.location.hash = 'user-register';
        this.showPage('userRegisterPage');
        this.loadCourses();
        // Attach event listener every time page is shown
        const registrationForm = document.getElementById('registrationForm');
        if (registrationForm) {
            registrationForm.onsubmit = (e) => {
                e.preventDefault();
                this.handleUserRegistration();
            };
        }
        this.updateNavigation();
    },

    switchToUserAttendance() {
        window.location.hash = 'user-attendance';
        this.showPage('userAttendancePage');
        this.loadCourses();
        // Prefill attendance form with saved registration data (if any)
        this.populateUserFromLocal();
        this.updateNavigation();
    },

    logout() {
        this.isLoggedIn = false;
        document.getElementById('loginForm').reset();
        document.getElementById('registrationForm').reset();
        document.getElementById('attendanceForm').reset();
        window.location.hash = 'home';
        this.showPage('homePage');
        this.updateNavigation();
        this.showAlert('Info', 'You have been logged out successfully.');
    },

    // Save registration to localStorage
    saveRegistrationToLocal(reg) {
        try {
            localStorage.setItem('registration', JSON.stringify(reg));
        } catch (e) {
            console.error('Unable to save registration to localStorage', e);
        }
    },

    // Get saved registration from localStorage
    getSavedRegistration() {
        try {
            const raw = localStorage.getItem('registration');
            return raw ? JSON.parse(raw) : null;
        } catch (e) {
            console.error('Unable to read registration from localStorage', e);
            return null;
        }
    },

    // Prefill and show user profile on attendance page
    populateUserFromLocal() {
        const reg = this.getSavedRegistration();
        const profileDiv = document.getElementById('userProfile');
        const courseEl = document.getElementById('attCourse');
        if (reg) {
            // Fill attendance form fields
            const nameEl = document.getElementById('attName');
            const icEl = document.getElementById('attIC');
            const phoneEl = document.getElementById('attPhone');
            const emailEl = document.getElementById('attEmail');

            if (nameEl) nameEl.value = reg.name || '';
            if (icEl) icEl.value = reg.ic || '';
            if (phoneEl) phoneEl.value = reg.phone || '';
            if (emailEl) emailEl.value = reg.email || '';
            if (courseEl && reg.course_id) courseEl.value = reg.course_id;

            // Disable course dropdown
                if (courseEl) courseEl.disabled = false;

            // Display small profile summary
            if (profileDiv) {
                profileDiv.innerHTML = `
                    <div class="card mb-3">
                        <div class="card-body">
                            <h5 class="card-title mb-1">Signed in as</h5>
                            <p class="mb-0"><strong>${reg.name}</strong></p>
                            <p class="mb-0">IC: ${reg.ic}</p>
                            <p class="mb-0">Phone: ${reg.phone || '-'} | Email: ${reg.email || '-'}</p>
                            <p class="mb-0">Course: <span class="badge bg-primary">${reg.course_name || ''}</span></p>
                        </div>
                    </div>
                `;
            }
        } else {
            if (profileDiv) profileDiv.innerHTML = '';
            if (courseEl) courseEl.disabled = false;
        }
    },

    updateNavigation() {
        const logoutBtn = document.getElementById('logoutBtn');
        if (this.isLoggedIn) {
            logoutBtn.style.display = 'block';
        } else {
            logoutBtn.style.display = 'none';
        }
    },

    // Show alert modal
    showAlert(title, message) {
        document.getElementById('alertTitle').textContent = title;
        document.getElementById('alertMessage').textContent = message;
        const modal = new bootstrap.Modal(document.getElementById('alertModal'));
        modal.show();
    },

    // Show user dashboard and populate registration details and attendance history
    showUserDashboard() {
        window.location.hash = 'user-dashboard';
        this.showPage('userDashboardPage');
        const reg = this.getSavedRegistration && this.getSavedRegistration();
        // Populate form fields
        if (reg) {
            document.getElementById('dashName').value = reg.name || '';
            document.getElementById('dashIC').value = reg.ic || '';
            document.getElementById('dashEmail').value = reg.email || '';
            document.getElementById('dashPhone').value = reg.phone || '';
            // Populate course dropdown (fallback hardcoded if empty)
            const courseSel = document.getElementById('dashCourse');
            let courseOptions = '';
            if (this.courses && this.courses.length > 0) {
                courseOptions = this.courses.map(c => `<option value="${c.id}" ${reg.course_id==c.id?'selected':''}>${c.course_name}</option>`).join('');
            } else {
                // fallback hardcoded
                                const fallbackCourses = [
                                    {id:1, course_name:'Quran Reading Class'},
                                    {id:2, course_name:'Islamic Studies'},
                                    {id:3, course_name:'Arabic Language'}
                                ];
                courseOptions = fallbackCourses.map(c => `<option value="${c.id}" ${reg.course_id==c.id?'selected':''}>${c.course_name}</option>`).join('');
            }
            courseSel.innerHTML = '<option value="">-- Choose a course --</option>' + courseOptions;
        }
        // Attendance history
        if (reg && reg.ic) {
            fetch(`${this.API_BASE}/attendance?ic=${reg.ic}`)
                .then(res => res.json())
                .then(data => {
                    const attBody = document.getElementById('userDashboardAttendanceBody');
                    if (data.length === 0) {
                        attBody.innerHTML = '<tr><td colspan="4" class="text-center text-muted">No attendance records found</td></tr>';
                    } else {
                        attBody.innerHTML = data.map((att, idx) => `
                            <tr>
                                <td>${idx + 1}</td>
                                <td>${att.attendance_date ? new Date(att.attendance_date).toLocaleDateString() : '-'}</td>
                                <td>${att.attendance_time || '-'}</td>
                                <td><span class="badge bg-success">Present</span></td>
                            </tr>
                        `).join('');
                    }
                })
                .catch(err => {
                    console.error('Error fetching attendance:', err);
                    const attBody = document.getElementById('userDashboardAttendanceBody');
                    attBody.innerHTML = '<tr><td colspan="4" class="text-center text-muted">Error loading attendance records</td></tr>';
                });
        } else {
            const attBody = document.getElementById('userDashboardAttendanceBody');
            attBody.innerHTML = '<tr><td colspan="4" class="text-center text-muted">No attendance records found</td></tr>';
        }
        // Add submit handler for update
        const dashForm = document.getElementById('userDashboardForm');
        dashForm.onsubmit = (e) => {
            e.preventDefault();
            const updated = {
                name: document.getElementById('dashName').value,
                ic: document.getElementById('dashIC').value,
                email: document.getElementById('dashEmail').value,
                phone: document.getElementById('dashPhone').value,
                course_id: document.getElementById('dashCourse').value
            };
            fetch(`${this.API_BASE}/user/update-registration`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updated)
            })
            .then(res => res.json())
            .then(resp => {
                if (resp.success) {
                    showNotif('Success', 'Registration updated successfully!');
                    // Update local storage ikut data dari server jika ada
                    if (resp.registration) {
                        this.saveRegistrationToLocal(resp.registration);
                    } else {
                        this.saveRegistrationToLocal(updated);
                    }
                    // Jika admin login, auto refresh admin dashboard
                    if (window.app && window.app.isLoggedIn) {
                        if (typeof window.app.loadRegistrations === 'function') window.app.loadRegistrations();
                        if (typeof window.app.loadAttendanceStat === 'function') window.app.loadAttendanceStat();
                    }
                } else {
                    showNotif('Error', resp.message || 'Failed to update registration.');
                }
            })
            .catch(() => showNotif('Error', 'Failed to update registration.'));
        };
    }
};


// Notification modal functions
function showNotif(title, message) {
    document.getElementById('notifTitle').innerText = title;
    document.getElementById('notifMsg').innerText = message;
    document.getElementById('notificationModal').style.display = 'block';
}

function closeNotif() {
    document.getElementById('notificationModal').style.display = 'none';
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
        app.init();
        app.loadCourses();
        setTimeout(() => app.populateCourseDropdowns(), 500);
        // Make navigation functions globally accessible for inline onclick (after all methods are defined)
        window.app = app;
        window.app.switchToUserRegister = app.switchToUserRegister.bind(app);
        window.app.switchToLoginPage = app.switchToLoginPage.bind(app);
        window.app.switchToHome = app.switchToHome.bind(app);
        window.app.logout = app.logout.bind(app);
        window.app.showUserDashboard = app.showUserDashboard.bind(app);
        window.showNotif = showNotif;
        window.closeNotif = closeNotif;
});
