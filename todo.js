userName = localStorage.getItem('name');
document.getElementById("userName").innerHTML = userName;

let taskIn = document.getElementById('todo-task');
addBtn = document.getElementById('add-task');
taskList = document.getElementById('task-list');
alertTag = document.getElementById('alert-tag');
closeBtn = document.querySelector('.close-btn');
addBtnMobile = document.getElementById('add-task-mobile');


let tasks = JSON.parse(localStorage.getItem("Tasks")) || [];

const displayTask= (taskText) => {
    let taskBox = document.createElement("div");
    taskBox.classList.add("taskItem");
    taskBox.innerHTML = `${taskText} <button class = "delete">X</button>`;
    taskList.appendChild(taskBox);

    taskBox.querySelector('.delete').addEventListener('click', () => {
        taskBox.remove();
    
        tasks = tasks.filter(t => t != taskText);
        localStorage.setItem('Tasks', JSON.stringify(tasks));
    });
}

tasks.forEach(taskText => {
    displayTask(taskText);
});

addBtnMobile.addEventListener('click', (e) => {

    e.preventDefault();


    let taskText = taskIn.value;

    if(taskText.trim()  === "") {
        
        alertTag.classList.remove('hide');
        alertTag.classList.add('show');
        setTimeout(() => {
            alertTag.classList.remove('show');
            alertTag.classList.add('hide');
        }, 4000);
        return;
    }

    alertTag.classList.remove('show');
    alertTag.classList.add('hide');

    displayTask(taskText);

    tasks.push(taskText);
    localStorage.setItem("Tasks", JSON.stringify(tasks));

    taskIn.value = "";

});


addBtn.addEventListener('click', (e) => {

    e.preventDefault();


    let taskText = taskIn.value;

    if(taskText.trim()  === "") {
        
        alertTag.classList.remove('hide');
        alertTag.classList.add('show');
        setTimeout(() => {
            alertTag.classList.remove('show');
            alertTag.classList.add('hide');
        }, 4000);
        return;
    }

    alertTag.classList.remove('show');
    alertTag.classList.add('hide');

    displayTask(taskText);

    tasks.push(taskText);
    localStorage.setItem("Tasks", JSON.stringify(tasks));

    taskIn.value = "";

});

closeBtn.addEventListener('click', () => {
        alertTag.classList.remove('show');
        alertTag.classList.add('hide');
}); 