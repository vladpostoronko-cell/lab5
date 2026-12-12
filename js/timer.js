// Компонент 03. Таймер обратного отсчёта.
(() => {
    const durationInput = document.getElementById("timer-seconds");
    const display = document.getElementById("timer-display");
    const startButton = document.getElementById("timer-start");
    const pauseButton = document.getElementById("timer-pause");
    const resetButton = document.getElementById("timer-reset");
    const status = document.getElementById("timer-status");

    let remaining = Number(durationInput.value) * 1000;
    let deadline = 0;
    let interval = null;

    // Проверка введённого количества секунд.
    function getDuration() {
        const seconds = Number(durationInput.value);

        if (!Number.isInteger(seconds) || seconds < 1 || seconds > 359999) {
            status.textContent = "Введите целое число секунд от 1 до 359999.";
            status.className = "status status--error";
            durationInput.setAttribute("aria-invalid", "true");
            return null;
        }

        durationInput.removeAttribute("aria-invalid");
        return seconds * 1000;
    }

    function setStatus(message, extraClass = "") {
        status.textContent = message;
        status.className = "status" + (extraClass ? " " + extraClass : "");
    }

    // Используем абсолютное время окончания, чтобы отсчёт не отставал.
    function renderTime() {
        const seconds = Math.ceil(remaining / 1000);
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor(seconds / 60) % 60;
        const rest = seconds % 60;
        const pad = number => String(number).padStart(2, "0");

        display.textContent = hours > 0
            ? pad(hours) + ":" + pad(minutes) + ":" + pad(rest)
            : pad(minutes) + ":" + pad(rest);
    }

    function updateButtons() {
        const running = interval !== null;
        startButton.disabled = running;
        pauseButton.disabled = !running;
        durationInput.disabled = running;
    }

    function stopInterval() {
        if (interval !== null) {
            clearInterval(interval);
            interval = null;
        }
    }

    function tick() {
        remaining = Math.max(0, deadline - Date.now());
        renderTime();

        if (remaining === 0) {
            stopInterval();
            updateButtons();
            setStatus("Время вышло!", "status--success");
        }
    }

    function start() {
        if (interval !== null) return;

        const duration = getDuration();
        if (duration === null) return;

        // После завершения начинаем новый отсчёт. После паузы продолжаем.
        if (remaining === 0) remaining = duration;

        deadline = Date.now() + remaining;
        interval = setInterval(tick, 100);
        updateButtons();
        setStatus("Идёт обратный отсчёт.");
        tick();
    }

    function pause() {
        if (interval === null) return;

        tick();
        if (remaining > 0) {
            stopInterval();
            updateButtons();
            setStatus("Отсчёт приостановлен.");
        }
    }

    function reset() {
        stopInterval();
        updateButtons();

        const duration = getDuration();
        if (duration === null) return;

        remaining = duration;
        renderTime();
        setStatus("Готов к запуску.");
    }

    startButton.addEventListener("click", start);
    pauseButton.addEventListener("click", pause);
    resetButton.addEventListener("click", reset);

    // Новое значение длительности начинает новый отсчёт после нажатия «Старт».
    durationInput.addEventListener("input", reset);

    renderTime();
    updateButtons();
})();
