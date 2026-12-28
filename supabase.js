// ==========================================
// USTATOP — SUPABASE CONNECTION
// ==========================================

const SUPABASE_URL = "https://hvxnyxifktekuyulrjze.supabase.co/rest/v1/";

const SUPABASE_KEY = "sb_publishable_Qhv_6EpwYHY2n3eD0xxlmA_Q_FfyJtv";

// Проверка библиотеки
if (!window.supabase) {
    console.error("USTATOP ERROR: Supabase library not loaded!");
} else if (
    SUPABASE_URL.includes("ВСТАВЬ") ||
    SUPABASE_KEY.includes("ВСТАВЬ")
) {
    console.error("USTATOP ERROR: Add your Supabase credentials!");
} else {
    // Создание клиента
    window.supabaseClient = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );

    console.log("USTATOP Supabase initialized successfully!");
}

// ==========================================
// CONNECTION STATUS
// ==========================================

window.USTATOP = window.USTATOP || {};

window.USTATOP.supabaseReady = Boolean(
    window.supabaseClient
);
