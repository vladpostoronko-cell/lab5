// Компонент 20. Анимация при наведении.
(() => {
    const card = document.getElementById("hover-card");
    const label = document.getElementById("hover-label");
    const status = document.getElementById("hover-status");

    let hovered = false;
    let focused = false;

    function updateAnimation() {
        const active = hovered || focused;

        // JS меняет класс, CSS плавно изменяет положение, цвет и форму.
        card.classList.toggle("hover__card--active", active);
        label.textContent = active ? "Анимация активна" : "Наведи на меня";
        status.textContent = active ? "Карточка активирована." : "Наведите курсор.";
    }

    card.addEventListener("mouseenter", () => {
        hovered = true;
        updateAnimation();
    });

    card.addEventListener("mouseleave", () => {
        hovered = false;
        updateAnimation();
    });

    // Поддержка клавиатуры: переход на карточку клавишей Tab.
    card.addEventListener("focus", () => {
        focused = true;
        updateAnimation();
    });

    card.addEventListener("blur", () => {
        focused = false;
        updateAnimation();
    });

    updateAnimation();
})();
