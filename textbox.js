// Add task when button is clicked
function addTask() {
    const input = document.getElementById('taskInput');
    const taskText = input.value.trim();

    if (taskText === '') {
        alert('Please enter a task!');
        return;
    }

    // Create list item
    const li = document.createElement('li');

    // Task text
    const span = document.createElement('span');
    span.textContent = taskText;

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';
    deleteBtn.onclick = function() {
        li.remove();
    };

    li.appendChild(span);
    li.appendChild(deleteBtn);
    document.getElementById('taskList').appendChild(li);

    // Clear input
    input.value = '';
    input.focus();
}

// Add task on Enter key press
document.getElementById('taskInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Clear all tasks
function clearAll() {
    const taskList = document.getElementById('taskList');
    if (taskList.children.length === 0) {
        alert('No tasks to clear!');
        return;
    }
    taskList.innerHTML = '';
}