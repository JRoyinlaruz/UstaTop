
// =====================================
// USTATOP — SUPABASE CONNECTION
// =====================================

const SUPABASE_URL = "const SUPABASE_URL = "https://hvxnyxifktekuyulrjze.supabase.co";";
const SUPABASE_KEY = "sb_publishable_Qhv_6EpwYHY2n3eD0xxlmA_Q_FfyJtv";

window.USTATOP = window.USTATOP || {};

try {
    if (!window.supabase) {
        throw new Error("Supabase library not loaded");
    }

    if (
        SUPABASE_URL.includes("ТВОЙ_") ||
        SUPABASE_KEY.includes("ТВОЙ_")
    ) {
        throw new Error("Supabase credentials are missing");
    }

    window.supabaseClient = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );

    window.USTATOP.supabaseReady = true;

    console.log("USTATOP: Supabase client initialized");

    // Проверка подключения к таблице masters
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
                console.log(
                    "USTATOP DATABASE CONNECTED!",
                    "Rows:",
                    data.length
                );

                window.USTATOP.databaseReady = true;
            }
        });

} catch (error) {
    window.USTATOP.supabaseReady = false;
    window.USTATOP.databaseReady = false;

    console.error("USTATOP ERROR:", error.message);
}
