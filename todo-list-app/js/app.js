const form = document.getElementById("todoForm");
const taskInput = document.getElementById("todoInput");
const dateInput = document.getElementById("dateInput");
const todoList = document.getElementById("todoList");

let todos = [];

form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (taskInput.value === "" || dateInput.value === "") {
        alert("Please fill in all fields");
        return;
    }

    todos.push({
        task: taskInput.value,
        date: dateInput.value
    });

    taskInput.value = "";
    dateInput.value = "";

    renderTodos();
});

function renderTodos() {
    todoList.innerHTML = "";

    if (todos.length === 0) {
        todoList.innerHTML = `
            <tr>
                <td colspan="3" class="empty">No task found</td>
            </tr>
        `;
        return;
    }

    todos.forEach((todo, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${todo.task}</td>
            <td>${todo.date}</td>
            <td>
                <button class="delete-btn" onclick="deleteTodo(${index})">
                    Delete
                </button>
            </td>
        `;

        todoList.appendChild(row);
    });
}

function deleteTodo(index) {
    todos.splice(index, 1);
    renderTodos();
}
