
function addTodo() {
    const input = document.getElementById("todoInput");
    const value = input.value.trim();

    if (value === "") return;

    const todoList = document.getElementById("todoList");

    const item = document.createElement("div");
    item.className = "todo-item";

    const text = document.createElement("span");
    text.textContent = value;

    const btn = document.createElement("button");
    btn.textContent = "Delete";
    btn.className = "delete-btn";
    btn.onclick = () => {
        todoList.removeChild(item);
    };

    item.appendChild(text);
    item.appendChild(btn);
    todoList.appendChild(item);

    input.value = "";
}
