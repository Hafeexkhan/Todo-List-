let input = document.getElementById("addTask");
let addbutton = document.getElementById("addbtn");
let listitems = document.getElementById("list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks to localStorage
function savedtasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

addbutton.addEventListener("click", addTask);

function addTask() {
  let taskText = input.value.trim();

  if (taskText === "") {
    alert("Enter a Task!");
    return;
  }

  tasks.push(taskText);
  savedtasks();

  let li = document.createElement("li");
  li.textContent = taskText;

  li.style.display = "flex";
  li.style.justifyContent = "space-between";
  li.style.alignItems = "center";

  listitems.appendChild(li);
  input.value = "";

  let btnBox = document.createElement("div");
  btnBox.style.display = "flex";
  btnBox.style.gap = "10px";

  let delBtn = document.createElement("button");
  delBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
  delBtn.style.background = "none";
  delBtn.style.border = "none";
  delBtn.style.cursor = "pointer";
  delBtn.style.color = "red";
  delBtn.onclick = () => {
    tasks = tasks.filter(t => t !== taskText);
    savedtasks();
    li.remove();
  };

  let editBtn = document.createElement("button");
  editBtn.innerHTML = '<i class="fa-solid fa-pen-to-square"></i>';
  editBtn.style.background = "none";
  editBtn.style.border = "none";
  editBtn.style.cursor = "pointer";
  editBtn.style.color = "white";
  editBtn.onclick = function () {
    let newtext = prompt("Edit your task:", li.firstChild.textContent);
    if (newtext !== null && newtext.trim() !== "") {
      li.firstChild.textContent = newtext.trim();

      let index = tasks.indexOf(taskText);
      tasks[index] = newtext.trim();
      savedtasks();
    }
  };

  btnBox.appendChild(editBtn);
  btnBox.appendChild(delBtn);
  li.appendChild(btnBox);
}

// Load saved tasks on page refresh
function loadTasks() {
  tasks.forEach(task => {
    let li = document.createElement("li");
    li.textContent = task;
    li.style.display = "flex";
    li.style.justifyContent = "space-between";
    li.style.alignItems = "center";

    listitems.appendChild(li);

    let btnBox = document.createElement("div");
    btnBox.style.display = "flex";
    btnBox.style.gap = "10px";

    let delBtn = document.createElement("button");
    delBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
    delBtn.style.background = "none";
    delBtn.style.border = "none";
    delBtn.style.cursor = "pointer";
    delBtn.style.color = "red";
    delBtn.onclick = () => {
      tasks = tasks.filter(t => t !== task);
      savedtasks();
      li.remove();
    };

    let editBtn = document.createElement("button");
    editBtn.innerHTML = '<i class="fa-solid fa-pen-to-square"></i>';
    editBtn.style.background = "none";
    editBtn.style.border = "none";
    editBtn.style.cursor = "pointer";
    editBtn.style.color = "white";
    editBtn.onclick = function () {
      let newtext = prompt("Edit your task:", li.firstChild.textContent);
      if (newtext !== null && newtext.trim() !== "") {
        li.firstChild.textContent = newtext.trim();
        let index = tasks.indexOf(task);
        tasks[index] = newtext.trim();
        savedtasks();
      }
    };

    btnBox.appendChild(editBtn);
    btnBox.appendChild(delBtn);
    li.appendChild(btnBox);
  });
}

loadTasks();