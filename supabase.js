// USTATOP — Supabase connection

const SUPABASE_URL = "ТВОЙ_PROJECT_URL";
const SUPABASE_KEY = "sb_publishable_Qhv_6EpwYHY2n3eD0xxlmA_Q_FfyJtv";

window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("USTATOP Supabase initialized successfully");
