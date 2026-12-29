const API = "/api/students";
const form = document.getElementById("studentForm");
const list = document.getElementById("studentList");
const statusMsg = document.getElementById("statusMsg");

function escapeHtml(value) {
  return String(value).replace(/[&<>"\x27]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "\x27": "&#39;" }[ch]));
}

async function loadStudents() {
  const res = await fetch(API);
  const data = await res.json();
  if (!res.ok) {
    statusMsg.textContent = data.error || "Failed to load students";
    return;
  }
  list.innerHTML = data.map((s) =>
    `<li>${escapeHtml(s.rollNo)} - ${escapeHtml(s.name)} (${escapeHtml(s.branch)}, Sem ${escapeHtml(s.semester)}, CGPA ${escapeHtml(s.cgpa)}) <button type="button" data-id="${escapeHtml(s._id)}">Delete</button></li>`
  ).join("");
}

list.addEventListener("click", async (e) => {
  const id = e.target.dataset.id;
  if (!id) return;
  const res = await fetch(`${API}/${id}`, { method: "DELETE" });
  if (res.ok) {
    statusMsg.textContent = "Student removed";
    loadStudents();
  }
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = new FormData(form);
  const payload = {
    rollNo: fd.get("rollNo"),
    name: fd.get("name"),
    branch: fd.get("branch"),
    semester: Number(fd.get("semester")),
    cgpa: Number(fd.get("cgpa"))
  };
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) {
    statusMsg.textContent = data.error || "Could not add student";
    return;
  }
  statusMsg.textContent = "Student added";
  form.reset();
  loadStudents();
});

loadStudents().catch(() => { statusMsg.textContent = "API unreachable"; });
