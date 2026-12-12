// Компонент 13. Прогресс-бар.
(() => {
    const track = document.getElementById("progress-track");
    const fill = document.getElementById("progress-fill");
    const valueLabel = document.getElementById("progress-value");
    const minus = document.getElementById("progress-minus");
    const plus = document.getElementById("progress-plus");
    const reset = document.getElementById("progress-reset");
    const status = document.getElementById("progress-status");

    let progress = 0;

    function render() {
        fill.style.width = progress + "%";
        valueLabel.textContent = progress + "%";
        track.setAttribute("aria-valuenow", String(progress));

        minus.disabled = progress === 0;
        reset.disabled = progress === 0;
        plus.disabled = progress === 100;

        if (progress === 100) {
            status.textContent = "Выполнение завершено!";
            status.className = "status status--success";
        } else {
            status.textContent = progress === 0 ? "Начало выполнения." : "Выполнение продолжается.";
            status.className = "status";
        }
    }

    function changeProgress(delta) {
        progress = Math.min(100, Math.max(0, progress + delta));
        render();
    }

    minus.addEventListener("click", () => changeProgress(-10));
    plus.addEventListener("click", () => changeProgress(10));

    reset.addEventListener("click", () => {
        progress = 0;
        render();
    });

    render();
})();
