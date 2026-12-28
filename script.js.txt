
"use strict";

/* =====================================
   USTATOP — OHANGARAN
   Version 1.0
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

    /* =====================================
       NOTIFICATION
    ===================================== */

    function showToast(message) {

        if (!toast) return;

        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            toast.classList.remove("show");
        }, 3000);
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

            if (visible) {
                visibleCount++;
            }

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

        const mastersSection =
            document.getElementById("masters");

        if (mastersSection) {
            mastersSection.scrollIntoView({
                behavior: "smooth"
            });
        }

    }

    if (searchBtn) {
        searchBtn.addEventListener("click", performSearch);
    }

    if (searchInput) {

        searchInput.addEventListener("keydown", event => {

            if (event.key === "Enter") {
                performSearch();
            }

        });

        searchInput.addEventListener("input", () => {

            if (!searchInput.value.trim()) {
                filterMasters();
            }

        });

    }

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

    if (resetSearch) {

        resetSearch.addEventListener("click", () => {

            activeCategory = "all";

            if (searchInput) {
                searchInput.value = "";
            }

            document.querySelectorAll(".category-card")
                .forEach(button => {
                    button.classList.remove("selected");
                });

            filterMasters();

            showToast("Фильтры сброшены");

        });

    }

    /* =====================================
       MASTER DETAILS
    ===================================== */

    document.querySelectorAll("[data-contact]")
        .forEach(button => {

            button.addEventListener("click", () => {

                showToast(
                    "Это демонстрационный профиль. Реальные анкеты появятся после регистрации мастеров."
                );

            });

        });

    /* =====================================
       LOGIN
    ===================================== */

    if (loginBtn) {

        loginBtn.addEventListener("click", () => {

            showToast(
                "Регистрация и вход появятся в следующей версии."
            );

        });

    }

    /* =====================================
       BECOME A MASTER
    ===================================== */

    if (joinBtn) {

        joinBtn.addEventListener("click", () => {

            showToast(
                "Регистрация мастеров будет добавлена в следующей версии."
            );

        });

    }

    /* =====================================
       LANGUAGE BUTTON
    ===================================== */

    if (languageBtn) {

        languageBtn.addEventListener("click", () => {

            showToast(
                "Узбекская версия интерфейса появится в следующем обновлении."
            );

        });

    }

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
        "%c USTATOP v1.0 ",
        "background:#3986ff;color:white;font-size:16px;font-weight:bold;padding:8px;"
    );

    console.log(
        "USTATOP initialized successfully."
    );

});
