// API Configuration

export const API_CONFIG = {
  // URL de base pour l'API du calendrier
  ICS_URL: "",

  // Délai de timeout pour les requêtes (en ms)
  FETCH_TIMEOUT: 10000,

  // Durée du cache (en ms) - 24 heures
  CACHE_DURATION: 24 * 60 * 60 * 1000,

  // Nombre maximum de tentatives de récupération
  MAX_RETRIES: 3,

  // Délai entre les tentatives (en ms)
  RETRY_DELAY: 1000,
};

export const STORAGE_KEYS = {
  EVENTS_CACHE: "@schedule_cache",
  CACHE_TIMESTAMP: "@schedule_cache_timestamp",
  BLACKLIST: "@event_blacklist",
  FILTERS: "@event_filters",
  LAST_SYNC: "@last_sync_time",
};

export const REFRESH_INTERVALS = {
  // Intervalle d'actualisation automatique en arrière-plan (en ms)
  AUTO_REFRESH: 6 * 60 * 60 * 1000, // 6 heures
};
