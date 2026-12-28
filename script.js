
"use strict";

/* =====================================
   USTATOP — OHANGARAN
   Version 1.1
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.getElementById("searchBtn");
    const resetSearch = document.getElementById("resetSearch");

    const masterGrid = document.getElementById("masterGrid");
    const resultsCount = document.getElementById("resultsCount");
    const emptyState = document.getElementById("emptyState");

    const menuBtn = document.getElementById("menuBtn");
    const mainNav = document.getElementById("mainNav");

    const loginBtn = document.getElementById("loginBtn");
    const languageBtn = document.getElementById("languageBtn");
    const joinBtn = document.getElementById("joinBtn");

    const toast = document.getElementById("toast");

    let activeCategory = "all";
    let toastTimer;

    const categories = [
        "Электрика",
        "Сантехника",
        "Ремонт",
        "Строительство",
        "Авто",
        "Уборка"
    ];

    /* =====================================
       NOTIFICATION
    ===================================== */

    function showToast(message) {
        if (!toast) {
            alert(message);
            return;
        }

        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 3500);
    }

    /* =====================================
       MASTER FILTER
    ===================================== */

    function filterMasters() {
        if (!masterGrid) return;

        const cards = [
            ...masterGrid.querySelectorAll(".master-card")
        ];

        const query = searchInput
            ? searchInput.value.trim().toLowerCase()
            : "";

        let visibleCount = 0;

        cards.forEach(card => {
            const category = (
                card.dataset.category || ""
            ).toLowerCase();

            const content = card.textContent.toLowerCase();

            const matchesCategory =
                activeCategory === "all" ||
                category === activeCategory.toLowerCase();

            const matchesSearch =
                !query || content.includes(query);

            const visible =
                matchesCategory && matchesSearch;

            card.hidden = !visible;

            if (visible) visibleCount++;
        });

        if (resultsCount) {
            resultsCount.textContent =
                `Найдено профилей: ${visibleCount}`;
        }

        if (emptyState) {
            emptyState.hidden = visibleCount !== 0;
        }
    }

    /* =====================================
       SEARCH
    ===================================== */

    function performSearch() {
        activeCategory = "all";

        document.querySelectorAll(".category-card")
            .forEach(button => {
                button.classList.remove("selected");
            });

        filterMasters();

        document.getElementById("masters")
            ?.scrollIntoView({ behavior: "smooth" });
    }

    searchBtn?.addEventListener("click", performSearch);

    searchInput?.addEventListener("keydown", event => {
        if (event.key === "Enter") performSearch();
    });

    searchInput?.addEventListener("input", () => {
        if (!searchInput.value.trim()) filterMasters();
    });

    /* =====================================
       CATEGORY BUTTONS
    ===================================== */

    document.querySelectorAll(".category-card")
        .forEach(button => {
            button.addEventListener("click", () => {
                activeCategory =
                    button.dataset.category || "all";

                document.querySelectorAll(".category-card")
                    .forEach(item => {
                        item.classList.remove("selected");
                    });

                button.classList.add("selected");

                if (searchInput) searchInput.value = "";

                filterMasters();

                document.getElementById("masters")
                    ?.scrollIntoView({ behavior: "smooth" });
            });
        });

    /* =====================================
       RESET FILTER
    ===================================== */

    resetSearch?.addEventListener("click", () => {
        activeCategory = "all";

        if (searchInput) searchInput.value = "";

        document.querySelectorAll(".category-card")
            .forEach(button => {
                button.classList.remove("selected");
            });

        filterMasters();
        showToast("Фильтры сброшены");
    });

    /* =====================================
       MASTER DETAILS
    ===================================== */

    document.querySelectorAll("[data-contact]")
        .forEach(button => {
            button.addEventListener("click", () => {
                showToast(
                    "Это демонстрационный профиль. Реальные анкеты появятся после проверки заявок."
                );
            });
        });

    /* =====================================
       REGISTRATION MODAL
    ===================================== */

    function createRegistrationModal() {

        if (document.getElementById("ustaRegistrationModal")) {
            return;
        }

        const modal = document.createElement("div");

        modal.id = "ustaRegistrationModal";

        modal.style.cssText = `
            position:fixed;
            inset:0;
            z-index:9999;
            background:rgba(3,10,22,.86);
            display:none;
            align-items:center;
            justify-content:center;
            padding:18px;
            overflow-y:auto;
        `;

        modal.innerHTML = `
            <div style="
                width:100%;
                max-width:520px;
                background:#101d31;
                color:#fff;
                border:1px solid #263d5d;
                border-radius:18px;
                padding:26px;
                position:relative;
                box-shadow:0 20px 70px rgba(0,0,0,.45);
                margin:auto;
            ">

                <button id="ustaCloseModal"
                    type="button"
                    aria-label="Закрыть"
                    style="
                        position:absolute;
                        right:17px;
                        top:14px;
                        border:0;
                        background:transparent;
                        color:#fff;
                        font-size:26px;
                        cursor:pointer;
                    ">×</button>

                <span style="
                    color:#49a5ff;
                    font-size:12px;
                    letter-spacing:2px;
                ">USTATOP COMMUNITY</span>

                <h2 style="margin:10px 0 6px;">
                    Стать мастером
                </h2>

                <p style="
                    color:#aabbd1;
                    font-size:14px;
                    margin-bottom:22px;
                ">
                    Заполни анкету. После проверки заявка
                    может быть опубликована в каталоге.
                </p>

                <form id="ustaRegistrationForm">

                    <label style="display:block;margin-bottom:6px;">
                        Имя и фамилия
                    </label>

                    <input name="full_name"
                        required
                        maxlength="100"
                        autocomplete="name"
                        placeholder="Например: Али Вaliев"
                        style="${inputStyle()}">

                    <label style="display:block;margin:14px 0 6px;">
                        Номер телефона
                    </label>

                    <input name="phone"
                        type="tel"
                        required
                        maxlength="25"
                        autocomplete="tel"
                        placeholder="+998 90 123 45 67"
                        style="${inputStyle()}">

                    <label style="display:block;margin:14px 0 6px;">
                        Категория услуг
                    </label>

                    <select name="category"
                        required
                        style="${inputStyle()}">

                        <option value="">Выбери категорию</option>
                        ${categories.map(category =>
                            `<option value="${category}">${category}</option>`
                        ).join("")}

                    </select>

                    <label style="display:block;margin:14px 0 6px;">
                        Опыт работы (лет)
                    </label>

                    <input name="experience"
                        type="number"
                        min="0"
                        max="60"
                        value="0"
                        required
                        style="${inputStyle()}">

                    <label style="display:block;margin:14px 0 6px;">
                        Описание услуг
                    </label>

                    <textarea name="description"
                        required
                        minlength="10"
                        maxlength="1000"
                        rows="4"
                        placeholder="Расскажи, какие услуги оказываешь..."
                        style="${inputStyle()}resize:vertical;"></textarea>

                    <label style="
                        display:flex;
                        gap:10px;
                        align-items:flex-start;
                        margin:16px 0;
                        color:#bdcce0;
                        font-size:13px;
                    ">
                        <input type="checkbox"
                            name="adult_confirmation"
                            required
                            style="margin-top:3px;">

                        <span>
                            Мне исполнилось 18 лет. Я согласен
                            на обработку указанных данных и
                            публикацию контактного номера
                            только после отдельного подтверждения.
                        </span>
                    </label>

                    <button id="ustaSubmitButton"
                        type="submit"
                        style="
                            width:100%;
                            padding:14px;
                            border:0;
                            border-radius:10px;
                            background:#3986ff;
                            color:white;
                            font-size:15px;
                            font-weight:700;
                            cursor:pointer;
                        ">
                        Отправить заявку
                    </button>

                    <p id="ustaFormMessage"
                        role="status"
                        style="
                            margin-top:14px;
                            font-size:13px;
                            color:#aabbd1;
                        "></p>

                </form>
            </div>
        `;

        document.body.appendChild(modal);

        document.getElementById("ustaCloseModal")
            .addEventListener("click", closeRegistrationModal);

        modal.addEventListener("click", event => {
            if (event.target === modal) {
                closeRegistrationModal();
            }
        });

        document.getElementById("ustaRegistrationForm")
            .addEventListener("submit", submitRegistration);
    }

    function inputStyle() {
        return `
            display:block;
            width:100%;
            box-sizing:border-box;
            padding:12px;
            border:1px solid #344b69;
            border-radius:9px;
            background:#0b1424;
            color:#fff;
            font-size:14px;
            outline:none;
        `;
    }

    function openRegistrationModal() {
        createRegistrationModal();

        const modal =
            document.getElementById("ustaRegistrationModal");

        modal.style.display = "flex";
        document.body.style.overflow = "hidden";
    }

    function closeRegistrationModal() {
        const modal =
            document.getElementById("ustaRegistrationModal");

        if (modal) modal.style.display = "none";

        document.body.style.overflow = "";
    }

    /* =====================================
       SUBMIT REGISTRATION
    ===================================== */

    async function submitRegistration(event) {
        event.preventDefault();

        const form = event.currentTarget;
        const message =
            document.getElementById("ustaFormMessage");

        const submitButton =
            document.getElementById("ustaSubmitButton");

        const client = window.supabaseClient;

        if (!client) {
            message.textContent =
                "Ошибка: Supabase не подключён.";

            message.style.color = "#ff7777";
            return;
        }

        const formData = new FormData(form);

        const fullName =
            String(formData.get("full_name") || "").trim();

        const phone =
            String(formData.get("phone") || "").trim();

        const category =
            String(formData.get("category") || "");

        const description =
            String(formData.get("description") || "").trim();

        const experience =
            Number(formData.get("experience"));

        const adultConfirmed =
            formData.get("adult_confirmation") === "on";

        if (!adultConfirmed) {
            message.textContent =
                "Подтверди возраст и согласие.";

            return;
        }

        if (!categories.includes(category)) {
            message.textContent =
                "Выбери правильную категорию.";

            return;
        }

        if (
            fullName.length < 2 ||
            phone.length < 7 ||
            description.length < 10 ||
            !Number.isInteger(experience) ||
            experience < 0 ||
            experience > 60
        ) {
            message.textContent =
                "Проверь правильность заполнения полей.";

            return;
        }

        const phoneDigits = phone.replace(/\D/g, "");

        if (phoneDigits.length < 9 || phoneDigits.length > 15) {
            message.textContent =
                "Проверь номер телефона.";

            return;
        }

        const application = {
            full_name: fullName,
            phone: phone,
            city: "Ахангаран",
            category: category,
            description: description,
            experience: experience,
            status: "pending"
        };

        submitButton.disabled = true;
        submitButton.textContent = "Отправка...";

        message.textContent = "Отправляем заявку...";
        message.style.color = "#aabbd1";

        try {
            const { error } = await client
                .from("master_applications")
                .insert([application]);

            if (error) throw error;

            message.textContent =
                "Заявка успешно отправлена! Она ожидает проверки.";

            message.style.color = "#64dfaa";

            form.reset();

            submitButton.textContent = "Отправлено";

            setTimeout(() => {
                closeRegistrationModal();
                submitButton.disabled = false;
                submitButton.textContent = "Отправить заявку";
            }, 2200);

        } catch (error) {
            console.error(
                "USTATOP registration error:",
                error.message
            );

            message.textContent =
                "Не удалось отправить заявку. Возможно, ещё не настроено разрешение на запись в базе данных.";

            message.style.color = "#ff7777";

            submitButton.disabled = false;
            submitButton.textContent = "Повторить отправку";
        }
    }

    /* =====================================
       LOGIN
    ===================================== */

    loginBtn?.addEventListener("click", () => {
        showToast(
            "Вход в аккаунт добавим отдельным обновлением."
        );
    });

    /* =====================================
       BECOME A MASTER
    ===================================== */

    joinBtn?.addEventListener("click", openRegistrationModal);

    /* =====================================
       LANGUAGE BUTTON
    ===================================== */

    languageBtn?.addEventListener("click", () => {
        showToast(
            "Узбекская версия интерфейса появится позже."
        );
    });

    /* =====================================
       MOBILE MENU
    ===================================== */

    if (menuBtn && mainNav) {
        menuBtn.addEventListener("click", () => {
            const isOpen =
                mainNav.classList.toggle("open");

            menuBtn.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuBtn.textContent = isOpen ? "✕" : "☰";
        });

        mainNav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                mainNav.classList.remove("open");

                menuBtn.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuBtn.textContent = "☰";
            });
        });
    }

    /* =====================================
       INITIALIZATION
    ===================================== */

    filterMasters();

    console.log(
        "%c USTATOP v1.1 ",
        "background:#3986ff;color:white;font-size:16px;font-weight:bold;padding:8px;"
    );

    console.log("USTATOP initialized successfully.");

});

/* END USTATOP */
