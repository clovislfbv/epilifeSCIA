import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  useColorScheme,
} from "react-native";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { CalendarEvent, getEventType } from "../utils/icsParser";
import { MaterialIcons } from "@expo/vector-icons";

interface EventCardProps {
  event: CalendarEvent;
  isBlacklisted: boolean;
  onLongPress: () => void;
  onPress?: () => void;
  isFirstInSection?: boolean;
}

export default function EventCard({
  event,
  isBlacklisted,
  onLongPress,
  onPress,
  isFirstInSection = false,
}: EventCardProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const eventType = getEventType(event.summary);

  const getEventColor = (type: string) => {
    switch (type) {
      case "Cours":
        return "#3B82F6";
      case "Projet":
        return "#10B981";
      case "Conférence":
        return "#8B5CF6";
      case "Atelier":
        return "#F59E0B";
      default:
        return "#6B7280";
    }
  };

  const formatTimeRange = (start: Date, end: Date) => {
    return `${format(start, "HH:mm", { locale: fr })} - ${format(end, "HH:mm", { locale: fr })}`;
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.7}
      style={[
        styles.container,
        isFirstInSection && styles.firstInSection,
        {
          backgroundColor: isDark ? "#1c1c1e" : "#f5f5f5",
          borderLeftColor: getEventColor(eventType),
          opacity: isBlacklisted ? 0.5 : 1,
        },
      ]}
    >
      <View style={styles.content}>
        <View style={styles.header}>
          <Text
            style={[styles.title, { color: isDark ? "#fff" : "#000" }]}
            numberOfLines={2}
          >
            {event.summary}
          </Text>
          <View
            style={[
              styles.badge,
              { backgroundColor: getEventColor(eventType) + "20" },
            ]}
          >
            <Text
              style={[
                styles.badgeText,
                { color: getEventColor(eventType) },
              ]}
            >
              {eventType}
            </Text>
          </View>
        </View>

        <View style={styles.details}>
          <View style={styles.detailRow}>
            <MaterialIcons
              name="access-time"
              size={14}
              color={isDark ? "#999" : "#666"}
              style={styles.icon}
            />
            <Text style={[styles.detailText, { color: isDark ? "#999" : "#666" }]}>
              {formatTimeRange(event.dtstart, event.dtend)}
            </Text>
          </View>

          {event.location && (
            <View style={styles.detailRow}>
              <MaterialIcons
                name="location-on"
                size={14}
                color={isDark ? "#999" : "#666"}
                style={styles.icon}
              />
              <Text
                style={[styles.detailText, { color: isDark ? "#999" : "#666" }]}
                numberOfLines={1}
              >
                {event.location}
              </Text>
            </View>
          )}
        </View>

        {isBlacklisted && (
          <View style={styles.blacklistedBadge}>
            <MaterialIcons name="visibility-off" size={12} color="#999" />
            <Text style={styles.blacklistedText}>Masqué</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderLeftWidth: 4,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    paddingLeft: 12,
  },
  firstInSection: {
    marginTop: 8,
  },
  content: {
    gap: 8,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
  },
  title: {
    fontSize: 15,
    fontWeight: "600",
    flex: 1,
    letterSpacing: 0.3,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    minWidth: 60,
    alignItems: "center",
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "600",
    textAlign: "center",
  },
  details: {
    gap: 6,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  icon: {
    width: 14,
  },
  detailText: {
    fontSize: 13,
    flex: 1,
  },
  blacklistedBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingTop: 8,
    marginTop: 8,
    borderTopWidth: 0.5,
    borderTopColor: "#999",
  },
  blacklistedText: {
    fontSize: 12,
    color: "#999",
  },
});
