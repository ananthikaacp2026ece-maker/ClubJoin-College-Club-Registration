const form = document.getElementById("clubForm");
const studentList = document.getElementById("studentList");
const message = document.getElementById("message");

// Keep registrations in the browser after refreshing the page.
let students = JSON.parse(localStorage.getItem("clubJoinStudents") || "[]");

function displayStudents() {
  studentList.innerHTML = "";

  if (students.length === 0) {
    studentList.innerHTML = '<p class="empty">No students registered yet.</p>';
    return;
  }

  students.forEach(function(student) {
    const item = document.createElement("div");
    item.className = "student";

    const name = document.createElement("strong");
    name.textContent = student.name;
    const details = document.createElement("p");
    details.textContent = student.department + " | " + student.email;
    const club = document.createElement("p");
    club.textContent = "Club: " + student.club;

    item.append(name, details, club);
    studentList.appendChild(item);
  });
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const department = document.getElementById("department").value;
  const email = document.getElementById("email").value.trim();
  const club = document.getElementById("club").value;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !department || !email || !club) {
    message.textContent = "Please fill in all fields and select a club.";
    message.className = "error";
    return;
  }

  if (!emailPattern.test(email)) {
    message.textContent = "Please enter a valid email address.";
    message.className = "error";
    return;
  }

  students.push({ name, department, email, club });
  localStorage.setItem("clubJoinStudents", JSON.stringify(students));
  displayStudents();

  message.textContent = "Registration successful!";
  message.className = "success";
  form.reset();
});

displayStudents();
