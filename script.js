// 1. Initial Data (5 Students)
// I added "Sanjay Mahato" to make it 5 students as requested.
let students = [
    { roll: 1, name: "Anish Basnet", class: "Science", marks: 88 },
    { roll: 2, name: "Nikesh Khadka", class: "Science", marks: 45 },
    { roll: 3, name: "Aaryaman Chaudhary", class: "Science", marks: 72 },
    { roll: 4, name: "Ayush Bhattarai", class: "Science", marks: 28 }, // Fail example
    { roll: 5, name: "Sanjay Mahato", class: "Science", marks: 60 }
];

// Pass mark threshold (assuming 35)
const PASS_MARK = 35;

// DOM Elements
const tableBody = document.getElementById('students-tbody');
const searchInput = document.getElementById('search-input');
const loginModal = document.getElementById('login-modal');
const loginForm = document.getElementById('login-form');
const loginError = document.getElementById('login-error');
const welcomeBanner = document.getElementById('welcome-banner');
const studentModal = document.getElementById('student-modal');
const studentsSection = document.getElementById('students');

// 2. Initialize on Load
document.addEventListener('DOMContentLoaded', () => {
    renderTable(students);
    updateStats();
});

// 3. Render Table Function
function renderTable(data) {
    tableBody.innerHTML = ''; // Clear existing

    data.forEach(student => {
        const tr = document.createElement('tr');
        
        // Calculate Status
        const status = student.marks >= PASS_MARK ? '<span style="color:green">Pass</span>' : '<span style="color:red">Fail</span>';

        tr.innerHTML = `
            <td>${student.roll}</td>
            <td>${student.name}</td>
            <td>${student.class}</td>
            <td class="marks-cell" data-id="${student.roll}">
                <span class="marks-text">${student.marks}</span>
            </td>
            <td>
                <button class="btn-edit" onclick="enableEdit(${student.roll})">
                    <i class="fa-solid fa-pen-to-square"></i> Edit
                </button>
                <button class="btn-view" onclick="viewStudent(${student.roll})">
                    <i class="fa-solid fa-eye"></i> View
                </button>
            </td>
        `;
        tableBody.appendChild(tr);
    });
}

// 4. Search Functionality
function searchStudents() {
    const query = searchInput.value.toLowerCase();
    const filtered = students.filter(s => s.name.toLowerCase().includes(query));
    renderTable(filtered);
}

// 5. Edit Marks Functionality
window.enableEdit = function(roll) {
    const student = students.find(s => s.roll === roll);
    const row = document.querySelector(`tr td[data-id="${roll}"]`).parentElement;
    const marksCell = row.querySelector('.marks-cell');
    const currentMarks = student.marks;

    // Replace text with input
    marksCell.innerHTML = `
        <input type="number" id="edit-marks-${roll}" value="${currentMarks}" style="width: 60px; padding: 5px;">
        <button onclick="saveMarks(${roll})" style="margin-left:5px; cursor:pointer; color:green;"><i class="fa-solid fa-check"></i></button>
    `;
};

window.saveMarks = function(roll) {
    const newMarks = parseInt(document.getElementById(`edit-marks-${roll}`).value);
    
    if (isNaN(newMarks) || newMarks < 0 || newMarks > 100) {
        alert("Please enter valid marks (0-100)");
        return;
    }

    // Update Data
    const index = students.findIndex(s => s.roll === roll);
    students[index].marks = newMarks;

    // Re-render
    renderTable(students);
    updateStats(); // Update Pass/Fail ratio after edit
};

// 6. View Student Details (Modal)
window.viewStudent = function(roll) {
    const student = students.find(s => s.roll === roll);
    
    document.getElementById('s-name').innerText = student.name;
    document.getElementById('s-class').innerText = student.class;
    document.getElementById('s-roll').innerText = student.roll;
    document.getElementById('s-marks').innerText = student.marks;
    
    // Calculate Grade
    let grade = 'F';
    if(student.marks >= 90) grade = 'A+';
    else if(student.marks >= 80) grade = 'A';
    else if(student.marks >= 70) grade = 'B+';
    else if(student.marks >= 60) grade = 'B';
    else if(student.marks >= 50) grade = 'C+';
    else if(student.marks >= 40) grade = 'C';
    else if(student.marks >= 35) grade = 'D';
    
    document.getElementById('s-grade').innerText = grade;
    document.getElementById('s-status').innerText = student.marks >= PASS_MARK ? "Pass" : "Fail";
    
    studentModal.classList.remove('hidden');
};

window.closeStudentModal = function() {
    studentModal.classList.add('hidden');
};

// 7. Pass/Fail Ratio Statistics
function updateStats() {
    const total = students.length;
    const passed = students.filter(s => s.marks >= PASS_MARK).length;
    const failed = total - passed;
    const passPercent = ((passed / total) * 100).toFixed(1);

    // Check if stats div exists, if not create it
    let statsDiv = document.getElementById('stats-display');
    if (!statsDiv) {
        statsDiv = document.createElement('div');
        statsDiv.id = 'stats-display';
        statsDiv.style.cssText = "background: #f4f4f4; padding: 15px; margin-bottom: 20px; border-radius: 8px; display: flex; justify-content: space-around; font-family: sans-serif;";
        
        // Insert before table
        const tableContainer = document.querySelector('.table-container');
        studentsSection.insertBefore(statsDiv, tableContainer);
    }

    statsDiv.innerHTML = `
        <div><strong>Total Students:</strong> ${total}</div>
        <div><strong>Passed:</strong> ${passed}</div>
        <div><strong>Failed:</strong> ${failed}</div>
        <div><strong>Pass Ratio:</strong> ${passPercent}%</div>
    `;
}

// 8. Login System
window.openLogin = function() {
    loginModal.classList.remove('hidden');
};

window.closeLogin = function() {
    loginModal.classList.add('hidden');
};

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    // Mock credentials
    if (user === 'admin' && pass === '12345') {
        loginModal.classList.add('hidden');
        welcomeBanner.classList.remove('hidden');
        document.getElementById('user-name').innerText = "Admin";
        alert("Login Successful!");
    } else {
        loginError.classList.remove('hidden');
    }
});