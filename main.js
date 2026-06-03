let form = document.getElementById("task-form");
let contentInput = document.getElementById("task-content");
let deadlineInput = document.getElementById("task-deadline");
let statusSelect = document.getElementById("task-status");
let usernameInput = document.getElementById("task-username");
let tbody = document.getElementById("task-tbody");

let tasks = [];
let editId = null;

function saveTasksToLocalStorage() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasksFromLocalStorage() {
  let data = localStorage.getItem("tasks");

  if (data) {
    tasks = JSON.parse(data);
    renderTable();
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let content = contentInput.value.trim();
  let deadline = deadlineInput.value;
  let status = statusSelect.value;
  let username = usernameInput.value.trim();

  if (!content || !deadline || !status || !username) {
    alert("Nhập đủ 4 trường trước khi Submit");
    return;
  }

  if (editId === null) {
    let task = {
      id: Date.now(),
      content: content,
      deadline: deadline,
      status: status,
      username: username,
    };

    tasks.push(task);
  } else {
    tasks = tasks.map(function (task) {
      if (task.id === editId) {
        return {
          ...task,
          content: content,
          deadline: deadline,
          status: status,
          username: username,
        };
      }
      return task;
    });

    editId = null;
  }

  saveTasksToLocalStorage();
  renderTable();

  contentInput.value = "";
  deadlineInput.value = "";
  statusSelect.value = "";
  usernameInput.value = "";
});

function renderTable() {
  tbody.innerHTML = "";

  tasks.forEach(function (task, index) {
    let tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${task.content}</td>
      <td>${task.deadline}</td>
      <td>${task.status}</td>
      <td>${task.username}</td>
      <td>
        <button class="btn-edit" data-id="${task.id}">Sửa</button>
        <button class="btn-delete" data-id="${task.id}">Xóa</button>
      </td>
    `;

    tbody.appendChild(tr);
  });
}

tbody.addEventListener("click", function (event) {
  if (event.target.classList.contains("btn-delete")) {
    let id = Number(event.target.getAttribute("data-id"));

    tasks = tasks.filter(function (task) {
      return task.id !== id;
    });

    saveTasksToLocalStorage();
    renderTable();
  }

  if (event.target.classList.contains("btn-edit")) {
    let id = Number(event.target.getAttribute("data-id"));

    let task = tasks.find(function (item) {
      return item.id === id;
    });

    if (task) {
      contentInput.value = task.content;
      deadlineInput.value = task.deadline;
      statusSelect.value = task.status;
      usernameInput.value = task.username;

      editId = task.id;
    }
  }
});

loadTasksFromLocalStorage();