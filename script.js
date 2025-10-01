const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className =
      "list-group-item d-flex justify-content-between align-items-center";
    li.innerHTML = `
      <span class= "${
        task.completed ? "text-decoration-line-through text-muted" : ""
      }">
      ${task.text}</span>
      
      <div>
      <button class="btn btn-sm btn-outline-success me-2 complete-btn">
      ✓
      </button>
      <button class="btn btn-sm btn-outline-danger delete-btn">
      x
      </button>
      </div>
      `;

    li.querySelector(".complete-btn").addEventListener("click", () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      renderTasks();
    });

    li.querySelector(".delete-btn").addEventListener("click", () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });
    taskList.appendChild(li);
  });
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  console.log("clicked on add button");
  if (input.value === "") return;

  tasks.push({ text: input.value, completed: false });
  saveTasks();
  renderTasks();

  input.value = "";
}

renderTasks();

addBtn.addEventListener("click", addTask);
