
"use strict";

// =====================================
// USTATOP — SUPABASE CONNECTION
// =====================================

const SUPABASE_URL = "https://hvxnyxifktekuyulrjze.supabase.co";

// Вставь сюда свой настоящий sb_publishable_ ключ
const SUPABASE_KEY = "sb_publishable_Qhv_6EpwYHY2n3eD0xxlmA_Q_FfyJtv";

window.USTATOP = window.USTATOP || {};

window.USTATOP.supabaseReady = false;
window.USTATOP.databaseReady = false;

try {

    if (!window.supabase) {
        throw new Error("Supabase library not loaded");
    }

    if (
        SUPABASE_KEY.includes("ВСТАВЬ") ||
        !SUPABASE_KEY.startsWith("sb_publishable_")
    ) {
        throw new Error("Invalid Supabase Publishable Key");
    }

    // Создаём Supabase Client
    window.supabaseClient = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );

    window.USTATOP.supabaseReady = true;

    console.log("USTATOP: Supabase client initialized successfully!");

    // Проверяем таблицу masters
    window.supabaseClient
        .from("masters")
        .select("id")
        .limit(1)

        .then(({ data, error }) => {

            if (error) {

                console.error(
                    "USTATOP DATABASE ERROR:",
                    error.message
                );

                window.USTATOP.databaseReady = false;

            } else {

                window.USTATOP.databaseReady = true;

                console.log(
                    "USTATOP DATABASE CONNECTED!",
                    "Rows:",
                    data.length
                );

            }

        });

} catch (error) {

    window.USTATOP.supabaseReady = false;
    window.USTATOP.databaseReady = false;

    console.error(
        "USTATOP ERROR:",
        error.message
    );

}
