const taskInput = document.getElementById('taskInput');
const dateInput = document.getElementById('dateInput');
const addBtn = document.getElementById('addBtn');
const deleteAllBtn = document.getElementById('deleteAllBtn');
const todoList = document.getElementById('todoList');

let todos = [];

function renderTodos() {
    todoList.innerHTML = "";
    if (todos.length === 0) {
        todoList.innerHTML = `<tr><td colspan='4'>No task found</td></tr>`;
        return;
    }

    todos.forEach((todo, index) => {
        todoList.innerHTML += `
        <tr>
            <td>${todo.task}</td>
            <td>${todo.date}</td>
            <td>${todo.completed ? "Done" : "Pending"}</td>
            <td>
                <button onclick="toggleStatus${index})">Toogle</button>
                <button onclick="deleteTask(${index})">Delete</button>
        </tr>
        `;
    });
}

function addTask() {
    const task = taskInput.value.trim();
    const date = dateInput.value.trim();

    if (task === "" || date === "") {
        alert("Please enter both task and date.");
        return;
    }

    todos.push({ task, date, completed: false });
    taskInput.value = "";
    dateInput.value = "";
    renderTodos();
}

function deleteTask(index) {
    todos.splice(index, 1);
    renderTodos();
}

function deleteAll() {
    todos = [];
    renderTodos();
}

function toggleStatus(index) {
    todos[index].completed = !todos[index].completed;
    renderTodos();
}

addBtn.addEventListener('click', addTask);
deleteAllBtn.addEventListener('click', deleteAll);

renderTodos();