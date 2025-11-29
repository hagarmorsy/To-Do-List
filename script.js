let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const stats = document.getElementById("stats");
const searchInput = document.getElementById("searchInput");

function displayTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(t =>
        t.text.toLowerCase().includes(searchInput.value.toLowerCase())
    );

    filteredTasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = "task";

        const textSpan = document.createElement("span");
        textSpan.textContent = task.text;

        if (task.completed) {
            textSpan.classList.add("completed");
        }

        const btnBox = document.createElement("div");
        btnBox.className = "buttons";

        // complete
        const completeBtn = document.createElement("button");
        completeBtn.innerHTML = "✔";
        completeBtn.onclick = () => completeTask(index);
        //Update
        const editBtn = document.createElement("button");
        editBtn.innerHTML = "✏️";
        editBtn.onclick = () => makeEditable(index);

        // delete
        const deleteBtn = document.createElement("button");
        deleteBtn.innerHTML = "🗑️";
        deleteBtn.onclick = () => deleteTask(index);

        btnBox.appendChild(completeBtn);
        btnBox.appendChild(editBtn);
        btnBox.appendChild(deleteBtn);

        li.appendChild(textSpan);
        li.appendChild(btnBox);

        taskList.appendChild(li);
    });

    updateStats();
}

function addTask() {
    const text = taskInput.value;
    if (!text) return alert("Please write a task.");

    tasks.push({ text, completed: false });

    save();
    displayTasks();
    taskInput.value = "";
}

function completeTask(index) {
    tasks[index].completed = !tasks[index].completed;
    save();
    displayTasks();
}

function makeEditable(index) {
    const li = taskList.children[index];
    const textSpan = li.querySelector("span");

    const input = document.createElement("input");
    input.value = textSpan.textContent;

    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            tasks[index].text = input.value;
            save();
            displayTasks();
        }
    });
 
    li.replaceChild(input, textSpan);

    input.focus();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    save();
    displayTasks();
}

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    stats.textContent = `${completed} out of ${total} tasks completed.`;
}

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

addBtn.onclick = addTask;
taskInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});
searchInput.oninput = displayTasks;

displayTasks();