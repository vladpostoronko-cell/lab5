// Компонент 10. Список задач.
(() => {
    const form = document.getElementById("todo-form");
    const input = document.getElementById("todo-input");
    const list = document.getElementById("todo-list");
    const empty = document.getElementById("todo-empty");
    const status = document.getElementById("todo-status");

    const tasks = [];
    let nextId = 1;

    function updateSummary() {
        empty.hidden = tasks.length > 0;

        if (tasks.length === 0) {
            status.textContent = "";
        } else {
            const done = tasks.filter(task => task.done).length;
            status.textContent = "Выполнено: " + done + " из " + tasks.length + ".";
        }

        status.className = "status";
    }

    function renderTasks() {
        list.replaceChildren();

        tasks.forEach(task => {
            const item = document.createElement("li");
            item.className = "todo__item";
            item.classList.toggle("todo__item--done", task.done);

            const label = document.createElement("label");
            label.className = "todo__label";

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = task.done;

            const text = document.createElement("span");
            text.className = "todo__text";
            // textContent выводит пользовательский текст безопасно, без интерпретации HTML.
            text.textContent = task.text;

            checkbox.addEventListener("change", () => {
                task.done = checkbox.checked;
                item.classList.toggle("todo__item--done", task.done);
                updateSummary();
            });

            const removeButton = document.createElement("button");
            removeButton.type = "button";
            removeButton.className = "todo__remove";
            removeButton.textContent = "Удалить";
            removeButton.setAttribute("aria-label", "Удалить задачу: " + task.text);

            removeButton.addEventListener("click", () => {
                const index = tasks.findIndex(other => other.id === task.id);
                if (index !== -1) tasks.splice(index, 1);
                renderTasks();
                input.focus();
            });

            label.append(checkbox, text);
            item.append(label, removeButton);
            list.append(item);
        });

        updateSummary();
    }

    form.addEventListener("submit", event => {
        event.preventDefault();

        const text = input.value.trim();

        if (text.length === 0 || text.length > 120) {
            status.textContent = "Введите задачу длиной от 1 до 120 символов.";
            status.className = "status status--error";
            input.focus();
            return;
        }

        tasks.push({
            id: nextId++,
            text: text,
            done: false
        });

        input.value = "";
        renderTasks();
        input.focus();
    });

    renderTasks();
})();
