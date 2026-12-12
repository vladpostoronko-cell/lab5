// Компонент 18. Переключатель размера шрифта.
(() => {
    const preview = document.getElementById("font-preview");
    const status = document.getElementById("font-status");
    const buttons = document.querySelectorAll(".font-size__button");

    function setFontSize(size) {
        preview.style.fontSize = size + "px";
        status.textContent = "Текущий размер: " + size + " px.";

        buttons.forEach(button => {
            const selected = Number(button.dataset.size) === size;
            button.setAttribute("aria-pressed", String(selected));
        });
    }

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            setFontSize(Number(button.dataset.size));
        });
    });

    setFontSize(18);
})();
