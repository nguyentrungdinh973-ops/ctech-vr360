// supabase-config.js
const SUPABASE_URL = 'https://vxpidcwekirvvofnokho.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_fGB7c0HAdtHXvkyREFzdHQ_gUetsTS_';

// Khởi tạo client dùng chung cho cả index.html và admin.html
window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);