import React, { useCallback, useMemo, useRef, useState } from "react";
import {
  Dimensions,
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Modal,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  useColorScheme,
} from "react-native";
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { fr } from "date-fns/locale";
import { CalendarEvent } from "../utils/icsParser";
import EventCard from "./EventCard";

interface MonthViewProps {
  events: CalendarEvent[];
  loading: boolean;
  refreshing: boolean;
  onRefresh: () => void;
  onEventLongPress: (event: CalendarEvent) => void;
  blacklist: string[];
}

export default function MonthView({
  events,
  loading,
  refreshing,
  onRefresh,
  onEventLongPress,
  blacklist,
}: MonthViewProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const [monthOffset, setMonthOffset] = useState(0);
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  const [showDayModal, setShowDayModal] = useState(false);

  const pagerRef = useRef<ScrollView | null>(null);
  const pageWidth = Dimensions.get("window").width;

  const safeEvents = useMemo(() => (Array.isArray(events) ? events : []), [events]);

  const getMonthBase = useCallback((offset: number) => addMonths(new Date(), offset), []);

  const baseMonth = useMemo(() => getMonthBase(monthOffset), [getMonthBase, monthOffset]);

  const pageOffsets = useMemo(
    () => [monthOffset - 1, monthOffset, monthOffset + 1],
    [monthOffset]
  );

  const getCalendarDaysForMonth = useCallback((monthDate: Date) => {
    const monthStart = startOfMonth(monthDate);
    const monthEnd = endOfMonth(monthDate);
    const gridStart = startOfWeek(monthStart, { weekStartsOn: 1 });
    const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });
    return eachDayOfInterval({ start: gridStart, end: gridEnd });
  }, []);

  const getEventsForDay = useCallback(
    (date: Date) => {
      const dateStr = format(date, "yyyy-MM-dd");
      return safeEvents
        .filter((event) => format(event.dtstart, "yyyy-MM-dd") === dateStr)
        .slice()
        .sort((a, b) => a.dtstart.getTime() - b.dtstart.getTime());
    },
    [safeEvents]
  );

  const weekDays = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

  const openDay = useCallback((day: Date) => {
    setSelectedDay(day);
    setShowDayModal(true);
  }, []);

  const closeDayModal = useCallback(() => {
    setShowDayModal(false);
  }, []);

  const selectedDayEvents = useMemo(
    () => (selectedDay ? getEventsForDay(selectedDay) : []),
    [getEventsForDay, selectedDay]
  );

  const renderMonthPage = useCallback(
    (offset: number) => {
      const monthDate = getMonthBase(offset);
      const calendarDays = getCalendarDaysForMonth(monthDate);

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
          {/* Week days header */}
          <View style={styles.weekDaysContainer}>
            {weekDays.map((day, index) => (
              <View key={index} style={styles.weekDayCell}>
                <Text
                  style={[
                    styles.weekDayText,
                    { color: isDark ? "#999" : "#666" },
                  ]}
                >
                  {day}
                </Text>
              </View>
            ))}
          </View>

          {/* Calendar grid */}
          <View style={styles.calendarGrid}>
            {calendarDays.map((day, index) => {
              const dayEvents = getEventsForDay(day);
              const isCurrentMonth = isSameMonth(day, monthDate);

              return (
                <TouchableOpacity
                  key={`${format(day, "yyyy-MM-dd")}-${index}`}
                  activeOpacity={0.85}
                  onPress={() => openDay(day)}
                  style={[
                    styles.dayCell,
                    {
                      backgroundColor: isDark ? "#1c1c1e" : "#f2f2f7",
                      opacity: isCurrentMonth ? 1 : 0.35,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.dayNumber,
                      { color: isDark ? "#fff" : "#000" },
                    ]}
                  >
                    {format(day, "d")}
                  </Text>
                  {dayEvents.length > 0 && (
                    <View style={styles.eventDots}>
                      {dayEvents.slice(0, 3).map((_, i) => (
                        <View
                          key={i}
                          style={[
                            styles.eventDot,
                            {
                              backgroundColor:
                                i === 0
                                  ? "#34C759"
                                  : i === 1
                                    ? "#FF9500"
                                    : "#FF3B30",
                            },
                          ]}
                        />
                      ))}
                      {dayEvents.length > 3 && (
                        <Text style={styles.moreText}>+{dayEvents.length - 3}</Text>
                      )}
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Legend */}
          <View style={styles.legendContainer}>
            <Text
              style={[
                styles.legendTitle,
                { color: isDark ? "#fff" : "#000" },
              ]}
            >
              Événements du mois
            </Text>
            <Text
              style={[
                styles.legendText,
                { color: isDark ? "#999" : "#666" },
              ]}
            >
              Total: {safeEvents.length} événement{safeEvents.length > 1 ? "s" : ""}
            </Text>
          </View>
        </ScrollView>
      );
    },
    [
      getCalendarDaysForMonth,
      getEventsForDay,
      getMonthBase,
      isDark,
      openDay,
      onRefresh,
      pageWidth,
      refreshing,
      safeEvents.length,
    ]
  );

  const handlePagerEnd = useCallback(
    (e: any) => {
      const x = e?.nativeEvent?.contentOffset?.x ?? 0;
      const pageIndex = Math.round(x / pageWidth);

      if (pageIndex === 0) {
        setMonthOffset((v) => v - 1);
        requestAnimationFrame(() =>
          pagerRef.current?.scrollTo({ x: pageWidth, animated: false })
        );
      } else if (pageIndex === 2) {
        setMonthOffset((v) => v + 1);
        requestAnimationFrame(() =>
          pagerRef.current?.scrollTo({ x: pageWidth, animated: false })
        );
      }
    },
    [pageWidth]
  );

  const handleToday = useCallback(() => {
    setMonthOffset(0);
    requestAnimationFrame(() =>
      pagerRef.current?.scrollTo({ x: pageWidth, animated: false })
    );
  }, [pageWidth]);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: isDark ? "#000" : "#fff" }]}
    >
      <View style={styles.monthHeader}>
        <Text style={[styles.monthTitle, { color: isDark ? "#fff" : "#000" }]}>
          {format(baseMonth, "MMMM yyyy", { locale: fr })}
        </Text>
        <Text
          style={[styles.todayLink, { color: isDark ? "#7aa2ff" : "#2563eb" }]}
          onPress={handleToday}
        >
          Aujourd'hui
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
        {pageOffsets.map((offset) => renderMonthPage(offset))}
      </ScrollView>

      <Modal
        visible={showDayModal}
        transparent
        animationType="slide"
        onRequestClose={closeDayModal}
      >
        <SafeAreaView
          style={[
            styles.dayModalContainer,
            { backgroundColor: isDark ? "rgba(0,0,0,0.55)" : "rgba(0,0,0,0.35)" },
          ]}
        >
          <View
            style={[
              styles.dayModalCard,
              { backgroundColor: isDark ? "#0b0b0c" : "#fff" },
            ]}
          >
            <View
              style={[
                styles.dayModalHeader,
                { borderBottomColor: isDark ? "#2c2c2e" : "#e5e5e5" },
              ]}
            >
              <Text style={[styles.dayModalTitle, { color: isDark ? "#fff" : "#000" }]}>
                {selectedDay
                  ? format(selectedDay, "EEEE d MMMM", { locale: fr })
                  : "Événements"}
              </Text>
              <Text style={styles.dayModalClose} onPress={closeDayModal}>
                Fermer
              </Text>
            </View>

            <ScrollView
              contentInsetAdjustmentBehavior="automatic"
              showsVerticalScrollIndicator={false}
            >
              {selectedDayEvents.length === 0 && !loading ? (
                <View style={styles.dayModalEmpty}>
                  <Text style={{ color: isDark ? "#999" : "#666" }}>
                    Aucun événement ce jour-là
                  </Text>
                </View>
              ) : (
                <View style={styles.dayModalEvents}>
                  {selectedDayEvents.map((event, index) => (
                    <EventCard
                      key={event.uid}
                      event={event}
                      isBlacklisted={blacklist.includes(event.uid)}
                      onPress={() => {
                        closeDayModal();
                        onEventLongPress(event);
                      }}
                      onLongPress={() => {
                        closeDayModal();
                        onEventLongPress(event);
                      }}
                      isFirstInSection={index === 0}
                    />
                  ))}
                </View>
              )}
            </ScrollView>
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  monthHeader: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 10,
    alignItems: "center",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#2c2c2e",
  },
  monthTitle: {
    fontSize: 28,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  todayLink: {
    marginTop: 6,
    fontSize: 14,
    fontWeight: "600",
  },
  weekDaysContainer: {
    flexDirection: "row",
    paddingHorizontal: 8,
    marginBottom: 8,
  },
  weekDayCell: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
  },
  weekDayText: {
    fontSize: 12,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  calendarGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 8,
    marginBottom: 20,
  },
  dayCell: {
    width: "14.28%", // 7 days in a row
    aspectRatio: 1,
    padding: 8,
    margin: 2,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  dayNumber: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 4,
  },
  eventDots: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },
  eventDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
  },
  moreText: {
    fontSize: 9,
    color: "#666",
    marginLeft: 2,
  },
  legendContainer: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  legendTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
  legendText: {
    fontSize: 14,
  },
  dayModalContainer: {
    flex: 1,
    justifyContent: "flex-end",
  },
  dayModalCard: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: "80%",
    overflow: "hidden",
  },
  dayModalHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  dayModalTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  dayModalClose: {
    fontSize: 15,
    fontWeight: "600",
    color: "#2563eb",
  },
  dayModalEmpty: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  dayModalEvents: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
});
