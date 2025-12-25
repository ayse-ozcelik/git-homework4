const loadBtn = document.getElementById("loadTasksBtn");
const taskList = document.getElementById("taskList");
const statusMessage = document.getElementById("statusMessage");

const manager = new TaskManager();

loadBtn.addEventListener("click", async () => {
  statusMessage.textContent = "Loading tasks...";

  try {
    const rawData = await fetchTasks();

    const json = JSON.stringify(rawData);
    const parsed = JSON.parse(json);

    const tasks = parsed.map(
      t => new Task(t.id, t.title, t.completed)
    );

    manager.setTasks(tasks);
    renderTasks();
    statusMessage.textContent = "";
  } catch (err) {
    statusMessage.textContent = "Error loading tasks";
  }
});

function renderTasks() {
  taskList.innerHTML = "";

  manager.tasks.forEach(task => {
    const div = document.createElement("div");
    div.className = "task";
    if (task.completed) div.classList.add("completed");

    const span = document.createElement("span");
    span.textContent = task.title;

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = "Toggle";
    toggleBtn.addEventListener("click", () => {
      manager.toggleTask(task.id);
      renderTasks();
    });

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => {
      manager.removeTask(task.id);
      renderTasks();
    });

    div.appendChild(span);
    div.appendChild(toggleBtn);
    div.appendChild(deleteBtn);
    taskList.appendChild(div);
  });
}
