"use strict";

/* =====================================
   USTATOP — OHANGARAN
   VERSION 1.5
   MASTER DETAILS + REVIEWS
===================================== */

document.addEventListener("DOMContentLoaded", async () => {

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

    const client = window.supabaseClient;

    let activeCategory = "all";
    let toastTimer;
    let allMasters = [];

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
       NORMALIZE
    ===================================== */

    function normalize(value) {
        return String(value || "").trim().toLowerCase();
    }

    /* =====================================
       DATE FORMAT
    ===================================== */

    function formatReviewDate(value) {

        if (!value) return "";

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) {
            return "";
        }

        return date.toLocaleDateString("ru-RU", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    }

    /* =====================================
       CREATE ELEMENT
    ===================================== */

    function createElement(tag, text, styles) {

        const element = document.createElement(tag);

        if (text !== undefined && text !== null) {
            element.textContent = text;
        }

        if (styles) {
            element.style.cssText = styles;
        }

        return element;
    }

    /* =====================================
       MODAL STYLES
    ===================================== */

    function createDetailsModal() {

        if (document.getElementById("ustaDetailsModal")) {
            return;
        }

        const modal = document.createElement("div");

        modal.id = "ustaDetailsModal";

        modal.style.cssText = `
            position:fixed;
            inset:0;
            z-index:10000;
            display:none;
            align-items:center;
            justify-content:center;
            padding:18px;
            background:rgba(3,10,22,.88);
            overflow-y:auto;
            backdrop-filter:blur(7px);
        `;

        modal.innerHTML = `
            <div id="ustaDetailsContent" style="
                width:100%;
                max-width:500px;
                box-sizing:border-box;
                background:#101d31;
                border:1px solid #263d5d;
                border-radius:20px;
                padding:26px;
                color:#e8f1ff;
                position:relative;
                margin:auto;
                box-shadow:0 20px 70px rgba(0,0,0,.5);
                max-height:90vh;
                overflow-y:auto;
            ">

                <button id="ustaDetailsClose"
                    type="button"
                    aria-label="Закрыть"
                    style="
                        position:absolute;
                        top:13px;
                        right:16px;
                        border:0;
                        background:transparent;
                        color:#fff;
                        font-size:28px;
                        cursor:pointer;
                    ">×</button>

                <div id="ustaDetailsAvatar" style="
                    width:68px;
                    height:68px;
                    display:flex;
                    align-items:center;
                    justify-content:center;
                    border-radius:18px;
                    background:linear-gradient(135deg,#3986ff,#16b9df);
                    color:white;
                    font-size:29px;
                    font-weight:800;
                    margin-bottom:16px;
                ">М</div>

                <div style="
                    color:#42c99a;
                    font-size:12px;
                    margin-bottom:8px;
                ">✓ ПРОВЕРЕННЫЙ МАСТЕР</div>

                <h2 id="ustaDetailsName" style="
                    margin:0 35px 12px 0;
                    font-size:23px;
                    overflow-wrap:anywhere;
                "></h2>

                <div id="ustaDetailsCategory" style="
                    display:inline-block;
                    padding:7px 13px;
                    border-radius:20px;
                    background:rgba(57,134,255,.13);
                    color:#69aaff;
                    font-size:13px;
                    margin-bottom:18px;
                "></div>

                <div style="
                    display:grid;
                    grid-template-columns:1fr 1fr;
                    gap:12px;
                    margin-bottom:20px;
                ">

                    <div style="
                        background:#0b1729;
                        border:1px solid #24364f;
                        border-radius:12px;
                        padding:13px;
                    ">
                        <div style="color:#91a8c4;font-size:12px;">
                            Город
                        </div>
                        <div id="ustaDetailsCity"
                            style="margin-top:7px;font-weight:700;">
                        </div>
                    </div>

                    <div style="
                        background:#0b1729;
                        border:1px solid #24364f;
                        border-radius:12px;
                        padding:13px;
                    ">
                        <div style="color:#91a8c4;font-size:12px;">
                            Опыт работы
                        </div>
                        <div id="ustaDetailsExperience"
                            style="margin-top:7px;font-weight:700;">
                        </div>
                    </div>

                </div>

                <h3 style="
                    font-size:15px;
                    margin-bottom:9px;
                ">О мастере</h3>

                <p id="ustaDetailsDescription" style="
                    color:#aabbd1;
                    font-size:14px;
                    line-height:1.7;
                    overflow-wrap:anywhere;
                    white-space:pre-wrap;
                    margin:0 0 20px;
                "></p>

                <div id="ustaDetailsContactArea"></div>

                <div id="ustaReviewsArea" style="
                    margin-top:26px;
                    padding-top:22px;
                    border-top:1px solid #263d5d;
                "></div>

            </div>
        `;

        document.body.appendChild(modal);

        document.getElementById("ustaDetailsClose")
            .addEventListener("click", closeDetailsModal);

        modal.addEventListener("click", event => {

            if (event.target === modal) {
                closeDetailsModal();
            }

        });
    }

    /* =====================================
       OPEN MASTER DETAILS
    ===================================== */

    function openDetailsModal(master) {

        createDetailsModal();

        const modal =
            document.getElementById("ustaDetailsModal");

        document.getElementById("ustaDetailsAvatar")
            .textContent =
                String(master.full_name || "М")
                    .trim()
                    .charAt(0)
                    .toUpperCase();

        document.getElementById("ustaDetailsName")
            .textContent =
                master.full_name || "Мастер";

        document.getElementById("ustaDetailsCategory")
            .textContent =
                master.category || "Услуги";

        document.getElementById("ustaDetailsCity")
            .textContent =
                master.city || "Ахангаран";

        document.getElementById("ustaDetailsExperience")
            .textContent =
                (Number(master.experience) || 0) + " лет";

        document.getElementById("ustaDetailsDescription")
            .textContent =
                master.description || "Описание пока не добавлено.";

        const contactArea =
            document.getElementById("ustaDetailsContactArea");

        contactArea.replaceChildren();

        const phone = String(master.phone || "").trim();

        if (phone) {

            const phoneLabel = createElement(
                "p",
                "Телефон мастера",
                "color:#91a8c4;font-size:13px;margin-bottom:8px;"
            );

            const phoneText = createElement(
                "div",
                phone,
                "font-size:17px;font-weight:700;margin-bottom:14px;overflow-wrap:anywhere;"
            );

            const callButton = createElement(
                "a",
                "Позвонить мастеру",
                `
                    display:block;
                    box-sizing:border-box;
                    width:100%;
                    padding:14px;
                    text-align:center;
                    text-decoration:none;
                    border-radius:10px;
                    background:#16865d;
                    color:white;
                    font-weight:700;
                `
            );

            callButton.href =
                "tel:" + phone.replace(/[^\d+]/g, "");

            contactArea.append(
                phoneLabel,
                phoneText,
                callButton
            );

        } else {

            const noPhone = createElement(
                "p",
                "Номер телефона пока не опубликован.",
                "color:#aabbd1;"
            );

            contactArea.appendChild(noPhone);
        }

        modal.style.display = "flex";

        document.body.style.overflow = "hidden";

        loadReviews(master);
    }

    /* =====================================
       CLOSE MASTER DETAILS
    ===================================== */

    function closeDetailsModal() {

        const modal =
            document.getElementById("ustaDetailsModal");

        if (modal) {
            modal.style.display = "none";
        }

        document.body.style.overflow = "";
    }

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeDetailsModal();
        }

    });

    /* =====================================
       REVIEWS — STARS
    ===================================== */

    function createStars(rating) {

        const value = Math.max(
            0,
            Math.min(5, Number(rating) || 0)
        );

        return "★".repeat(value) + "☆".repeat(5 - value);
    }

    /* =====================================
       REVIEWS — LOAD
    ===================================== */

    async function loadReviews(master) {

        const area =
            document.getElementById("ustaReviewsArea");

        if (!area) return;

        area.replaceChildren();

        const heading = createElement(
            "h3",
            "Отзывы и рейтинг",
            "font-size:18px;margin:0 0 14px;"
        );

        area.appendChild(heading);

        if (!client || !master.id) {

            area.appendChild(createElement(
                "p",
                "Отзывы временно недоступны.",
                "color:#aabbd1;font-size:13px;"
            ));

            return;
        }

        const loading = createElement(
            "p",
            "Загружаем отзывы...",
            "color:#91a8c4;font-size:13px;"
        );

        area.appendChild(loading);

        try {

            const { data, error } = await client
                .from("master_reviews")
                .select(`
                    id,
                    reviewer_name,
                    rating,
                    comment,
                    created_at
                `)
                .eq("master_id", master.id)
                .eq("status", "approved")
                .order("created_at", {
                    ascending: false
                });

            if (error) throw error;

            area.replaceChildren();
            area.appendChild(heading);

            const reviews = Array.isArray(data) ? data : [];

            const total = reviews.length;

            const average = total
                ? reviews.reduce(
                    (sum, review) => sum + Number(review.rating),
                    0
                ) / total
                : 0;

            const ratingBox = createElement(
                "div",
                "",
                `
                    display:flex;
                    align-items:center;
                    gap:12px;
                    padding:14px;
                    margin-bottom:18px;
                    background:#0b1729;
                    border:1px solid #24364f;
                    border-radius:12px;
                `
            );

            const ratingNumber = createElement(
                "div",
                total ? average.toFixed(1) : "—",
                "font-size:28px;font-weight:800;color:#fff;"
            );

            const ratingInfo = createElement(
                "div",
                "",
                "display:flex;flex-direction:column;gap:4px;"
            );

            const ratingStars = createElement(
                "div",
                total ? createStars(Math.round(average)) : "☆☆☆☆☆",
                "color:#ffc44d;font-size:19px;letter-spacing:2px;"
            );

            const ratingCount = createElement(
                "div",
                total
                    ? `${total} одобренных отзывов`
                    : "Пока нет отзывов",
                "color:#91a8c4;font-size:12px;"
            );

            ratingInfo.append(ratingStars, ratingCount);

            ratingBox.append(ratingNumber, ratingInfo);

            area.appendChild(ratingBox);

            /* REVIEW LIST */

            if (total === 0) {

                area.appendChild(createElement(
                    "p",
                    "Стань первым, кто оставит отзыв об этом мастере.",
                    "color:#aabbd1;font-size:13px;line-height:1.6;margin-bottom:18px;"
                ));

            } else {

                const list = createElement(
                    "div",
                    "",
                    "display:flex;flex-direction:column;gap:12px;margin-bottom:22px;"
                );

                reviews.forEach(review => {

                    const card = createElement(
                        "div",
                        "",
                        `
                            padding:14px;
                            background:#0b1729;
                            border:1px solid #24364f;
                            border-radius:12px;
                        `
                    );

                    const top = createElement(
                        "div",
                        "",
                        `
                            display:flex;
                            justify-content:space-between;
                            align-items:flex-start;
                            gap:10px;
                            flex-wrap:wrap;
                            margin-bottom:7px;
                        `
                    );

                    const reviewer = createElement(
                        "strong",
                        review.reviewer_name || "Посетитель",
                        "font-size:14px;overflow-wrap:anywhere;"
                    );

                    const stars = createElement(
                        "span",
                        createStars(review.rating),
                        "color:#ffc44d;letter-spacing:1px;font-size:14px;"
                    );

                    const comment = createElement(
                        "p",
                        review.comment || "",
                        `
                            color:#bdcce0;
                            font-size:13px;
                            line-height:1.6;
                            white-space:pre-wrap;
                            overflow-wrap:anywhere;
                            margin:8px 0;
                        `
                    );

                    const date = createElement(
                        "div",
                        formatReviewDate(review.created_at),
                        "color:#7188a5;font-size:11px;"
                    );

                    top.append(reviewer, stars);

                    card.append(top, comment, date);

                    list.appendChild(card);
                });

                area.appendChild(list);
            }

            /* REVIEW FORM */

            createReviewForm(master, area);

        } catch (error) {

            console.error(
                "USTATOP LOAD REVIEWS ERROR:",
                error.message
            );

            area.replaceChildren();

            area.appendChild(heading);

            area.appendChild(createElement(
                "p",
                "Не удалось загрузить отзывы. Попробуй обновить страницу.",
                "color:#ff8585;font-size:13px;"
            ));
        }
    }

    /* =====================================
       REVIEWS — FORM
    ===================================== */

    function createReviewForm(master, area) {

        const formBox = createElement(
            "div",
            "",
            `
                padding:16px;
                background:#0b1729;
                border:1px solid #24364f;
                border-radius:13px;
            `
        );

        const formHeading = createElement(
            "h4",
            "Оставить отзыв",
            "font-size:16px;margin:0 0 14px;"
        );

        const form = document.createElement("form");

        form.id = "ustaReviewForm";

        const nameLabel = createElement(
            "label",
            "Твоё имя",
            "display:block;color:#bdcce0;font-size:13px;margin-bottom:7px;"
        );

        const nameInput = document.createElement("input");

        nameInput.type = "text";
        nameInput.name = "reviewer_name";
        nameInput.required = true;
        nameInput.minLength = 2;
        nameInput.maxLength = 80;
        nameInput.placeholder = "Например: Али";

        nameInput.style.cssText = `
            display:block;
            width:100%;
            box-sizing:border-box;
            padding:12px;
            border:1px solid #344b69;
            border-radius:9px;
            background:#101d31;
            color:#fff;
            font-size:14px;
            margin-bottom:14px;
        `;

        const ratingLabel = createElement(
            "label",
            "Оценка мастера",
            "display:block;color:#bdcce0;font-size:13px;margin-bottom:7px;"
        );

        const ratingSelect = document.createElement("select");

        ratingSelect.name = "rating";
        ratingSelect.required = true;

        ratingSelect.style.cssText = `
            display:block;
            width:100%;
            box-sizing:border-box;
            padding:12px;
            border:1px solid #344b69;
            border-radius:9px;
            background:#101d31;
            color:#fff;
            font-size:14px;
            margin-bottom:14px;
        `;

        const ratingOptions = [
            ["", "Выбери оценку"],
            ["5", "★★★★★ — Отлично"],
            ["4", "★★★★☆ — Хорошо"],
            ["3", "★★★☆☆ — Нормально"],
            ["2", "★★☆☆☆ — Плохо"],
            ["1", "★☆☆☆☆ — Очень плохо"]
        ];

        ratingOptions.forEach(([value, label]) => {

            const option = document.createElement("option");

            option.value = value;
            option.textContent = label;

            ratingSelect.appendChild(option);
        });

        const commentLabel = createElement(
            "label",
            "Твой комментарий",
            "display:block;color:#bdcce0;font-size:13px;margin-bottom:7px;"
        );

        const commentInput = document.createElement("textarea");

        commentInput.name = "comment";
        commentInput.required = true;
        commentInput.minLength = 5;
        commentInput.maxLength = 1000;
        commentInput.rows = 4;
        commentInput.placeholder = "Расскажи о своём опыте...";

        commentInput.style.cssText = `
            display:block;
            width:100%;
            box-sizing:border-box;
            padding:12px;
            border:1px solid #344b69;
            border-radius:9px;
            background:#101d31;
            color:#fff;
            font-size:14px;
            resize:vertical;
            margin-bottom:14px;
        `;

        const submitButton = createElement(
            "button",
            "Отправить отзыв",
            `
                width:100%;
                padding:13px;
                border:0;
                border-radius:9px;
                background:#3986ff;
                color:#fff;
                font-weight:700;
                font-size:14px;
                cursor:pointer;
            `
        );

        submitButton.type = "submit";

        const message = createElement(
            "p",
            "",
            "font-size:12px;line-height:1.5;margin:12px 0 0;color:#aabbd1;"
        );

        message.setAttribute("role", "status");

        const note = createElement(
            "p",
            "Отзыв появится на сайте после проверки администратором.",
            "color:#7188a5;font-size:11px;line-height:1.5;margin:12px 0 0;"
        );

        form.append(
            nameLabel,
            nameInput,
            ratingLabel,
            ratingSelect,
            commentLabel,
            commentInput,
            submitButton,
            message,
            note
        );

        formBox.append(formHeading, form);

        area.appendChild(formBox);

        form.addEventListener("submit", async event => {

            event.preventDefault();

            if (!client) {

                message.textContent =
                    "Ошибка подключения к базе данных.";

                return;
            }

            const reviewerName =
                nameInput.value.trim();

            const rating =
                Number(ratingSelect.value);

            const comment =
                commentInput.value.trim();

            if (
                reviewerName.length < 2 ||
                reviewerName.length > 80
            ) {

                message.textContent =
                    "Имя должно содержать от 2 до 80 символов.";

                return;
            }

            if (
                !Number.isInteger(rating) ||
                rating < 1 ||
                rating > 5
            ) {

                message.textContent =
                    "Выбери оценку от 1 до 5.";

                return;
            }

            if (
                comment.length < 5 ||
                comment.length > 1000
            ) {

                message.textContent =
                    "Комментарий должен содержать от 5 до 1000 символов.";

                return;
            }

            submitButton.disabled = true;
            submitButton.textContent = "Отправляем...";

            message.textContent = "Сохраняем отзыв...";
            message.style.color = "#aabbd1";

            try {

                const { error } = await client
                    .from("master_reviews")
                    .insert([{
                        master_id: master.id,
                        reviewer_name: reviewerName,
                        rating: rating,
                        comment: comment,
                        status: "pending"
                    }]);

                if (error) throw error;

                form.reset();

                message.textContent =
                    "Спасибо! Отзыв отправлен и ожидает проверки администратора.";

                message.style.color = "#64dfaa";

                submitButton.textContent = "Отзыв отправлен";

            } catch (error) {

                console.error(
                    "USTATOP SUBMIT REVIEW ERROR:",
                    error.message
                );

                message.textContent =
                    "Не удалось отправить отзыв: " + error.message;

                message.style.color = "#ff8585";

                submitButton.disabled = false;
                submitButton.textContent = "Повторить отправку";
            }
        });
    }

    /* =====================================
       CREATE MASTER CARD
    ===================================== */

    function createMasterCard(master) {

        const card = document.createElement("article");

        card.className = "master-card";
        card.dataset.category = master.category || "";

        card.style.cssText = `
            display:flex;
            flex-direction:column;
            gap:12px;
        `;

        const header = document.createElement("div");

        header.style.cssText = `
            display:flex;
            align-items:center;
            gap:13px;
        `;

        const avatar = document.createElement("div");

        avatar.textContent =
            String(master.full_name || "М")
                .trim()
                .charAt(0)
                .toUpperCase();

        avatar.style.cssText = `
            width:48px;
            height:48px;
            min-width:48px;
            display:flex;
            align-items:center;
            justify-content:center;
            border-radius:14px;
            background:linear-gradient(135deg,#3986ff,#16b9df);
            color:white;
            font-size:21px;
            font-weight:800;
        `;

        const nameBlock = document.createElement("div");

        const name = document.createElement("h3");

        name.textContent = master.full_name || "Мастер";

        name.style.cssText = `
            margin:0 0 5px;
            font-size:17px;
        `;

        const verified = document.createElement("span");

        verified.textContent = "✓ Проверенный мастер";

        verified.style.cssText = `
            color:#42c99a;
            font-size:12px;
        `;

        nameBlock.append(name, verified);

        header.append(avatar, nameBlock);

        const category = document.createElement("div");

        category.textContent = master.category || "Услуги";

        category.style.cssText = `
            display:inline-block;
            width:fit-content;
            padding:6px 11px;
            border-radius:20px;
            background:rgba(57,134,255,.13);
            color:#69aaff;
            font-size:13px;
        `;

        const description = document.createElement("p");

        description.textContent =
            master.description || "Описание услуг не добавлено.";

        description.style.cssText = `
            margin:0;
            color:#aabbd1;
            font-size:14px;
            line-height:1.6;
            overflow-wrap:anywhere;
        `;

        const details = document.createElement("div");

        details.style.cssText = `
            display:flex;
            flex-wrap:wrap;
            gap:12px;
            color:#9aacc3;
            font-size:13px;
        `;

        const city = document.createElement("span");

        city.textContent =
            "📍 " + (master.city || "Ахангаран");

        const experience = document.createElement("span");

        experience.textContent =
            "Опыт: " + (Number(master.experience) || 0) + " лет";

        details.append(city, experience);

        const contactButton = document.createElement("button");

        contactButton.type = "button";
        contactButton.textContent = "Подробнее";

        contactButton.style.cssText = `
            padding:11px 15px;
            border:0;
            border-radius:9px;
            background:#3986ff;
            color:white;
            font-weight:700;
            cursor:pointer;
        `;

        contactButton.addEventListener("click", () => {
            openDetailsModal(master);
        });

        card.append(
            header,
            category,
            description,
            details,
            contactButton
        );

        return card;
    }

    /* =====================================
       FILTER MASTERS
    ===================================== */

    function filterMasters() {

        if (!masterGrid) return;

        const query = normalize(
            searchInput ? searchInput.value : ""
        );

        const filtered = allMasters.filter(master => {

            const category = normalize(master.category);

            const matchesCategory =
                activeCategory === "all" ||
                category === normalize(activeCategory);

            const searchableText = normalize([
                master.full_name,
                master.category,
                master.description,
                master.city
            ].join(" "));

            const matchesSearch =
                !query || searchableText.includes(query);

            return matchesCategory && matchesSearch;
        });

        masterGrid.replaceChildren();

        filtered.forEach(master => {
            masterGrid.appendChild(createMasterCard(master));
        });

        if (resultsCount) {
            resultsCount.textContent =
                `Найдено профилей: ${filtered.length}`;
        }

        if (emptyState) {
            emptyState.hidden = filtered.length !== 0;
        }
    }

    /* =====================================
       LOAD REAL MASTERS
    ===================================== */

    async function loadMasters() {

        if (!masterGrid) return;

        if (!client) {

            masterGrid.textContent =
                "Не удалось подключить базу данных.";

            showToast("Supabase не подключён.");

            return;
        }

        masterGrid.textContent = "Загружаем мастеров...";

        try {

            const { data, error } = await client
                .from("masters")
                .select(`
                    id,
                    full_name,
                    phone,
                    city,
                    category,
                    description,
                    experience,
                    created_at
                `)
                .order("created_at", {
                    ascending: false
                });

            if (error) throw error;

            allMasters = Array.isArray(data) ? data : [];

            filterMasters();

            console.log(
                "USTATOP: Masters loaded:",
                allMasters.length
            );

        } catch (error) {

            console.error(
                "USTATOP LOAD MASTERS ERROR:",
                error.message
            );

            masterGrid.textContent =
                "Не удалось загрузить мастеров. Попробуй обновить страницу.";

            showToast("Ошибка загрузки мастеров.");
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
            ?.scrollIntoView({
                behavior: "smooth"
            });
    }

    searchBtn?.addEventListener("click", performSearch);

    searchInput?.addEventListener("keydown", event => {

        if (event.key === "Enter") {
            performSearch();
        }

    });

    searchInput?.addEventListener("input", filterMasters);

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

                if (searchInput) {
                    searchInput.value = "";
                }

                filterMasters();

                document.getElementById("masters")
                    ?.scrollIntoView({
                        behavior: "smooth"
                    });

            });

        });

    /* =====================================
       RESET FILTER
    ===================================== */

    resetSearch?.addEventListener("click", () => {

        activeCategory = "all";

        if (searchInput) {
            searchInput.value = "";
        }

        document.querySelectorAll(".category-card")
            .forEach(button => {
                button.classList.remove("selected");
            });

        filterMasters();

        showToast("Фильтры сброшены.");

    });

    /* =====================================
       REGISTRATION MODAL
    ===================================== */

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

                    <label>Имя и фамилия</label>

                    <input name="full_name"
                        required
                        maxlength="100"
                        autocomplete="name"
                        placeholder="Например: Али Валиев"
                        style="${inputStyle()}">

                    <label style="display:block;margin-top:14px;">
                        Email
                    </label>

                    <input name="email"
                        type="email"
                        required
                        maxlength="254"
                        autocomplete="email"
                        placeholder="example@gmail.com"
                        style="${inputStyle()}">

                    <label style="display:block;margin-top:14px;">
                        Номер телефона
                    </label>

                    <input name="phone"
                        type="tel"
                        required
                        maxlength="25"
                        autocomplete="tel"
                        placeholder="+998 90 123 45 67"
                        style="${inputStyle()}">

                    <label style="display:block;margin-top:14px;">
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

                    <label style="display:block;margin-top:14px;">
                        Опыт работы (лет)
                    </label>

                    <input name="experience"
                        type="number"
                        min="0"
                        max="60"
                        value="0"
                        required
                        style="${inputStyle()}">

                    <label style="display:block;margin-top:14px;">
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

    /* =====================================
       OPEN / CLOSE REGISTRATION
    ===================================== */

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

        if (modal) {
            modal.style.display = "none";
        }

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

        if (!client) {

            message.textContent =
                "Ошибка: Supabase не подключён.";

            return;
        }

        const formData = new FormData(form);

        const fullName =
            String(formData.get("full_name") || "").trim();

        const email =
            String(formData.get("email") || "")
                .trim()
                .toLowerCase();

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
            message.textContent = "Подтверди возраст и согласие.";
            return;
        }

        if (!categories.includes(category)) {
            message.textContent = "Выбери правильную категорию.";
            return;
        }

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            message.textContent = "Введи правильный Email.";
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

        if (
            phoneDigits.length < 9 ||
            phoneDigits.length > 15
        ) {
            message.textContent = "Проверь номер телефона.";
            return;
        }

        const application = {
            full_name: fullName,
            email: email,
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
                "Не удалось отправить заявку: " + error.message;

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

    joinBtn?.addEventListener(
        "click",
        openRegistrationModal
    );

    /* =====================================
       LANGUAGE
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

    console.log(
        "%c USTATOP v1.5 ",
        "background:#3986ff;color:white;font-size:16px;font-weight:bold;padding:8px;"
    );

    console.log("USTATOP initialized successfully.");

    await loadMasters();

});
