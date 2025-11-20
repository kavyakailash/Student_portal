// Initialize sample data in localStorage only if not already present
function initializeData() {
    if (!localStorage.getItem('students')) {
        const students = {
        '3247': {
            name: 'Kavya',
            password: 'pass123',
            marks: [
                { subject: 'WT', marks: 85 },
                { subject: 'DWDM', marks: 92 },
                { subject: 'FM', marks: 78 },
                { subject: 'CN', marks: 88 },
                { subject: 'CS', marks: 90 },
                { subject: 'AECS', marks: 82 },
                { subject: 'UI', marks: 91 }
            ],
            attendance: [
                { subject: 'WT', date: '2023-10-01', status: 'Present' },
                { subject: 'DWDM', date: '2023-10-02', status: 'Present' },
                { subject: 'FM', date: '2023-10-03', status: 'Absent' },
                { subject: 'CN', date: '2023-10-04', status: 'Present' },
                { subject: 'CS', date: '2023-10-05', status: 'Present' },
                { subject: 'AECS', date: '2023-10-06', status: 'Present' },
                { subject: 'UI', date: '2023-10-07', status: 'Absent' }
            ]
        },
        '3248': {
            name: 'Koushal',
            password: 'pass456',
            marks: [
                { subject: 'WT', marks: 90 },
                { subject: 'DWDM', marks: 85 },
                { subject: 'FM', marks: 82 },
                { subject: 'CN', marks: 91 },
                { subject: 'CS', marks: 88 },
                { subject: 'AECS', marks: 79 },
                { subject: 'UI', marks: 93 }
            ],
            attendance: [
                { subject: 'WT', date: '2023-10-01', status: 'Present' },
                { subject: 'DWDM', date: '2023-10-02', status: 'Absent' },
                { subject: 'FM', date: '2023-10-03', status: 'Present' },
                { subject: 'CN', date: '2023-10-04', status: 'Present' },
                { subject: 'CS', date: '2023-10-05', status: 'Present' },
                { subject: 'AECS', date: '2023-10-06', status: 'Absent' },
                { subject: 'UI', date: '2023-10-07', status: 'Present' }
            ]
        },
        '3249': {
            name: 'Vamshi',
            password: 'pass789',
            marks: [
                { subject: 'WT', marks: 85 },
                { subject: 'DWDM', marks: 92 },
                { subject: 'FM', marks: 78 },
                { subject: 'CN', marks: 88 },
                { subject: 'CS', marks: 90 },
                { subject: 'AECS', marks: 82 },
                { subject: 'UI', marks: 91 }
            ],
            attendance: [
                { subject: 'WT', date: '2023-10-01', status: 'Present' },
                { subject: 'DWDM', date: '2023-10-02', status: 'Present' },
                { subject: 'FM', date: '2023-10-03', status: 'Absent' },
                { subject: 'CN', date: '2023-10-04', status: 'Present' },
                { subject: 'CS', date: '2023-10-05', status: 'Present' },
                { subject: 'AECS', date: '2023-10-06', status: 'Present' },
                { subject: 'UI', date: '2023-10-07', status: 'Absent' }
            ]
        },
        '3250': {
            name: 'Avinash',
            password: 'pass101',
            marks: [
                { subject: 'WT', marks: 90 },
                { subject: 'DWDM', marks: 85 },
                { subject: 'FM', marks: 82 },
                { subject: 'CN', marks: 91 },
                { subject: 'CS', marks: 88 },
                { subject: 'AECS', marks: 79 },
                { subject: 'UI', marks: 93 }
            ],
            attendance: [
                { subject: 'WT', date: '2023-10-01', status: 'Present' },
                { subject: 'DWDM', date: '2023-10-02', status: 'Absent' },
                { subject: 'FM', date: '2023-10-03', status: 'Present' },
                { subject: 'CN', date: '2023-10-04', status: 'Present' },
                { subject: 'CS', date: '2023-10-05', status: 'Present' },
                { subject: 'AECS', date: '2023-10-06', status: 'Absent' },
                { subject: 'UI', date: '2023-10-07', status: 'Present' }
            ]
        }
    };
    localStorage.setItem('students', JSON.stringify(students));
    }

    if (!localStorage.getItem('faculty')) {
        const faculty = {
            'F001': {
                name: 'Mrs.Swetha',
                password: 'fac123'
            }
        };
        localStorage.setItem('faculty', JSON.stringify(faculty));
    }

    if (!localStorage.getItem('notices')) {
        const notices = [
            { title: 'Exam Schedule', content: 'Mid-term exams start on 24th November.' },
            { title: 'Holiday Notice', content: 'Preparation holidays from 1st December.' },
            { title: 'Assignment Deadline', content: 'WT assignments by 25th November.' }
        ];
        localStorage.setItem('notices', JSON.stringify(notices));
    }
}

