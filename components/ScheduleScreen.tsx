import React, { useState, useEffect } from "react";
import {
  View,
  StyleSheet,
  useColorScheme,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useCalendarEvents } from "../hooks/useCalendarEvents";
import { getEventType } from "../utils/icsParser";
import { addToBlacklist, removeFromBlacklist } from "../utils/storage";
import ListView from "../components/ListView";
import WeekView from "../components/WeekView";
import MonthView from "../components/MonthView";
import SearchFilterBar from "../components/SearchFilterBar";
import EventDetailModal from "../components/EventDetailModal";
import ViewSelector from "../components/ViewSelector";
import { CalendarEvent } from "../utils/icsParser";

type ViewType = "list" | "week" | "month";

export default function ScheduleScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const {
    events,
    loading,
    error,
    refreshing,
    onRefresh,
    searchQuery,
    setSearchQuery,
    filters,
    setFilters,
    blacklist,
    setBlacklist,
    showHidden,
    setShowHidden,
    getEventType,
  } = useCalendarEvents();

  const [currentView, setCurrentView] = useState<ViewType>("list");
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [showEventModal, setShowEventModal] = useState(false);
  const [isEventBlacklisted, setIsEventBlacklisted] = useState(false);

  useEffect(() => {
    if (error) {
      Alert.alert("Erreur", error);
    }
  }, [error]);

  const handleEventLongPress = async (event: CalendarEvent) => {
    setSelectedEvent(event);
    const isBlacklisted = blacklist.includes(event.uid);
    setIsEventBlacklisted(isBlacklisted);
    setShowEventModal(true);
  };

  const handleBlacklistChange = async (uid: string, newIsBlacklisted: boolean) => {
    if (newIsBlacklisted) {
      setBlacklist([...blacklist, uid]);
    } else {
      setBlacklist(blacklist.filter((id) => id !== uid));
    }
    setIsEventBlacklisted(newIsBlacklisted);
  };

  // Get unique event types from events
  const eventTypes = Array.from(
    new Set(events.map((event) => getEventType(event.summary)))
  ).sort();

  return (
    <View style={[styles.container, { backgroundColor: isDark ? "#000" : "#fff" }]}>
      {loading && events.length === 0 ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={isDark ? "#fff" : "#000"} />
        </View>
      ) : (
        <>
          <SearchFilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            filters={filters}
            onFiltersChange={setFilters}
            eventTypes={eventTypes}
            showHidden={showHidden}
            onShowHiddenChange={setShowHidden}
          />

          <ViewSelector currentView={currentView} onViewChange={setCurrentView} />

          {currentView === "list" && (
            <ListView
              events={events}
              loading={loading}
              refreshing={refreshing}
              onRefresh={onRefresh}
              onEventLongPress={handleEventLongPress}
              blacklist={blacklist}
            />
          )}

          {currentView === "week" && (
            <WeekView
              events={events}
              loading={loading}
              refreshing={refreshing}
              onRefresh={onRefresh}
              onEventLongPress={handleEventLongPress}
              blacklist={blacklist}
            />
          )}

          {currentView === "month" && (
            <MonthView
              events={events}
              loading={loading}
              refreshing={refreshing}
              onRefresh={onRefresh}
              onEventLongPress={handleEventLongPress}
              blacklist={blacklist}
            />
          )}

          <EventDetailModal
            visible={showEventModal}
            event={selectedEvent}
            isBlacklisted={isEventBlacklisted}
            onClose={() => setShowEventModal(false)}
            onBlacklistChange={handleBlacklistChange}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
