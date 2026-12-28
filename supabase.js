// USTATOP — Supabase connection

const SUPABASE_URL = "sb_secret_QgQbNTTE6fZbtH5MniWC0Q_4ol877Qr";
const SUPABASE_KEY = "sb_publishable_Qhv_6EpwYHY2n3eD0xxlmA_Q_FfyJtv";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

console.log("USTATOP: Supabase connected");