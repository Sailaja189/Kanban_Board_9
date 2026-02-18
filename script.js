let dragged;
function addTask(id) {
    let text = prompt("Enter task:");
    if (!text) return;
    let priority = prompt("Priority: high / medium / low");
    if (!priority) priority = "low";
    let task = document.createElement("div");
    task.className = "task " + priority.toLowerCase();
    task.draggable = true;
    task.innerHTML = text +
        " <button onclick='this.parentElement.remove()'>X</button>";
    task.ondragstart = function () {
        dragged = task;
    };
    document.getElementById(id).appendChild(task);
}
document.querySelectorAll(".task-list").forEach(function (list) {
    list.ondragover = function (e) {
        e.preventDefault();
    };
    list.ondrop = function () {
        if (dragged) {
            this.appendChild(dragged);
        }
    };
});