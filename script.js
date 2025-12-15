let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let editId = null;

const addBtn = document.getElementById('addTaskBtn');
addBtn.addEventListener('click', addTask);

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function addTask() {
    const title = document.getElementById('title').value.trim();
    const description = document.getElementById('description').value.trim();
    const dueDate = document.getElementById('dueDate').value;
    const priority = document.getElementById('priority').value;

    if (!title || !dueDate) {
        alert('Task title and due date are required');
        return;
    }

    if (editId) {
        const task = tasks.find(t => t.id === editId);
        task.title = title;
        task.description = description;
        task.dueDate = dueDate;
        task.priority = priority;
        editId = null;
    } else {
        tasks.push({
            id: Date.now(),
            title,
            description,
            dueDate,
            priority
        });
    }

    clearForm();
    saveTasks();
    displayTasks();
}

function displayTasks() {
    const list = document.getElementById('taskList');
    list.innerHTML = '';

    const filter = document.getElementById('filterPriority').value;
    const search = document.getElementById('search').value.toLowerCase();

    tasks
        .filter(task => filter === 'all' || task.priority === filter)
        .filter(task => task.title.toLowerCase().includes(search))
        .forEach(task => {
            const div = document.createElement('div');
            div.className = 'task';
            div.innerHTML = `
          <div class=\"task-details\">
            <h4>${task.title}</h4>
            <p>${task.description || ''}</p>
            <small>Due: ${task.dueDate}</small><br />
            <span class=\"priority ${task.priority}\">${task.priority}</span>
          </div>
          <div class=\"actions\">
            <button onclick=\"editTask(${task.id})\">Edit</button>
            <button class=\"delete\" onclick=\"deleteTask(${task.id})\">Delete</button>
          </div>
        `;
            list.appendChild(div);
        });
}

function editTask(id) {
    const task = tasks.find(t => t.id === id);
    document.getElementById('title').value = task.title;
    document.getElementById('description').value = task.description;
    document.getElementById('dueDate').value = task.dueDate;
    document.getElementById('priority').value = task.priority;
    editId = id;
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    displayTasks();
}

function clearForm() {
    document.getElementById('title').value = '';
    document.getElementById('description').value = '';
    document.getElementById('dueDate').value = '';
    document.getElementById('priority').value = '';
}

displayTasks();