// Login validation
function validateLogin(userId, password, userType) {
    if (userType === 'student') {
        const students = JSON.parse(localStorage.getItem('students'));
        if (students[userId] && students[userId].password === password) {
            localStorage.setItem('loggedInStudent', userId);
            return true;
        }
    } else if (userType === 'faculty') {
        const faculty = JSON.parse(localStorage.getItem('faculty'));
        if (faculty[userId] && faculty[userId].password === password) {
            localStorage.setItem('loggedInFaculty', userId);
            return true;
        }
    }
    return false;
}

// Get logged in student
function getLoggedInStudent() {
    return localStorage.getItem('loggedInStudent');
}

// Display student name on dashboard
function displayStudentName() {
    const studentId = getLoggedInStudent();
    if (studentId) {
        const students = JSON.parse(localStorage.getItem('students'));
        document.getElementById('studentName').textContent = students[studentId].name;
    }
}

// Display marks
function displayMarks() {
    const studentId = getLoggedInStudent();
    if (studentId) {
        const students = JSON.parse(localStorage.getItem('students'));
        const marks = students[studentId].marks;
        const tbody = document.querySelector('#marksTable tbody');
        tbody.innerHTML = '';
        marks.forEach(mark => {
            const row = `<tr><td>${mark.subject}</td><td>${mark.marks}</td></tr>`;
            tbody.innerHTML += row;
        });

        // Create chart
        const ctx = document.getElementById('marksChart').getContext('2d');
        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: marks.map(m => m.subject),
                datasets: [{
                    label: 'Marks',
                    data: marks.map(m => m.marks),
                    backgroundColor: 'rgba(54, 162, 235, 0.5)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 1
                }]
            },
            options: {
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
}

// Display attendance
function displayAttendance() {
    const studentId = getLoggedInStudent();
    if (studentId) {
        const students = JSON.parse(localStorage.getItem('students'));
        const attendance = students[studentId].attendance;
        const tbody = document.querySelector('#attendanceTable tbody');
        tbody.innerHTML = '';
        attendance.forEach(att => {
            const row = `<tr><td>${att.subject}</td><td>${att.date}</td><td>${att.status}</td></tr>`;
            tbody.innerHTML += row;
        });

        // Create chart
        const presentCount = attendance.filter(a => a.status === 'Present').length;
        const absentCount = attendance.filter(a => a.status === 'Absent').length;
        const ctx = document.getElementById('attendanceChart').getContext('2d');
        new Chart(ctx, {
            type: 'pie',
            data: {
                labels: ['Present', 'Absent'],
                datasets: [{
                    label: 'Attendance',
                    data: [presentCount, absentCount],
                    backgroundColor: [
                        'rgba(75, 192, 192, 0.5)',
                        'rgba(255, 99, 132, 0.5)'
                    ],
                    borderColor: [
                        'rgba(75, 192, 192, 1)',
                        'rgba(255, 99, 132, 1)'
                    ],
                    borderWidth: 1
                }]
            }
        });
    }
}

// Display notices
function displayNotices() {
    const notices = JSON.parse(localStorage.getItem('notices'));
    const noticesList = document.getElementById('noticesList');
    noticesList.innerHTML = '';
    notices.forEach(notice => {
        const noticeDiv = `<div class="notice"><h3>${notice.title}</h3><p>${notice.content}</p></div>`;
        noticesList.innerHTML += noticeDiv;
    });
}

// Get logged in faculty
function getLoggedInFaculty() {
    return localStorage.getItem('loggedInFaculty');
}

// Update student marks
function updateStudentMarks(studentId, subject, newMarks) {
    const students = JSON.parse(localStorage.getItem('students'));
    if (students[studentId]) {
        const markIndex = students[studentId].marks.findIndex(m => m.subject === subject);
        if (markIndex !== -1) {
            students[studentId].marks[markIndex].marks = parseInt(newMarks);
            localStorage.setItem('students', JSON.stringify(students));
            return true;
        }
    }
    return false;
}

// Update student attendance
function updateStudentAttendance(studentId, subject, date, status) {
    const students = JSON.parse(localStorage.getItem('students'));
    if (students[studentId]) {
        const attIndex = students[studentId].attendance.findIndex(a => a.subject === subject && a.date === date);
        if (attIndex !== -1) {
            students[studentId].attendance[attIndex].status = status;
            localStorage.setItem('students', JSON.stringify(students));
            return true;
        }
    }
    return false;
}

// Display faculty dashboard
function displayFacultyDashboard() {
    const facultyId = getLoggedInFaculty();
    if (facultyId) {
        const faculty = JSON.parse(localStorage.getItem('faculty'));
        document.getElementById('facultyName').textContent = faculty[facultyId].name;
    }
}

// Populate student select
function populateStudentSelect() {
    const students = JSON.parse(localStorage.getItem('students'));
    const select = document.getElementById('studentSelect');
    select.innerHTML = '<option value="">Select Student</option>';
    Object.keys(students).forEach(id => {
        const option = `<option value="${id}">${students[id].name} (${id})</option>`;
        select.innerHTML += option;
    });
}

// Display student data for faculty
function displayStudentDataForFaculty(studentId) {
    const students = JSON.parse(localStorage.getItem('students'));
    if (students[studentId]) {
        document.getElementById('studentData').style.display = 'block';
        // Marks
        const marks = students[studentId].marks;
        const marksTable = document.getElementById('facultyMarksTable');
        marksTable.innerHTML = '<tr><th>Subject</th><th>Marks</th><th>Update</th></tr>';
        marks.forEach(mark => {
            const row = `<tr>
                <td>${mark.subject}</td>
                <td><input type="number" id="marks-${mark.subject}" value="${mark.marks}" min="0" max="100"></td>
                <td><button onclick="updateMarks('${studentId}', '${mark.subject}')">Update</button></td>
            </tr>`;
            marksTable.innerHTML += row;
        });

        // Attendance
        const attendance = students[studentId].attendance;
        const attendanceTable = document.getElementById('facultyAttendanceTable');
        attendanceTable.innerHTML = '<tr><th>Subject</th><th>Date</th><th>Status</th><th>Update</th></tr>';
        attendance.forEach(att => {
            const row = `<tr>
                <td>${att.subject}</td>
                <td>${att.date}</td>
                <td>
                    <select id="status-${att.subject}-${att.date}">
                        <option value="Present" ${att.status === 'Present' ? 'selected' : ''}>Present</option>
                        <option value="Absent" ${att.status === 'Absent' ? 'selected' : ''}>Absent</option>
                    </select>
                </td>
                <td><button onclick="updateAttendance('${studentId}', '${att.subject}', '${att.date}')">Update</button></td>
            </tr>`;
            attendanceTable.innerHTML += row;
        });
    }
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    initializeData();

    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const userId = document.getElementById('userId').value;
            const password = document.getElementById('password').value;
            const userType = document.querySelector('input[name="userType"]:checked').value;
            if (validateLogin(userId, password, userType)) {
                if (userType === 'student') {
                    window.location.href = 'dashboard.html';
                } else {
                    window.location.href = 'faculty.html';
                }
            } else {
                document.getElementById('errorMessage').textContent = 'Invalid ID or Password';
            }
        });
    }

    // Dashboard
    if (document.getElementById('studentName')) {
        displayStudentName();
    }

    // Marks page
    if (document.getElementById('marksTable')) {
        displayMarks();
    }

    // Attendance page
    if (document.getElementById('attendanceTable')) {
        displayAttendance();
    }

    // Notices page
    // if (document.getElementById('noticesList')) {
    //     displayNotices();
    // }

    // Faculty dashboard
    if (document.getElementById('facultyName')) {
        displayFacultyDashboard();
        populateStudentSelect();
    }

    // Student select for faculty
    const studentSelect = document.getElementById('studentSelect');
    if (studentSelect) {
        studentSelect.addEventListener('change', function() {
            const studentId = this.value;
            if (studentId) {
                displayStudentDataForFaculty(studentId);
            }
        });
    }
});

// Update marks function for faculty
function updateMarks(studentId, subject) {
    const newMarks = document.getElementById(`marks-${subject}`).value;
    if (updateStudentMarks(studentId, subject, newMarks)) {
        alert('Marks updated successfully!');
    } else {
        alert('Failed to update marks.');
    }
}

// Update attendance function for faculty
function updateAttendance(studentId, subject, date) {
    const newStatus = document.getElementById(`status-${subject}-${date}`).value;
    if (updateStudentAttendance(studentId, subject, date, newStatus)) {
        alert('Attendance updated successfully!');
    } else {
        alert('Failed to update attendance.');
    }
}
