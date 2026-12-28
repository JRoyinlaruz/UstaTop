"use strict";

/* =====================================
   USTATOP — OHANGARAN
   VERSION 1.7
   RU / UZ LANGUAGE + SUPABASE
   MASTERS + SEARCH + REVIEWS
   REGISTRATION + CLIENT ORDERS + MAP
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
    const languageSwitch = document.getElementById("languageSwitch");
    const joinBtn = document.getElementById("joinBtn");
    const toast = document.getElementById("toast");

    const client = window.supabaseClient;

    let activeCategory = "all";
    let toastTimer;
    let allMasters = [];
    let currentLanguage = "ru";

    // ORDER SYSTEM
    let selectedMasterForOrder = null;
    let orderMap = null;
    let orderMarker = null;
    let orderCoordinates = null;

    const categories = [
        "Электрика",
        "Сантехника",
        "Ремонт",
        "Строительство",
        "Авто",
        "Уборка"
    ];

    /* =====================================
       TRANSLATIONS
    ===================================== */

    const translations = {

        ru: {
            nav_home: "Главная",
            nav_categories: "Категории",
            nav_masters: "Мастера",
            nav_about: "О проекте",

            location: "Ташкентская область · Ахангаран",

            hero_title: "Найди своего<br><span>мастера.</span>",
            hero_description: "Все необходимые услуги в одном месте. Находи специалистов своего города и связывайся с ними через USTATOP.",

            search_placeholder: "Например: электрик, сантехник...",
            search_button: "Найти мастера",

            feature_search: "✓ Удобный поиск",
            feature_local: "✓ Местные специалисты",

            art_electric: "Электрика",
            art_services: "Услуги специалистов",
            art_nearby: "Мастер рядом",
            art_city: "Твой город. Твои специалисты.",
            art_home: "Услуги для дома",
            art_comfort: "Всё для твоего комфорта",

            directions: "НАПРАВЛЕНИЯ",
            popular_categories: "Популярные категории",
            choose_service: "Выбери услугу, которая тебе нужна.",

            cat_electric: "Электрика",
            cat_electric_desc: "Монтаж и ремонт",
            cat_plumbing: "Сантехника",
            cat_plumbing_desc: "Трубы и оборудование",
            cat_repair: "Ремонт",
            cat_repair_desc: "Отделка помещений",
            cat_building: "Строительство",
            cat_building_desc: "Строительные работы",
            cat_auto: "Автоуслуги",
            cat_auto_desc: "Автомастерские",
            cat_cleaning: "Уборка",
            cat_cleaning_desc: "Услуги для дома",

            masters_title: "Каталог специалистов",
            masters_description: "Здесь размещаются анкеты мастеров Ахангарана.",
            demo_profiles: "Демонстрационные профили",
            reset_filter: "Сбросить фильтр",
            demo_profile: "Демонстрационный профиль",
            demo_example: "Пример карточки",
            details: "Подробнее ↗",
            nothing_found: "Ничего не найдено",
            try_search: "Попробуй изменить поисковый запрос.",
            catalog_note: "Внимание: демонстрационные профили будут заменены реальными зарегистрированными специалистами.",

            our_idea: "НАША ИДЕЯ",
            about_title: "Хороший мастер<br>всегда рядом.",
            about_description: "USTATOP — проект, созданный для удобного поиска специалистов и услуг в Ахангаране. Мы объединяем жителей и местных мастеров на одной платформе.",

            community: "СООБЩЕСТВО USTATOP",
            join_title: "Ты мастер? Присоединяйся!",
            join_description: "Зарегистрируй профиль и получай заявки от клиентов через USTATOP.",
            join_button: "Стать мастером ↗",

            rights: "Все права защищены.",

            found: "Найдено профилей",
            loading: "Загружаем мастеров...",
            database_error: "Не удалось подключить базу данных.",
            no_masters: "Пока нет зарегистрированных мастеров.",
            search_reset: "Фильтры сброшены.",

            master: "Мастер",
            services: "Услуги",
            city: "Город",
            experience: "Опыт работы",
            years: "лет",
            about_master: "О мастере",
            no_description: "Описание пока не добавлено.",
            verified: "✓ Проверенный мастер",
            phone: "Телефон мастера",
            call: "Позвонить мастеру",
            no_phone: "Номер телефона пока не опубликован.",

            reviews: "Отзывы и рейтинг",
            reviews_unavailable: "Отзывы временно недоступны.",
            loading_reviews: "Загружаем отзывы...",
            approved_reviews: "одобренных отзывов",
            no_reviews: "Пока нет отзывов",
            first_review: "Стань первым, кто оставит отзыв об этом мастере.",
            visitor: "Посетитель",
            review_error: "Не удалось загрузить отзывы. Попробуй обновить страницу.",

            leave_review: "Оставить отзыв",
            your_name: "Твоё имя",
            name_placeholder: "Например: Али",
            master_rating: "Оценка мастера",
            choose_rating: "Выбери оценку",
            excellent: "Отлично",
            good: "Хорошо",
            normal: "Нормально",
            bad: "Плохо",
            very_bad: "Очень плохо",
            your_comment: "Твой комментарий",
            comment_placeholder: "Расскажи о своём опыте...",
            send_review: "Отправить отзыв",
            sending: "Отправляем...",
            saving_review: "Сохраняем отзыв...",
            review_note: "Отзыв появится на сайте после проверки администратором.",
            review_thanks: "Спасибо! Отзыв отправлен и ожидает проверки администратора.",
            review_connection_error: "Ошибка подключения к базе данных.",
            review_name_error: "Имя должно содержать от 2 до 80 символов.",
            review_rating_error: "Выбери оценку от 1 до 5.",
            review_comment_error: "Комментарий должен содержать от 5 до 1000 символов.",
            review_retry: "Повторить отправку",
            review_sent: "Отзыв отправлен",

            registration_title: "Стать мастером",
            registration_description: "Заполни анкету. После проверки заявка может быть опубликована в каталоге.",
            full_name: "Имя и фамилия",
            full_name_placeholder: "Например: Али Валиев",
            email: "Email",
            phone_number: "Номер телефона",
            category: "Категория услуг",
            choose_category: "Выбери категорию",
            work_experience: "Опыт работы (лет)",
            service_description: "Описание услуг",
            service_placeholder: "Расскажи, какие услуги оказываешь...",
            adult_confirmation: "Мне исполнилось 18 лет. Я согласен на обработку указанных данных и публикацию контактного номера только после отдельного подтверждения.",
            submit_application: "Отправить заявку",
            application_sending: "Отправка...",
            application_sent: "Отправлено",
            application_success: "Заявка успешно отправлена! Она ожидает проверки.",
            application_waiting: "Отправляем заявку...",
            application_error: "Не удалось отправить заявку: ",
            age_error: "Подтверди возраст и согласие.",
            category_error: "Выбери правильную категорию.",
            email_error: "Введи правильный Email.",
            fields_error: "Проверь правильность заполнения полей.",
            phone_error: "Проверь номер телефона.",
            supabase_error: "Ошибка: Supabase не подключён.",
            close: "Закрыть",
            login_later: "Вход в аккаунт добавим отдельным обновлением.",
            database_not_connected: "Supabase не подключён.",
            loading_error: "Ошибка загрузки мастеров.",

            // CLIENT ORDERS
            order_button: "Заказать услугу",
            order_title: "Оформление заказа",
            order_name: "Ваше имя",
            order_phone: "Ваш телефон",
            order_address: "Адрес выполнения работы",
            order_description: "Что необходимо сделать?",
            order_map: "Укажите место на карте",
            order_map_hint: "Нажмите на карту или передвиньте метку.",
            order_submit: "Отправить заказ",
            order_sending: "Отправляем заказ...",
            order_success: "Заказ успешно отправлен! Мастер получил вашу заявку.",
            order_error: "Не удалось отправить заказ: ",
            order_name_error: "Введите имя от 2 до 80 символов.",
            order_phone_error: "Проверьте номер телефона.",
            order_address_error: "Укажите адрес.",
            order_description_error: "Опишите работу (от 5 до 1500 символов).",
            order_location_error: "Обязательно укажите точку на карте.",
            order_master_error: "Мастер не найден.",
            order_select_master: "Выбранный мастер",
            order_close: "Закрыть"
        },

        uz: {
            nav_home: "Bosh sahifa",
            nav_categories: "Kategoriyalar",
            nav_masters: "Ustalar",
            nav_about: "Loyiha haqida",

            location: "Toshkent viloyati · Ohangaron",

            hero_title: "O‘zingga mos<br><span>ustani top.</span>",
            hero_description: "Barcha kerakli xizmatlar bir joyda. Shaharingizdagi mutaxassislarni toping va USTATOP orqali ular bilan bog‘laning.",

            search_placeholder: "Masalan: elektrik, santexnik...",
            search_button: "Ustani topish",

            feature_search: "✓ Qulay qidiruv",
            feature_local: "✓ Mahalliy mutaxassislar",

            art_electric: "Elektr xizmatlari",
            art_services: "Mutaxassislar xizmatlari",
            art_nearby: "Yaqindagi usta",
            art_city: "Sening shahring. Sening ustalaring.",
            art_home: "Uy xizmatlari",
            art_comfort: "Sizning qulayligingiz uchun",

            directions: "YO‘NALISHLAR",
            popular_categories: "Mashhur kategoriyalar",
            choose_service: "Kerakli xizmat turini tanlang.",

            cat_electric: "Elektrik",
            cat_electric_desc: "O‘rnatish va ta'mirlash",
            cat_plumbing: "Santexnika",
            cat_plumbing_desc: "Quvurlar va jihozlar",
            cat_repair: "Ta'mirlash",
            cat_repair_desc: "Xonalarni ta'mirlash",
            cat_building: "Qurilish",
            cat_building_desc: "Qurilish ishlari",
            cat_auto: "Avtoxizmatlar",
            cat_auto_desc: "Avtomobil ustaxonalari",
            cat_cleaning: "Tozalash",
            cat_cleaning_desc: "Uy xizmatlari",

            masters_title: "Mutaxassislar katalogi",
            masters_description: "Bu yerda Ohangaron ustalarining profillari joylashtiriladi.",
            demo_profiles: "Namuna profillar",
            reset_filter: "Filtrni tozalash",
            demo_profile: "Namuna profil",
            demo_example: "Namuna karta",
            details: "Batafsil ↗",
            nothing_found: "Hech narsa topilmadi",
            try_search: "Qidiruv so‘zini o‘zgartirib ko‘ring.",
            catalog_note: "Diqqat: namuna profillar o‘rniga ro‘yxatdan o‘tgan haqiqiy mutaxassislar joylashtiriladi.",

            our_idea: "BIZNING G‘OYAMIZ",
            about_title: "Yaxshi usta<br>doimo yaqinda.",
            about_description: "USTATOP — Ohangaronda mutaxassislar va xizmatlarni qulay topish uchun yaratilgan loyiha. Biz shahar aholisi va mahalliy ustalarni yagona platformada birlashtiramiz.",

            community: "USTATOP JAMOASI",
            join_title: "Siz ustamisiz? Bizga qo‘shiling!",
            join_description: "Profilingizni ro‘yxatdan o‘tkazing va USTATOP orqali mijozlardan buyurtmalar oling.",
            join_button: "Usta bo‘lish ↗",

            rights: "Barcha huquqlar himoyalangan.",

            found: "Topilgan profillar",
            loading: "Ustalar yuklanmoqda...",
            database_error: "Ma'lumotlar bazasiga ulanib bo‘lmadi.",
            no_masters: "Hozircha ro‘yxatdan o‘tgan ustalar yo‘q.",
            search_reset: "Filtrlar tozalandi.",

            master: "Usta",
            services: "Xizmatlar",
            city: "Shahar",
            experience: "Ish tajribasi",
            years: "yil",
            about_master: "Usta haqida",
            no_description: "Hozircha tavsif qo‘shilmagan.",
            verified: "✓ Tasdiqlangan usta",
            phone: "Ustaning telefoni",
            call: "Ustaga qo‘ng‘iroq qilish",
            no_phone: "Telefon raqami hozircha e'lon qilinmagan.",

            reviews: "Fikrlar va reyting",
            reviews_unavailable: "Fikrlar vaqtincha mavjud emas.",
            loading_reviews: "Fikrlar yuklanmoqda...",
            approved_reviews: "tasdiqlangan fikr",
            no_reviews: "Hozircha fikrlar yo‘q",
            first_review: "Bu usta haqida birinchi bo‘lib fikr bildiring.",
            visitor: "Foydalanuvchi",
            review_error: "Fikrlarni yuklab bo‘lmadi. Sahifani yangilab ko‘ring.",

            leave_review: "Fikr qoldirish",
            your_name: "Ismingiz",
            name_placeholder: "Masalan: Ali",
            master_rating: "Ustaga baho",
            choose_rating: "Bahoni tanlang",
            excellent: "A'lo",
            good: "Yaxshi",
            normal: "Qoniqarli",
            bad: "Yomon",
            very_bad: "Juda yomon",
            your_comment: "Izohingiz",
            comment_placeholder: "Tajribangiz haqida yozing...",
            send_review: "Fikrni yuborish",
            sending: "Yuborilmoqda...",
            saving_review: "Fikr saqlanmoqda...",
            review_note: "Fikr administrator tekshiruvidan so‘ng saytda ko‘rinadi.",
            review_thanks: "Rahmat! Fikringiz yuborildi va administrator tekshiruvini kutmoqda.",
            review_connection_error: "Ma'lumotlar bazasiga ulanishda xatolik.",
            review_name_error: "Ism 2 dan 80 tagacha belgidan iborat bo‘lishi kerak.",
            review_rating_error: "1 dan 5 gacha bahoni tanlang.",
            review_comment_error: "Izoh 5 dan 1000 tagacha belgidan iborat bo‘lishi kerak.",
            review_retry: "Qayta yuborish",
            review_sent: "Fikr yuborildi",

            registration_title: "Usta bo‘lish",
            registration_description: "Anketani to‘ldiring. Tekshiruvdan so‘ng ariza katalogda e'lon qilinishi mumkin.",
            full_name: "Ism va familiya",
            full_name_placeholder: "Masalan: Ali Valiyev",
            email: "Email",
            phone_number: "Telefon raqami",
            category: "Xizmat kategoriyasi",
            choose_category: "Kategoriyani tanlang",
            work_experience: "Ish tajribasi (yil)",
            service_description: "Xizmatlar tavsifi",
            service_placeholder: "Qanday xizmatlar ko‘rsatishingizni yozing...",
            adult_confirmation: "Men 18 yoshga to‘lganman. Ko‘rsatilgan ma'lumotlarni qayta ishlashga va kontakt raqamimni faqat alohida tasdiqdan keyin e'lon qilishga roziman.",
            submit_application: "Arizani yuborish",
            application_sending: "Yuborilmoqda...",
            application_sent: "Yuborildi",
            application_success: "Ariza muvaffaqiyatli yuborildi! U tekshiruvni kutmoqda.",
            application_waiting: "Ariza yuborilmoqda...",
            application_error: "Arizani yuborib bo‘lmadi: ",
            age_error: "Yosh va rozilikni tasdiqlang.",
            category_error: "To‘g‘ri kategoriyani tanlang.",
            email_error: "To‘g‘ri Email kiriting.",
            fields_error: "Maydonlar to‘g‘ri to‘ldirilganini tekshiring.",
            phone_error: "Telefon raqamini tekshiring.",
            supabase_error: "Xatolik: Supabase ulanmagan.",
            close: "Yopish",
            login_later: "Akkauntga kirish keyingi yangilanishda qo‘shiladi.",
            database_not_connected: "Supabase ulanmagan.",
            loading_error: "Ustalarni yuklashda xatolik.",

            // CLIENT ORDERS
            order_button: "Xizmatga buyurtma berish",
            order_title: "Buyurtmani rasmiylashtirish",
            order_name: "Ismingiz",
            order_phone: "Telefon raqamingiz",
            order_address: "Ish bajariladigan manzil",
            order_description: "Qanday ish bajarilishi kerak?",
            order_map: "Xaritada joyni belgilang",
            order_map_hint: "Xaritani bosing yoki belgini suring.",
            order_submit: "Buyurtmani yuborish",
            order_sending: "Buyurtma yuborilmoqda...",
            order_success: "Buyurtma muvaffaqiyatli yuborildi!",
            order_error: "Buyurtmani yuborib bo‘lmadi: ",
            order_name_error: "Ism 2 dan 80 tagacha belgidan iborat bo‘lishi kerak.",
            order_phone_error: "Telefon raqamini tekshiring.",
            order_address_error: "Manzilni kiriting.",
            order_description_error: "Ishni 5 dan 1500 tagacha belgida tasvirlang.",
            order_location_error: "Xaritada joyni albatta belgilang.",
            order_master_error: "Usta topilmadi.",
            order_select_master: "Tanlangan usta",
            order_close: "Yopish"
        }
    };

    /* =====================================
       TRANSLATION HELPER
    ===================================== */

    function t(key) {
        return translations[currentLanguage]?.[key]
            || translations.ru[key]
            || key;
    }

    /* =====================================
       LANGUAGE SWITCH STYLES
    ===================================== */

    const languageStyle = document.createElement("style");

    languageStyle.textContent = `
        .language-switch {
            position:relative;
            display:flex;
            align-items:center;
            isolation:isolate;
        }

        .language-option {
            position:relative;
            z-index:2;
            cursor:pointer;
            transition:color .25s ease, opacity .25s ease;
        }

        .language-indicator {
            transition:transform .3s ease;
        }

        [data-i18n] {
            transition:opacity .18s ease, transform .18s ease;
        }

        [data-i18n].language-changing {
            opacity:0;
            transform:translateY(4px);
        }
    `;

    document.head.appendChild(languageStyle);

    /* =====================================
       APPLY LANGUAGE
    ===================================== */

    function applyLanguage(lang, save = true) {

        if (!translations[lang]) {
            lang = "ru";
        }

        currentLanguage = lang;

        document.documentElement.lang = lang;

        document.querySelectorAll("[data-i18n]").forEach(element => {

            const key = element.dataset.i18n;
            const translated = translations[lang][key];

            if (translated === undefined) return;

            element.classList.add("language-changing");

            setTimeout(() => {

                if (key === "hero_title" || key === "about_title") {
                    element.innerHTML = translated;
                } else {
                    element.textContent = translated;
                }

                element.classList.remove("language-changing");

            }, 120);
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {

            const key = element.dataset.i18nPlaceholder;
            const translated = translations[lang][key];

            if (translated !== undefined) {
                element.placeholder = translated;
            }
        });

        document.querySelectorAll(".language-option").forEach(button => {

            const active = button.dataset.lang === lang;

            button.classList.toggle("active", active);
            button.setAttribute("aria-pressed", String(active));
        });

        const indicator = languageSwitch?.querySelector(".language-indicator");

        if (indicator) {
            indicator.style.transform =
                lang === "uz" ? "translateX(100%)" : "translateX(0)";
        }

        if (save) {
            try {
                localStorage.setItem("ustatop_language", lang);
            } catch (error) {
                console.warn("Language preference could not be saved.");
            }
        }

        updateDynamicText();
    }

    /* =====================================
       DYNAMIC ELEMENT TRANSLATION
    ===================================== */

    function updateDynamicText() {

        document.querySelectorAll(".master-details-dynamic").forEach(element => {
            const key = element.dataset.translateKey;
            if (key) element.textContent = t(key);
        });

        const modal = document.getElementById("ustaRegistrationModal");

        if (modal) {
            const title = modal.querySelector("[data-registration-title]");
            const description = modal.querySelector("[data-registration-description]");
            const submit = document.getElementById("ustaSubmitButton");

            if (title) title.textContent = t("registration_title");
            if (description) description.textContent = t("registration_description");

            if (submit && !submit.disabled) {
                submit.textContent = t("submit_application");
            }
        }

        updateOrderLanguage();
    }

    /* =====================================
       LANGUAGE BUTTON EVENTS
    ===================================== */

    languageSwitch?.querySelectorAll("[data-lang]").forEach(button => {

        button.addEventListener("click", () => {
            applyLanguage(button.dataset.lang);
        });

    });

    let savedLanguage = "ru";

    try {
        savedLanguage = localStorage.getItem("ustatop_language") || "ru";
    } catch (error) {
        savedLanguage = "ru";
    }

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

        if (Number.isNaN(date.getTime())) return "";

        return date.toLocaleDateString(
            currentLanguage === "uz" ? "uz-UZ" : "ru-RU",
            {
                day: "numeric",
                month: "long",
                year: "numeric"
            }
        );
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

        if (document.getElementById("ustaDetailsModal")) return;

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
                    aria-label="Close"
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

                <div id="ustaVerified" style="
                    color:#42c99a;
                    font-size:12px;
                    margin-bottom:8px;
                "></div>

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
                        <div id="ustaCityLabel" style="color:#91a8c4;font-size:12px;"></div>
                        <div id="ustaDetailsCity" style="margin-top:7px;font-weight:700;"></div>
                    </div>

                    <div style="
                        background:#0b1729;
                        border:1px solid #24364f;
                        border-radius:12px;
                        padding:13px;
                    ">
                        <div id="ustaExperienceLabel" style="color:#91a8c4;font-size:12px;"></div>
                        <div id="ustaDetailsExperience" style="margin-top:7px;font-weight:700;"></div>
                    </div>

                </div>

                <h3 id="ustaAboutLabel" style="font-size:15px;margin-bottom:9px;"></h3>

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
            if (event.target === modal) closeDetailsModal();
        });
    }

    /* =====================================
       OPEN MASTER DETAILS
    ===================================== */

    function openDetailsModal(master) {

        createDetailsModal();

        const modal = document.getElementById("ustaDetailsModal");

        document.getElementById("ustaDetailsAvatar").textContent =
            String(master.full_name || "М").trim().charAt(0).toUpperCase();

        document.getElementById("ustaDetailsName").textContent =
            master.full_name || t("master");

        document.getElementById("ustaVerified").textContent = t("verified");

        document.getElementById("ustaDetailsCategory").textContent =
            master.category || t("services");

        document.getElementById("ustaCityLabel").textContent = t("city");
        document.getElementById("ustaExperienceLabel").textContent = t("experience");
        document.getElementById("ustaAboutLabel").textContent = t("about_master");

        document.getElementById("ustaDetailsCity").textContent =
            master.city || "Ohangaron";

        document.getElementById("ustaDetailsExperience").textContent =
            (Number(master.experience) || 0) + " " + t("years");

        document.getElementById("ustaDetailsDescription").textContent =
            master.description || t("no_description");

        const contactArea = document.getElementById("ustaDetailsContactArea");

        contactArea.replaceChildren();

        // ORDER BUTTON
        const orderButton = createElement(
            "button",
            t("order_button"),
            `
                display:block;
                width:100%;
                box-sizing:border-box;
                padding:14px;
                margin-bottom:12px;
                border:0;
                border-radius:10px;
                background:linear-gradient(135deg,#3986ff,#16b9df);
                color:white;
                font-weight:700;
                font-size:14px;
                cursor:pointer;
            `
        );

        orderButton.type = "button";

        orderButton.addEventListener("click", () => {
            openOrderModal(master);
        });

        contactArea.appendChild(orderButton);

        const phone = String(master.phone || "").trim();

        if (phone) {

            const phoneLabel = createElement(
                "p",
                t("phone"),
                "color:#91a8c4;font-size:13px;margin-bottom:8px;"
            );

            const phoneText = createElement(
                "div",
                phone,
                "font-size:17px;font-weight:700;margin-bottom:14px;overflow-wrap:anywhere;"
            );

            const callButton = createElement(
                "a",
                t("call"),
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

            callButton.href = "tel:" + phone.replace(/[^\d+]/g, "");

            contactArea.append(phoneLabel, phoneText, callButton);

        } else {

            contactArea.appendChild(createElement(
                "p",
                t("no_phone"),
                "color:#aabbd1;"
            ));
        }

        modal.style.display = "flex";
        document.body.style.overflow = "hidden";

        loadReviews(master);
    }

    /* =====================================
       CLIENT ORDER MODAL
       Продолжение — во второй части
    ===================================== */
