import React, { useCallback, useMemo, useRef, useState } from "react";
import {
  Dimensions,
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  useColorScheme,
} from "react-native";
import {
  addWeeks,
  endOfWeek,
  format,
  isSameDay,
  startOfWeek,
} from "date-fns";
import { fr } from "date-fns/locale";
import { CalendarEvent } from "../utils/icsParser";
import EventCard from "./EventCard";
import { MaterialIcons } from "@expo/vector-icons";

interface WeekViewProps {
  events: CalendarEvent[];
  loading: boolean;
  refreshing: boolean;
  onRefresh: () => void;
  onEventLongPress: (event: CalendarEvent) => void;
  blacklist: string[];
  showHidden?: boolean;
  onShowHiddenChange?: (show: boolean) => void;
}

export default function WeekView({
  events,
  loading,
  refreshing,
  onRefresh,
  onEventLongPress,
  blacklist,
  showHidden,
  onShowHiddenChange,
}: WeekViewProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [weekOffset, setWeekOffset] = useState(0);

  const pagerRef = useRef<ScrollView | null>(null);
  const pageWidth = Dimensions.get("window").width;

  const getWeekRange = useCallback((offset: number) => {
    const base = addWeeks(new Date(), offset);
    const start = startOfWeek(base, { weekStartsOn: 1 });
    const end = endOfWeek(base, { weekStartsOn: 1 });
    end.setHours(23, 59, 59, 999);
    return { weekStart: start, weekEnd: end };
  }, []);

  const { weekStart, weekEnd } = useMemo(
    () => getWeekRange(weekOffset),
    [getWeekRange, weekOffset]
  );

  const pageOffsets = useMemo(
    () => [weekOffset - 1, weekOffset, weekOffset + 1],
    [weekOffset]
  );

  const safeEvents = useMemo(() => (Array.isArray(events) ? events : []), [events]);

  const getWeekEvents = useCallback(
    (offset: number) => {
      const { weekStart: start, weekEnd: end } = getWeekRange(offset);
      return safeEvents
        .filter((event) => event.dtstart >= start && event.dtstart <= end)
        .slice()
        .sort((a, b) => a.dtstart.getTime() - b.dtstart.getTime());
    },
    [getWeekRange, safeEvents]
  );

  const groupByDay = useCallback((weekEvents: CalendarEvent[]) => {
    const map = new Map<string, { date: Date; events: CalendarEvent[] }>();

    for (const event of weekEvents) {
      const dayKey = format(event.dtstart, "yyyy-MM-dd");
      const existing = map.get(dayKey);
      if (existing) {
        existing.events.push(event);
      } else {
        map.set(dayKey, {
          date: new Date(
            event.dtstart.getFullYear(),
            event.dtstart.getMonth(),
            event.dtstart.getDate()
          ),
          events: [event],
        });
      }
    }

    return Array.from(map.values())
      .sort((a, b) => a.date.getTime() - b.date.getTime())
      .map((group) => ({
        ...group,
        events: group.events
          .slice()
          .sort((a, b) => a.dtstart.getTime() - b.dtstart.getTime()),
      }));
  }, []);

  const renderWeekPage = useCallback(
    (offset: number) => {
      const weekEvents = getWeekEvents(offset);
      const dayGroups = groupByDay(weekEvents);

      return (
        <ScrollView
          key={offset}
          style={{ width: pageWidth }}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={isDark ? "#fff" : "#000"}
            />
          }
          contentInsetAdjustmentBehavior="automatic"
        >
          {weekEvents.length === 0 && !loading ? (
            <View style={styles.emptyContainer}>
              <Text
                style={[
                  styles.emptyText,
                  { color: isDark ? "#999" : "#666" },
                ]}
              >
                Aucun événement cette semaine
              </Text>
            </View>
          ) : (
            dayGroups.map((day) => (
              <View key={format(day.date, "yyyy-MM-dd")}>
                <View
                  style={[
                    styles.dayHeader,
                    { backgroundColor: isDark ? "#1c1c1e" : "#f2f2f7" },
                  ]}
                >
                  <Text
                    style={[
                      styles.dayHeaderText,
                      { color: isDark ? "#fff" : "#000" },
                    ]}
                  >
                    {format(day.date, "EEEE d MMMM", { locale: fr })}
                    {isSameDay(day.date, new Date()) ? " (aujourd'hui)" : ""}
                  </Text>
                  <Text
                    style={[
                      styles.eventCountText,
                      { color: isDark ? "#999" : "#666" },
                    ]}
                  >
                    {day.events.length} événement{day.events.length > 1 ? "s" : ""}
                  </Text>
                </View>
                <View style={styles.eventsContainer}>
                  {day.events.map((event, index) => (
                    <EventCard
                      key={event.uid}
                      event={event}
                      isBlacklisted={blacklist.includes(event.uid)}
                      onPress={() => onEventLongPress(event)}
                      onLongPress={() => onEventLongPress(event)}
                      isFirstInSection={index === 0}
                    />
                  ))}
                </View>
              </View>
            ))
          )}
        </ScrollView>
      );
    },
    [
      blacklist,
      getWeekEvents,
      groupByDay,
      isDark,
      loading,
      onEventLongPress,
      onRefresh,
      pageWidth,
      refreshing,
    ]
  );

  const handlePagerEnd = useCallback(
    (e: any) => {
      const x = e?.nativeEvent?.contentOffset?.x ?? 0;
      const pageIndex = Math.round(x / pageWidth);

      if (pageIndex === 0) {
        setWeekOffset((v) => v - 1);
        requestAnimationFrame(() =>
          pagerRef.current?.scrollTo({ x: pageWidth, animated: false })
        );
      } else if (pageIndex === 2) {
        setWeekOffset((v) => v + 1);
        requestAnimationFrame(() =>
          pagerRef.current?.scrollTo({ x: pageWidth, animated: false })
        );
      }
    },
    [pageWidth]
  );

  return (
    <View style={[styles.container, { backgroundColor: isDark ? "#000" : "#fff" }]}>
      <View
        style={[
          styles.weekHeader,
          { backgroundColor: isDark ? "#1c1c1e" : "#f2f2f7" },
        ]}
      >
        <View style={styles.weekHeaderRow}>
          <Text style={[styles.weekTitle, { color: isDark ? "#fff" : "#000" }]}>
            Semaine
          </Text>
          <View style={styles.weekControls}>
            <Text
              style={[styles.todayButton, { color: isDark ? "#7aa2ff" : "#2563eb" }]}
              onPress={() => setWeekOffset(0)}
            >
              Aujourd'hui
            </Text>

            {onShowHiddenChange ? (
              <MaterialIcons
                name={showHidden ? "visibility" : "visibility-off"}
                size={20}
                color={showHidden ? "#34C759" : isDark ? "#999" : "#666"}
                onPress={() => onShowHiddenChange(!showHidden)}
              />
            ) : null}

            <MaterialIcons
              name="swipe"
              size={20}
              color={isDark ? "#999" : "#666"}
            />
          </View>
        </View>
        <Text style={[styles.weekRange, { color: isDark ? "#999" : "#666" }]}>
          {format(weekStart, "d MMM", { locale: fr })} –{" "}
          {format(weekEnd, "d MMM yyyy", { locale: fr })}
        </Text>
      </View>

      <ScrollView
        ref={pagerRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        directionalLockEnabled
        onMomentumScrollEnd={handlePagerEnd}
        contentOffset={{ x: pageWidth, y: 0 }}
      >
        {pageOffsets.map((offset) => renderWeekPage(offset))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  weekHeader: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#2c2c2e",
  },
  weekHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  weekTitle: {
    fontSize: 20,
    fontWeight: "700",
  },
  weekControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  todayButton: {
    fontSize: 14,
    fontWeight: "600",
  },
  chevrons: {
    flexDirection: "row",
    alignItems: "center",
  },
  weekRange: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: "500",
  },
  dayHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  dayHeaderText: {
    fontSize: 17,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  eventCountText: {
    fontSize: 13,
    fontWeight: "500",
  },
  eventsContainer: {
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  emptyContainer: {
    marginTop: 100,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    fontWeight: "500",
  },
});
