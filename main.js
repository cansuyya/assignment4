const loadTasksBtn = document.getElementById("loadTasksBtn");
const taskList = document.getElementById("taskList");
const statusMessage = document.getElementById("statusMessage");

const manager = new TaskManager();

function renderTasks() {
  taskList.innerHTML = "";

  manager.tasks.forEach((task) => {
    const taskDiv = document.createElement("div");
    taskDiv.className = "task" + (task.completed ? " completed" : "");

    const titleSpan = document.createElement("span");
    titleSpan.textContent = task.title;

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

    taskDiv.appendChild(titleSpan);
    taskDiv.appendChild(toggleBtn);
    taskDiv.appendChild(deleteBtn);

    taskList.appendChild(taskDiv);
  });
}

async function loadTasks() {
  statusMessage.textContent = "Loading tasks...";
  taskList.innerHTML = "";

  try {
    const rawData = await fetchTasks();

    const jsonString = JSON.stringify(rawData);
    const parsedData = JSON.parse(jsonString);

    const tasks = parsedData.map(
      (item) => new Task(item.id, item.title, item.completed)
    );

    manager.setTasks(tasks);

    statusMessage.textContent = "";
    renderTasks();
  } catch (error) {
    statusMessage.textContent = "Error loading tasks";
  }
}

loadTasksBtn.addEventListener("click", loadTasks);
