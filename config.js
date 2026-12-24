// ============================================================================
// STAFFFLOW V6 — ADMIN-PORTAL KONFIGURATION (NUR FUER ADMIN-DEPLOYMENT!)
// Trage hier deine Supabase-Daten und deinen VAPID Public Key ein.
// Solange DEIN_SUPABASE_ANON_KEY drinsteht, startet das Portal im Demo-Modus.
// ============================================================================
window.STAFFFLOW_CONFIG = {
  APP_ROLE: "admin",
  SUPABASE_URL: "https://DEIN-PROJEKT.supabase.co",
  SUPABASE_ANON_KEY: "DEIN_SUPABASE_ANON_KEY",
  VAPID_PUBLIC_KEY: "DEIN_VAPID_PUBLIC_KEY"
};
