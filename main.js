let mainPage = document.querySelector(".page");

/*==========================
    Light And Dark Mode
==========================*/

let modeToggler = document.querySelector(".mode-toggle");

modeToggler.onclick = () => {
    mainPage.classList.toggle("dark");
    mainPage.classList.toggle("light");
};

/*==========================
    create Todo Elements
==========================*/

function createTodo(task, state) {
    let todo = document.createElement("div");
    todo.classList.add("task");
    if (state) {
        todo.classList.add("done");
    }

    todo.innerHTML = `
    <div class="check">
        <input type="checkbox"${state ? " checked" : ""}>
        <div class="image">
        <img src="./images/icon-check.svg">
        </div>
    </div>
    <span>${task}</span>
    <div class="cross">
        <img src="./images/icon-cross.svg">
    </div>`

    return todo;
}

/*==========================
    Render Tasks To Page
==========================*/


let tasks = []

let taskContainer = document.querySelector(".tasks-box");

function RendersTodos() {
    taskContainer.innerHTML = "";

    tasks = []
    for (let i = 0; i < localStorage.length; i++) {
        let key = localStorage.key(i);
        let state = localStorage.getItem(key);
        tasks.push([key, +state]);
    }

    tasks.forEach(task => {
        taskContainer.appendChild(createTodo(task[0], task[1]));
    });

    document.querySelector(".options .tasks-left span").innerHTML = tasks.length

    deleteBtnsScan();
    checkBtnsScan();
}

RendersTodos();

/*==========================
    Updating LocalStorage
==========================*/

function updateLocalStorage() {
    for (let i = 0; i < tasks.length; i++) {
        localStorage.setItem(tasks[i][0], tasks[i][1])
    }
}

/*==========================
    Check Proccess
==========================*/

function checkBtnsScan() {
    let checkInputs = document.querySelectorAll('input[type="checkbox"]');

    checkInputs.forEach(input => {
        input.addEventListener("click", () => {
            input.parentElement.parentElement.classList.toggle("done");
            CkeckTodo(input.parentElement.nextElementSibling.innerHTML)
        })
    })
}

function CkeckTodo(key) {
    tasks.forEach(task => {
        if (task[0] === key) {
            if (task[1]) {
                task[1] = 0;
            } else {
                task[1] = 1
            }
        }
    });

    updateLocalStorage();
    RendersTodos();
}

/*==========================
    Deleting Todo
==========================*/

function deleteBtnsScan() {
    let deleteBtns = document.querySelectorAll(".task .cross");

    deleteBtns.forEach(deleteBtn => {
        deleteBtn.addEventListener("click", () => {
            let key = deleteBtn.previousElementSibling.innerHTML;
            deleteTodo(key);
        })
    });
}

function deleteTodo(key) {
    localStorage.removeItem(key);
    RendersTodos();
}

/*==========================
    Adding New Task
==========================*/

let taskInput = document.querySelector(".task-form input");
let addBtn = document.querySelector(".task-form .adding");

taskInput.focus();

addBtn.onclick = () => add()
taskInput.addEventListener("search", () => add())

function add() {
    if (taskInput.value) {
        addTodo(taskInput.value);
        taskInput.value = "";
        taskInput.focus();
    }
}


function addTodo(task) {
    tasks.push([task, 0]);

    updateLocalStorage();
    RendersTodos();
}

/*==========================
    Filter
==========================*/

let allBtn = document.getElementById("all");
let activeBtn = document.getElementById("active");
let completeBtn = document.getElementById("complete");

function showAll() {
    let filterTask = Array.from(taskContainer.children);
    filterTask.forEach(task => {
        task.style.display = "flex";
    });

    allBtn.classList.add("active");
    activeBtn.classList.remove("active");
    completeBtn.classList.remove("active");
}

function showActive() {
    let filterTask = Array.from(taskContainer.children);
    filterTask.forEach(task => {
        if (task.classList.contains("done")) {
            task.style.display = "none";
        } else {
            task.style.display = "flex";
        }
    });

    allBtn.classList.remove("active");
    activeBtn.classList.add("active");
    completeBtn.classList.remove("active");
}

function showComplete() {
    let filterTask = Array.from(taskContainer.children);
    filterTask.forEach(task => {
        if (!task.classList.contains("done")) {
            task.style.display = "none";
        } else {
            task.style.display = "flex";
        }
    });

    allBtn.classList.remove("active");
    activeBtn.classList.remove("active");
    completeBtn.classList.add("active");
}

allBtn.onclick = () => showAll();
activeBtn.onclick = () => showActive();
completeBtn.onclick = () => showComplete();

/*==========================
    Clear Completed Tasks
==========================*/

let clearBtn = document.querySelector(".options .clear");

clearBtn.onclick = () => clearComplete();

function clearComplete() {
    tasks.forEach(task => {
        if (task[1]) {
            localStorage.removeItem(task[0])
        }
    });
    RendersTodos()
}