const students = [
  { name: "Alice", skills: "Java, Python", link: "student.html?name=Alice" },
  { name: "Bob", skills: "Web Dev, C++", link: "student.html?name=Bob" }
];

const listDiv = document.getElementById("student-list");

students.forEach(student => {
  const card = document.createElement("div");
  card.className = "student-card";
  card.innerHTML = `<h3>${student.name}</h3>
                    <p>${student.skills}</p>
                    <a href="${student.link}">View Portfolio</a>`;
  listDiv.appendChild(card);
});
