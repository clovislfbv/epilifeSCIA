import { useEffect, useState } from "react";
import { CalendarEvent, parseICS, getEventType } from "../utils/icsParser";
import {
  cacheEvents,
  getCachedEvents,
  getBlacklist,
  getFilters,
  saveFilters,
} from "../utils/storage";
import { API_CONFIG } from "../constants/api";

export function useCalendarEvents() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [filteredEvents, setFilteredEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [blacklist, setBlacklist] = useState<string[]>([]);
  const [filters, setFilters] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);
  const [showHidden, setShowHidden] = useState(false);

  // Fetch events from URL or cache
  const fetchEvents = async (forceRefresh = false) => {
    try {
      setLoading(true);
      setError(null);

      let eventsData: CalendarEvent[] | null = null;

      if (!forceRefresh) {
        eventsData = await getCachedEvents();
      }

      if (!eventsData) {
        const controller = new AbortController();
        const timeoutId = setTimeout(
          () => controller.abort(),
          API_CONFIG.FETCH_TIMEOUT
        );

        const response = await fetch(API_CONFIG.ICS_URL, {
          signal: controller.signal,
        }).finally(() => clearTimeout(timeoutId));
        if (!response.ok) {
          throw new Error(`Failed to fetch calendar: ${response.statusText}`);
        }

        const icsContent = await response.text();
        const parsed = parseICS(icsContent);

        if (parsed.errors.length > 0) {
          console.warn("ICS parsing errors:", parsed.errors);
        }

        eventsData = parsed.events;
        await cacheEvents(eventsData);
      }

      setEvents(eventsData);
      await applyFiltersAndSearch(eventsData);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unknown error occurred"
      );
      // Try to load from cache even on error
      const cachedEvents = await getCachedEvents();
      if (cachedEvents) {
        setEvents(cachedEvents);
        await applyFiltersAndSearch(cachedEvents);
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Load blacklist and filters on mount
  useEffect(() => {
    const loadSettings = async () => {
      const bl = await getBlacklist();
      const f = await getFilters();
      setBlacklist(bl);
      setFilters(f);
    };

    loadSettings();
    fetchEvents();
  }, []);

  // Apply filters and search
  const applyFiltersAndSearch = async (eventsToFilter: CalendarEvent[]) => {
    const bl = await getBlacklist();
    const f = await getFilters();

    let filtered = showHidden
      ? eventsToFilter
      : eventsToFilter.filter((event) => !bl.includes(event.uid));

    // Apply type filters
    if (f.length > 0) {
      filtered = filtered.filter((event) => {
        const type = getEventType(event.summary);
        return f.includes(type);
      });
    }

    // Apply search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (event) =>
          event.summary.toLowerCase().includes(query) ||
          event.location.toLowerCase().includes(query) ||
          event.description.toLowerCase().includes(query)
      );
    }

    setFilteredEvents(filtered);
  };

  // Handle filter changes
  const updateFilters = async (newFilters: string[]) => {
    setFilters(newFilters);
    await saveFilters(newFilters);
    await applyFiltersAndSearch(events);
  };

  // Handle search
  const updateSearch = (query: string) => {
    setSearchQuery(query);
  };

  // Handle refresh
  useEffect(() => {
    if (searchQuery !== undefined || filters.length >= 0 || blacklist.length >= 0) {
      applyFiltersAndSearch(events);
    }
  }, [searchQuery, filters, blacklist, events, showHidden]);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchEvents(true);
  };

  return {
    events: filteredEvents,
    allEvents: events,
    loading,
    error,
    refreshing,
    onRefresh,
    fetchEvents,
    searchQuery,
    setSearchQuery: updateSearch,
    filters,
    setFilters: updateFilters,
    blacklist,
    setBlacklist,
    showHidden,
    setShowHidden,
    getEventType,
  };
}
