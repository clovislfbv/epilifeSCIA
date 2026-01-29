import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  RefreshControl,
  SectionList,
  SectionListRenderItem,
  useColorScheme,
} from "react-native";
import { formatDate, isToday, isTomorrow } from "date-fns";
import { fr } from "date-fns/locale";
import { CalendarEvent } from "../utils/icsParser";
import Colors from "../constants/Colors";
import EventCard from "./EventCard";

interface ListViewProps {
  events: CalendarEvent[];
  loading: boolean;
  refreshing: boolean;
  onRefresh: () => void;
  onEventLongPress: (event: CalendarEvent) => void;
  onEventPress?: (event: CalendarEvent) => void;
  blacklist: string[];
}

interface SectionData {
  title: string;
  data: CalendarEvent[];
}

export default function ListView({
  events,
  loading,
  refreshing,
  onRefresh,
  onEventLongPress,
  onEventPress,
  blacklist,
}: ListViewProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const groupEventsByDate = (allEvents: CalendarEvent[]): SectionData[] => {
    if (!allEvents || allEvents.length === 0) {
      return [];
    }

    const grouped: { [key: string]: CalendarEvent[] } = {};

    allEvents.forEach((event) => {
      const dateKey = formatDate(event.dtstart, "yyyy-MM-dd");
      if (!grouped[dateKey]) {
        grouped[dateKey] = [];
      }
      grouped[dateKey].push(event);
    });

    return Object.entries(grouped)
      .sort((a, b) => new Date(a[0]).getTime() - new Date(b[0]).getTime())
      .map(([dateKey, dateEvents]) => {
        const date = new Date(dateKey);
        let title = formatDate(date, "EEEE d MMMM", { locale: fr });

        if (isToday(date)) {
          title = "Aujourd'hui";
        } else if (isTomorrow(date)) {
          title = "Demain";
        }

        return {
          title,
          data: dateEvents.sort(
            (a, b) => a.dtstart.getTime() - b.dtstart.getTime()
          ),
        };
      });
  };

  const sections = groupEventsByDate(events || []);

  const renderSectionHeader = ({ section }: { section: SectionData }) => (
    <View style={[styles.sectionHeader, { backgroundColor: isDark ? "#1c1c1e" : "#f2f2f7" }]}>
      <Text style={[styles.sectionTitle, { color: isDark ? "#fff" : "#000" }]}>
        {section.title}
      </Text>
    </View>
  );

  const renderEvent: SectionListRenderItem<CalendarEvent> = ({ item, section, index }) => (
    <EventCard
      event={item}
      isBlacklisted={blacklist.includes(item.uid)}
      onPress={onEventPress ? () => onEventPress(item) : undefined}
      onLongPress={() => onEventLongPress(item)}
      isFirstInSection={index === 0}
    />
  );

  const renderSectionFooter = () => <View style={styles.sectionFooter} />;

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: isDark ? "#000" : "#fff" }]}>
      {!events || events.length === 0 && !loading ? (
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: isDark ? "#999" : "#666" }]}>
            Aucun événement trouvé
          </Text>
        </View>
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={(item, index) => item.uid + index}
          renderItem={renderEvent}
          renderSectionHeader={renderSectionHeader}
          renderSectionFooter={renderSectionFooter}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={isDark ? "#fff" : "#000"}
            />
          }
          contentInsetAdjustmentBehavior="automatic"
          stickySectionHeadersEnabled
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  sectionFooter: {
    height: 12,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    fontWeight: "500",
  },
});
