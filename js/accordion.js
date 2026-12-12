// Компонент 05. Аккордеон, сортировка и перестановка пунктов.
(() => {
    const list = document.getElementById("accordion-list");
    const ascButton = document.getElementById("accordion-asc");
    const descButton = document.getElementById("accordion-desc");
    const status = document.getElementById("accordion-status");

    function getItems() {
        return Array.from(list.children);
    }

    function setOpen(item, opened) {
        const button = item.querySelector(".accordion__toggle");
        const panel = document.getElementById(button.getAttribute("aria-controls"));

        button.setAttribute("aria-expanded", String(opened));
        panel.hidden = !opened;
    }

    function toggleItem(item) {
        const button = item.querySelector(".accordion__toggle");
        const wasOpen = button.getAttribute("aria-expanded") === "true";

        // Открыт не более чем один раздел.
        getItems().forEach(other => setOpen(other, false));
        if (!wasOpen) {
            setOpen(item, true);
        }
    }

    function updateMoveButtons() {
        const items = getItems();

        items.forEach((item, index) => {
            item.querySelector('[data-move="-1"]').disabled = index === 0;
            item.querySelector('[data-move="1"]').disabled = index === items.length - 1;
        });
    }

    function titleOf(item) {
        return item.querySelector(".accordion__toggle").textContent
            .replace("⌄", "")
            .trim();
    }

    function sortItems(direction) {
        const items = getItems();

        items.sort((a, b) => {
            return direction * titleOf(a).localeCompare(titleOf(b), "ru");
        });

        // Перемещаем уже существующие DOM-элементы, сохраняя открытые панели.
        list.append(...items);
        updateMoveButtons();
        status.textContent = direction === 1
            ? "Пункты отсортированы от А до Я."
            : "Пункты отсортированы от Я до А.";
    }

    function moveItem(item, direction) {
        const items = getItems();
        const index = items.indexOf(item);
        const nextIndex = index + direction;

        if (nextIndex < 0 || nextIndex >= items.length) return;

        // Меняем местами текущий и соседний пункты.
        [items[index], items[nextIndex]] = [items[nextIndex], items[index]];
        list.append(...items);
        updateMoveButtons();
        status.textContent = "Пункт «" + titleOf(item) + "» перемещён.";
    }

    getItems().forEach(item => {
        const toggle = item.querySelector(".accordion__toggle");
        toggle.addEventListener("click", () => toggleItem(item));

        item.querySelectorAll("[data-move]").forEach(button => {
            button.addEventListener("click", () => {
                moveItem(item, Number(button.dataset.move));
            });
        });
    });

    ascButton.addEventListener("click", () => sortItems(1));
    descButton.addEventListener("click", () => sortItems(-1));

    updateMoveButtons();
})();
