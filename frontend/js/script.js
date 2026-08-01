// Get students from Local Storage
let students = JSON.parse(localStorage.getItem("students")) || [];


// Register Student
function registerStudent() {

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let email = document.getElementById("email").value;
    let department = document.getElementById("department").value;


    if(name=="" || roll=="" || email==""){

        alert("Please fill all fields");
        return;

    }


    let student = {

        id: Date.now(),
        name:name,
        roll:roll,
        email:email,
        department:department

    };


    students.push(student);


    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );


    alert("Student Registered Successfully");

    displayStudents();

}



// Display Students

function displayStudents(){

    let table =
    document.getElementById("studentTable");


    if(!table)
        return;


    table.innerHTML="";


    students.forEach((student)=>{


        table.innerHTML += `

        <tr>

        <td>${student.name}</td>

        <td>${student.roll}</td>

        <td>${student.email}</td>

        <td>${student.department}</td>


        <td>

        <button onclick="deleteStudent(${student.id})">
        Delete
        </button>

        </td>


        </tr>

        `;


    });


}



// Delete Student

function deleteStudent(id){


    students =
    students.filter(
        student=>student.id != id
    );


    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );


    displayStudents();

}



// Search Student
console.log("JavaScript Connected Successfully!");
document.getElementById("registerForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let student = {
        name: document.getElementById("name").value,
        roll: document.getElementById("roll").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        department: document.getElementById("department").value,
        year: document.getElementById("year").value
    };

    console.log(student);
    let students = JSON.parse(localStorage.getItem("students")) || [];

    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));
    alert("Student Registered Successfully!");
});
function searchStudent(){


    let value =
    document.getElementById("search").value
    .toLowerCase();


    let result =
    students.filter(student=>

        student.name.toLowerCase()
        .includes(value)

    );


    console.log(result);

}
// Dashboard Total Students
const total = document.getElementById("totalStudents");

if (total) {
    let allStudents = JSON.parse(localStorage.getItem("students")) || [];
    total.textContent = allStudents.length;
}