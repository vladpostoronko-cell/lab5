// Компонент 09. Основная форма: проверка средствами JavaScript.
// Форма validation-css.html не подключает этот файл и не использует JS.
(() => {
    const form = document.getElementById("validation-form");
    const status = document.getElementById("validation-status");

    const namePattern = /^[A-Za-zА-Яа-яЁё]+(?:(?: |-)[A-Za-zА-Яа-яЁё]+)*$/;
    const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

    const fields = [
        {
            input: document.getElementById("js-name"),
            error: document.getElementById("js-name-error"),
            validate(value) {
                if (value.length < 2 || value.length > 50 || !namePattern.test(value)) {
                    return "Введите имя от 2 до 50 букв. Допустимы пробел и дефис между словами.";
                }
                return "";
            }
        },
        {
            input: document.getElementById("js-email"),
            error: document.getElementById("js-email-error"),
            validate(value, input) {
                if (!emailPattern.test(value) || input.validity.typeMismatch) {
                    return "Введите корректный адрес, например name@example.com.";
                }
                return "";
            }
        },
        {
            input: document.getElementById("js-password"),
            error: document.getElementById("js-password-error"),
            validate(value) {
                if (value.length < 8) {
                    return "Пароль должен содержать минимум 8 символов.";
                }
                return "";
            }
        }
    ];

    function checkField(field) {
        const message = field.validate(field.input.value, field.input);
        field.error.textContent = message;
        field.input.setAttribute("aria-invalid", message ? "true" : "false");
        return message === "";
    }

    function clearStatus() {
        status.textContent = "";
        status.className = "status";
    }

    // Проверяем поле после выхода из него и при исправлении введённых данных.
    fields.forEach(field => {
        field.input.addEventListener("blur", () => {
            checkField(field);
        });
        field.input.addEventListener("input", () => {
            clearStatus();
            if (field.input.hasAttribute("aria-invalid")) {
                checkField(field);
            }
        });
    });

    form.addEventListener("submit", event => {
        event.preventDefault();

        // Проверяем каждое поле — в том числе после первой ошибки.
        const results = fields.map(checkField);
        const allValid = results.every(Boolean);

        if (allValid) {
            status.textContent = "Данные прошли проверку JavaScript. Форма заполнена корректно!";
            status.className = "status status--success";
        } else {
            status.textContent = "Исправьте ошибки в форме.";
            status.className = "status status--error";
            fields[results.indexOf(false)].input.focus();
        }
    });
})();
