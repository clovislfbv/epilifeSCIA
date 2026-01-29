import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, useColorScheme, View, ActivityIndicator } from 'react-native';
import { useCalendarEvents } from '@/hooks/useCalendarEvents';
import WeekView from '@/components/WeekView';
import SearchFilterBar from '@/components/SearchFilterBar';
import { CalendarEvent, getEventType } from '@/utils/icsParser';
import EventDetailModal from '@/components/EventDetailModal';

export default function WeekScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const {
    events,
    loading,
    refreshing,
    onRefresh,
    blacklist,
    setBlacklist,
    searchQuery,
    setSearchQuery,
    filters,
    setFilters,
    showHidden,
    setShowHidden,
  } = useCalendarEvents();

  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [showEventModal, setShowEventModal] = useState(false);
  const [isEventBlacklisted, setIsEventBlacklisted] = useState(false);

  const handleEventLongPress = (event: CalendarEvent) => {
    setSelectedEvent(event);
    setIsEventBlacklisted(blacklist.includes(event.uid));
    setShowEventModal(true);
  };

  const handleBlacklistChange = (uid: string, newIsBlacklisted: boolean) => {
    if (newIsBlacklisted) {
      setBlacklist([...blacklist, uid]);
    } else {
      setBlacklist(blacklist.filter((id) => id !== uid));
    }
    setIsEventBlacklisted(newIsBlacklisted);
  };

  // Get unique event types from events
  const eventTypes = Array.from(
    new Set((events || []).map((event) => getEventType(event.summary)))
  ).sort();

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDark ? '#000' : '#fff' }]}>
      <SearchFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        filters={filters}
        onFiltersChange={setFilters}
        eventTypes={eventTypes}
        showHidden={showHidden}
        onShowHiddenChange={setShowHidden}
      />
      {loading && (!events || events.length === 0) ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={isDark ? '#fff' : '#000'} />
        </View>
      ) : (
        <>
          <WeekView
            events={events || []}
            loading={loading}
            refreshing={refreshing}
            onRefresh={onRefresh}
            onEventLongPress={handleEventLongPress}
            blacklist={blacklist}
            showHidden={showHidden}
            onShowHiddenChange={setShowHidden}
          />
          {selectedEvent && (
            <EventDetailModal
              visible={showEventModal}
              event={selectedEvent}
              isBlacklisted={isEventBlacklisted}
              onClose={() => setShowEventModal(false)}
              onBlacklistChange={handleBlacklistChange}
            />
          )}
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
