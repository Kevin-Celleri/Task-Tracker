// script.js
// Section 1: TODOs
// TODO: Register submissions from the user on the form.
// TODO: Determine the value of the data submitted and add it to a JavaScript array calle
// TODO: Call the render function to update the table with the new tasks.

// script.js
// Section 2: App State Variables
let tasks = [];

const taskForm = document.getElementById("taskForm")
const taskTable = document.getElementById("taskTable")

// Function to handle form submissions
function handleSubmission(event) {
    event.preventDefault(); // this function stops our form from reloading the page
    // TODO: Get form input values
    const taskName = document.getElementById('taskName').value
    const taskDescription = document.getElementById('taskDescription').value
    const taskDeadline = document.getElementById('taskDeadline').value

    // TODO: Validate input fields
    if(taskName == "" && taskDeadline == ""){
        alert('Task name and deadline are required')
    } 
    // TODO: Update the tasks array
    tasks.push({ name: taskName, description: taskDescription, deadline: taskDeadline, completed: false})
    render();
}

// Function to render tasks in the table
function render() {
    // TODO: Use array methods to create a new table row of data for each item in the arr
    taskTable.innerHTML = tasks.map((task, index) => `
        <tr class="${task.completed ? 'completed' : ''}">
        <td>${task.name}</td>
        <td>${task.description}</td>
        <td>${task.deadline}</td>
        <td><button onclick="markTaskComplete(${index})">Complete</button></td>
        <td><button onclick="removeTask(${index})">Remove</button></td>
        </tr>
        `).join('');
}

function removeTask(index) {
    tasks.splice(index, 1);
    render();
}

function markTaskComplete(index) {
    tasks[index].completed = true;
    render();
}

// Function to initialize the table
function init() {
    taskTable.innerHTML = ''; // Clear the table
    tasks = []; // Reset the tasks array
    render(); // Call the render function
}

taskForm.addEventListener('submit', handleSubmission);
init();