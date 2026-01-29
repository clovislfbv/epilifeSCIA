import AsyncStorage from "@react-native-async-storage/async-storage";
import { CalendarEvent } from "./icsParser";

const CACHE_KEY = "@schedule_cache";
const CACHE_TIMESTAMP_KEY = "@schedule_cache_timestamp";
const BLACKLIST_KEY = "@event_blacklist";
const FILTERS_KEY = "@event_filters";

const CACHE_DURATION = 24 * 60 * 60 * 1000; // 24 hours

export async function cacheEvents(events: CalendarEvent[]): Promise<void> {
  try {
    await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(events));
    await AsyncStorage.setItem(
      CACHE_TIMESTAMP_KEY,
      JSON.stringify(Date.now())
    );
  } catch (err) {
    console.error("Error caching events:", err);
  }
}

export async function getCachedEvents(): Promise<CalendarEvent[] | null> {
  try {
    const cached = await AsyncStorage.getItem(CACHE_KEY);
    const timestamp = await AsyncStorage.getItem(CACHE_TIMESTAMP_KEY);

    if (!cached || !timestamp) {
      return null;
    }

    const cacheTime = JSON.parse(timestamp);
    if (Date.now() - cacheTime > CACHE_DURATION) {
      // Cache expired
      await clearCache();
      return null;
    }

    return JSON.parse(cached).map((event: any) => ({
      ...event,
      dtstart: new Date(event.dtstart),
      dtend: new Date(event.dtend),
    }));
  } catch (err) {
    console.error("Error retrieving cached events:", err);
    return null;
  }
}

export async function clearCache(): Promise<void> {
  try {
    await AsyncStorage.removeItem(CACHE_KEY);
    await AsyncStorage.removeItem(CACHE_TIMESTAMP_KEY);
  } catch (err) {
    console.error("Error clearing cache:", err);
  }
}

// Blacklist management
export async function addToBlacklist(eventUid: string): Promise<void> {
  try {
    const blacklist = await getBlacklist();
    if (!blacklist.includes(eventUid)) {
      blacklist.push(eventUid);
      await saveBlacklist(blacklist);
    }
  } catch (err) {
    console.error("Error adding to blacklist:", err);
  }
}

export async function removeFromBlacklist(eventUid: string): Promise<void> {
  try {
    const blacklist = await getBlacklist();
    const filtered = blacklist.filter((uid) => uid !== eventUid);
    await saveBlacklist(filtered);
  } catch (err) {
    console.error("Error removing from blacklist:", err);
  }
}

export async function saveBlacklist(blacklist: string[]): Promise<void> {
  try {
    await AsyncStorage.setItem(BLACKLIST_KEY, JSON.stringify(blacklist));
  } catch (err) {
    console.error("Error saving blacklist:", err);
  }
}

export async function getBlacklist(): Promise<string[]> {
  try {
    const blacklist = await AsyncStorage.getItem(BLACKLIST_KEY);
    return blacklist ? JSON.parse(blacklist) : [];
  } catch (err) {
    console.error("Error retrieving blacklist:", err);
    return [];
  }
}

// Filters management
export async function saveFilters(filters: string[]): Promise<void> {
  try {
    await AsyncStorage.setItem(FILTERS_KEY, JSON.stringify(filters));
  } catch (err) {
    console.error("Error saving filters:", err);
  }
}

export async function getFilters(): Promise<string[]> {
  try {
    const filters = await AsyncStorage.getItem(FILTERS_KEY);
    return filters ? JSON.parse(filters) : [];
  } catch (err) {
    console.error("Error retrieving filters:", err);
    return [];
  }
}

export async function isEventBlacklisted(eventUid: string): Promise<boolean> {
  const blacklist = await getBlacklist();
  return blacklist.includes(eventUid);
}
