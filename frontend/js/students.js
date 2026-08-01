let students = JSON.parse(localStorage.getItem('students')) || [];

function saveStudents() {
  localStorage.setItem('students', JSON.stringify(students));
}

function renderStudents(data = students) {
  const list = document.getElementById('studentList');
  list.innerHTML = '';

  data.forEach((student, index) => {
    list.innerHTML += `
      <tr>
        <td>${student.name}</td>
        <td>${student.roll}</td>
        <td>${student.department}</td>
        <td>
          <button onclick="editStudent(${index})">Edit</button>
          <button onclick="deleteStudent(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function addStudent() {
  const name = document.getElementById('name').value;
  const roll = document.getElementById('roll').value;
  const department = document.getElementById('department').value;

  if (!name || !roll || !department) {
    alert('Please fill all fields');
    return;
  }

  students.push({ name, roll, department });

  saveStudents();
  renderStudents();

  document.getElementById('name').value = '';
  document.getElementById('roll').value = '';
  document.getElementById('department').value = '';
}

function deleteStudent(index) {
  students.splice(index, 1);
  saveStudents();
  renderStudents();
}  
function editStudent(index) {
  const student = students[index];

  document.getElementById('name').value = student.name;
  document.getElementById('roll').value = student.roll;
  document.getElementById('department').value = student.department;
}
 

document.getElementById('search').addEventListener('input', function () {
  const value = this.value.toLowerCase();

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(value)
  );

  renderStudents(filtered);
});

renderStudents();
// Dashboard Total Students
const total = document.getElementById("totalStudents");

if (total) {
  let allStudents = JSON.parse(localStorage.getItem('students')) || [];
  total.textContent = allStudents.length;
}
function checkData() {
  alert(localStorage.getItem('students'));
}
 