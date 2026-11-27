// supabase-config.js
const SUPABASE_URL = 'https://vxpidcwekirvvofnokho.supabase.co';
const SUPABASE_ANON_KEY = 'DAN_KHOA_ANON_CUA_ANH_VAO_DAY';

// Khởi tạo client dùng chung cho cả index.html và admin.html
window.supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);