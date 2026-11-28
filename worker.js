// Il sito resta statico: le pagine le serve Cloudflare dalla cartella public.
// Questo script fa una cosa sola: una volta al giorno interroga il database di Supabase,
// così il progetto gratuito non va in pausa per inattività (succede dopo 7 giorni senza richieste).
const SB_URL = "https://jofqonhjotetqiyfgqaw.supabase.co";
const SB_KEY = "sb_publishable_PVXBPeho8tk6yVwyRStoPQ__rginTjK";

export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  },
  async scheduled(event, env, ctx) {
    ctx.waitUntil(fetch(`${SB_URL}/rest/v1/profili?select=id&limit=1`, {headers: {apikey: SB_KEY}}));
  }
};
