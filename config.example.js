// Salin file ini menjadi config.js dan isi dengan kredensial proyek Supabase Anda.
// Jangan pernah menaruh SERVICE_ROLE_KEY di sisi frontend!

window.SIM_RT_CONFIG = {
  SUPABASE_URL: 'https://NAMA-PROYEK-ANDA.supabase.co',
  SUPABASE_ANON_KEY: 'PASTE-ANON-PUBLIC-KEY-ANDA-DI-SINI',
  WA_EDGE_FUNCTION_URL: 'https://NAMA-PROYEK-ANDA.supabase.co/functions/v1/broadcast-wa',
  USE_LOCAL_MODE: true // Ubah ke false setelah Supabase & login aktif
};
