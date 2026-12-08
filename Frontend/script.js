// Shared script for login, register, and todos pages
const SERVER_URL = "http://localhost:3000";
const token = localStorage.getItem("token");

// Login page logic
function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    fetch(`${SERVER_URL}/auth/login`, {
        method:"POST",
        headers: {"Content-Type" : "application/json"},
        body: JSON.stringify({email,password})
    })
    .then(response => {
        if(!response.ok) {
            return response.text().then(msg => { throw new Error(msg || "Login Failure"); });
        }
        return response.json();
    })
    .then(data => {
        localStorage.setItem("token", data.token);
        window.location.href = "todos.html";
    })
    .catch(error => {
        alert(error.message); 
    })
}

// Register page logic
function register() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    fetch(`${SERVER_URL}/auth/register`, {
        method:"POST",
        headers: {"Content-Type" : "application/json"},
        body: JSON.stringify({email,password})
    })
    .then(response => {
        if(response.ok) {
            alert("Registration Successfull");
            window.location.href = "login.html";
        } else {
            return response.text().then(data => { throw new Error(data || "Registration Failure" )});
        }
    }).catch(error => {
        alert(error.message); 
    })
}

// Todos page logic
function createTodoCard(todo) {
    const card = document.createElement("div");
    card.className = "todo-card";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.isCompleted;
    checkbox.addEventListener("change",function () {
        const updatedTodo = {...todo, isCompleted: checkbox.checked};
        updateTodoStatus(updatedTodo);
    });

    const span = document.createElement("span");
    span.textContent = todo.title;
    if(todo.isCompleted){
        span.style.textDecoration = "line-through";
        span.style.color = "#aaa";
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.onclick = function () {deleteTodo(todo.id);};

    card.appendChild(checkbox);
    card.appendChild(span);
    card.appendChild(deleteBtn);

    return card;
}

function loadTodos() {
    if(!token){
        alert("Please Login First");
        window.location.href = "login.html";
        return;
    }
    fetch(`${SERVER_URL}/todo/get`, {
        method:"GET",
        headers: { Authorization : `Bearer ${token}`}
    })
    .then(response => {
        if(!response.ok) {
            return response.text().then(msg => { throw new Error(msg || "Failed to Load Todo"); });
        }
        return response.json();
    })
    .then((todos) => {
        const todolist = document.getElementById("todo-list");
        todolist.innerHTML = "";

        if(!todos || todos.length === 0){
            todolist.innerHTML = `<p id="empty-message">No Todos added yet.</p>`;
        }
        else{
            todos.forEach(todo => {
                todolist.appendChild(createTodoCard(todo));
            })
        }
    })
    .catch(error => {
        alert(error.message); 
        document.getElementById("todo-list").innerHTML = `<p style="color:red">Failed to Load Todos</p>`
    })
}

function addTodo() {
    const input = document.getElementById("new-todo");
    const todotext = input.value.trim();

    fetch(`${SERVER_URL}/todo/create`, {
        method:"POST",
        headers: { "Content-Type" : "application/json",
            Authorization : `Bearer ${token}`},
            body: JSON.stringify({title: todotext, isCompleted: false})
    })
    .then(response => {
        if(!response.ok) {
            return response.text().then(msg => { throw new Error(msg || "Failed to Add Todo"); });
        }
        return response.json();
    })
    .then((newTodo) => {
        input.value = "";
        loadTodos(); 
    })
    .catch(error => {
        alert(error.message); 
    })
}

function updateTodoStatus(todo) {
    fetch(`${SERVER_URL}/todo/update`, {
        method:"PUT",
        headers: { "Content-Type" : "application/json",
            Authorization : `Bearer ${token}`},
            body: JSON.stringify(todo)
    })
    .then(response => {
        if(!response.ok) {
            return response.text().then(msg => { throw new Error(msg || "Failed to Update Todo"); });
        }
        return response.json();
    })
    .then(() => loadTodos())
    .catch(error => {
        alert(error.message); 
    })
}

function deleteTodo(id) {

    fetch(`${SERVER_URL}/todo/${id}`, {
        method:"DELETE",
        headers: {Authorization : `Bearer ${token}`}
    })
    .then(response => {
        if(!response.ok) {
            return response.text().then(msg => { throw new Error(msg || "Failed to Delete Todo"); });
        }
        return response.text();
    })
    .then(() => loadTodos())
    .catch(error => {
        alert(error.message); 
    })
}

// Page-specific initializations
document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("todo-list")) {
        loadTodos();
    }
});