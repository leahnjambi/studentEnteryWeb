const students = [];//array 
//add student function
function addStudent() {
    const nameInput = document.getElementById('name');
    const gradeInput = document.getElementById('grade');
    const name = nameInput.value.trim();
    const grade = parseFloat(gradeInput.value);

    if (!name || isNaN(grade) || grade < 0 || grade > 100) {
        alert('Please enter a valid name and grade between 0 and 100.');
        return;
    }

    students.push({ name, grade });
    nameInput.value = '';
    gradeInput.value = '';
    sortTable();     // Sort before updating
    updateTable();   // Refresh table
    updateAverage(); // Refresh average
}
//table update function
function updateTable() {
    const tbody = document.querySelector('#studentTable tbody');
    tbody.innerHTML = '';

    students.forEach((student, index) => {
        const row = document.createElement('tr');
        const gradeStyle = student.grade > 60 ? 'style="color: green;"' : '';
        row.innerHTML = `
          <td>${student.name}</td>
          <td ${gradeStyle}>${student.grade}</td>
          <td><button onclick="deleteStudent(${index})">Delete</button></td>
        `;
        tbody.appendChild(row);
    });
}
//average function
function updateAverage() {
    if (students.length === 0) {
        document.getElementById('average').textContent = 'Average Grade: N/A';
        return;
    }

    const total = students.reduce((sum, student) => sum + student.grade, 0);
    const average = (total / students.length).toFixed(2);
    document.getElementById('average').textContent = `Average Grade: ${average}`;
}
//to sort table by ascending order function
function sortTable() {
    students.sort((a, b) => a.grade - b.grade);
}
//delete student function
function deleteStudent(index) {
    students.splice(index, 1); // Remove student at index
    sortTable();               // Re-sort after deletion
    updateTable();             // Refresh table
    updateAverage();           // Refresh average
}
