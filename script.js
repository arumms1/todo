let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const text = document.getElementById("taskInput").value;
  const category = document.getElementById("category").value;
  const deadline = document.getElementById("deadline").value;
  const priority = document.getElementById("priority").value;

  if (text === "") return alert("Tugas tidak boleh kosong!");

  const task = {
    id: Date.now(),
    text,
    category,
    deadline,
    priority,
    completed: false
  };

  tasks.push(task);
  saveTasks();
  renderTasks();
  document.getElementById("taskInput").value = "";
}

function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? {...task, completed: !task.completed} : task
  );
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}

function updateProgress() {
  const completed = tasks.filter(t => t.completed).length;
  const total = tasks.length;
  const percent = total === 0 ? 0 : (completed / total) * 100;

  document.getElementById("progressBar").style.width = percent + "%";
  document.getElementById("progressText").innerText =
    `Progress: ${completed}/${total} selesai`;
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = task.priority;
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <div>
        <strong>${task.text}</strong><br>
        <small>${task.category} | ${task.deadline}</small>
      </div>
      <div>
        <button onclick="toggleTask(${task.id})">✔</button>
        <button onclick="deleteTask(${task.id})">✖</button>
      </div>
    `;

    list.appendChild(li);
  });

  updateProgress();
}

renderTasks();
