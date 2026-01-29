import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  Alert,
  useColorScheme,
  SafeAreaView,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { CalendarEvent, getEventType } from "../utils/icsParser";
import { addToBlacklist, removeFromBlacklist } from "../utils/storage";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

interface EventDetailModalProps {
  visible: boolean;
  event: CalendarEvent | null;
  isBlacklisted: boolean;
  onClose: () => void;
  onBlacklistChange: (uid: string, isBlacklisted: boolean) => void;
}

export default function EventDetailModal({
  visible,
  event,
  isBlacklisted,
  onClose,
  onBlacklistChange,
}: EventDetailModalProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [loading, setLoading] = useState(false);

  const handleBlacklistToggle = useCallback(async () => {
    if (!event) return;

    setLoading(true);
    try {
      if (isBlacklisted) {
        await removeFromBlacklist(event.uid);
        onBlacklistChange(event.uid, false);
      } else {
        await addToBlacklist(event.uid);
        onBlacklistChange(event.uid, true);
      }
    } catch (err) {
      Alert.alert("Erreur", "Impossible de modifier la liste noire");
    } finally {
      setLoading(false);
    }
  }, [event, isBlacklisted, onBlacklistChange]);

  if (!event) return null;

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

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <SafeAreaView
        style={[
          styles.container,
          { backgroundColor: isDark ? "#000" : "#fff" },
        ]}
      >
        {/* Header */}
        <View
          style={[
            styles.header,
            {
              backgroundColor: isDark ? "#1c1c1e" : "#f5f5f5",
              borderBottomColor: isDark ? "#2c2c2e" : "#e5e5e5",
            },
          ]}
        >
          <TouchableOpacity onPress={onClose}>
            <MaterialIcons
              name="close"
              size={24}
              color={isDark ? "#fff" : "#000"}
            />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: isDark ? "#fff" : "#000" }]}>
            Détails
          </Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Content */}
        <ScrollView
          style={styles.content}
          contentInsetAdjustmentBehavior="automatic"
          showsVerticalScrollIndicator={false}
        >
          {/* Title Section */}
          <View style={styles.titleSection}>
            <View
              style={[
                styles.typeIndicator,
                { backgroundColor: getEventColor(eventType) },
              ]}
            />
            <View style={{ flex: 1 }}>
              <Text
                style={[styles.title, { color: isDark ? "#fff" : "#000" }]}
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
          </View>

          {/* Info Section */}
          <View style={styles.section}>
            {/* Date & Time */}
            <View
              style={[
                styles.infoRow,
                {
                  borderBottomColor: isDark ? "#2c2c2e" : "#e5e5e5",
                },
              ]}
            >
              <View style={styles.infoIcon}>
                <MaterialIcons
                  name="event"
                  size={20}
                  color={getEventColor(eventType)}
                />
              </View>
              <View style={styles.infoContent}>
                <Text style={[styles.infoLabel, { color: isDark ? "#999" : "#666" }]}>
                  Date
                </Text>
                <Text style={[styles.infoValue, { color: isDark ? "#fff" : "#000" }]}>
                  {format(event.dtstart, "EEEE d MMMM yyyy", { locale: fr })}
                </Text>
              </View>
            </View>

            {/* Time */}
            <View
              style={[
                styles.infoRow,
                {
                  borderBottomColor: isDark ? "#2c2c2e" : "#e5e5e5",
                },
              ]}
            >
              <View style={styles.infoIcon}>
                <MaterialIcons
                  name="access-time"
                  size={20}
                  color={getEventColor(eventType)}
                />
              </View>
              <View style={styles.infoContent}>
                <Text style={[styles.infoLabel, { color: isDark ? "#999" : "#666" }]}>
                  Horaire
                </Text>
                <Text style={[styles.infoValue, { color: isDark ? "#fff" : "#000" }]}>
                  {format(event.dtstart, "HH:mm", { locale: fr })} -{" "}
                  {format(event.dtend, "HH:mm", { locale: fr })}
                </Text>
              </View>
            </View>

            {/* Duration */}
            <View
              style={[
                styles.infoRow,
                {
                  borderBottomColor: isDark ? "#2c2c2e" : "#e5e5e5",
                },
              ]}
            >
              <View style={styles.infoIcon}>
                <MaterialIcons
                  name="schedule"
                  size={20}
                  color={getEventColor(eventType)}
                />
              </View>
              <View style={styles.infoContent}>
                <Text style={[styles.infoLabel, { color: isDark ? "#999" : "#666" }]}>
                  Durée
                </Text>
                <Text style={[styles.infoValue, { color: isDark ? "#fff" : "#000" }]}>
                  {Math.floor(
                    (event.dtend.getTime() - event.dtstart.getTime()) /
                      (1000 * 60 * 60)
                  )}h{" "}
                  {Math.floor(
                    ((event.dtend.getTime() - event.dtstart.getTime()) %
                      (1000 * 60 * 60)) /
                      (1000 * 60)
                  )}min
                </Text>
              </View>
            </View>

            {/* Location */}
            {event.location && (
              <View
                style={[
                  styles.infoRow,
                  {
                    borderBottomColor: isDark ? "#2c2c2e" : "#e5e5e5",
                  },
                ]}
              >
                <View style={styles.infoIcon}>
                  <MaterialIcons
                    name="location-on"
                    size={20}
                    color={getEventColor(eventType)}
                  />
                </View>
                <View style={styles.infoContent}>
                  <Text
                    style={[
                      styles.infoLabel,
                      { color: isDark ? "#999" : "#666" },
                    ]}
                  >
                    Lieu
                  </Text>
                  <Text
                    style={[
                      styles.infoValue,
                      { color: isDark ? "#fff" : "#000" },
                    ]}
                  >
                    {event.location}
                  </Text>
                </View>
              </View>
            )}

            {/* Description */}
            {event.description && (
              <View style={styles.infoRow}>
                <View style={styles.infoIcon}>
                  <MaterialIcons
                    name="description"
                    size={20}
                    color={getEventColor(eventType)}
                  />
                </View>
                <View style={styles.infoContent}>
                  <Text
                    style={[
                      styles.infoLabel,
                      { color: isDark ? "#999" : "#666" },
                    ]}
                  >
                    Description
                  </Text>
                  <Text
                    style={[
                      styles.infoValue,
                      { color: isDark ? "#fff" : "#000" },
                    ]}
                  >
                    {event.description}
                  </Text>
                </View>
              </View>
            )}
          </View>
        </ScrollView>

        {/* Footer Buttons */}
        <View
          style={[
            styles.footer,
            {
              borderTopColor: isDark ? "#2c2c2e" : "#e5e5e5",
            },
          ]}
        >
          <TouchableOpacity
            style={[
              styles.button,
              {
                backgroundColor: isBlacklisted ? "#FF3B30" : "#34C759",
              },
            ]}
            onPress={handleBlacklistToggle}
            disabled={loading}
          >
            <MaterialIcons
              name={isBlacklisted ? "visibility-off" : "visibility"}
              size={20}
              color="#fff"
            />
            <Text style={styles.buttonText}>
              {isBlacklisted ? "Afficher" : "Masquer"}
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  content: {
    flex: 1,
  },
  titleSection: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 16,
    gap: 12,
  },
  typeIndicator: {
    width: 4,
    height: 80,
    borderRadius: 2,
    marginTop: 4,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 12,
    letterSpacing: 0.3,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
  },
  section: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  infoRow: {
    flexDirection: "row",
    paddingVertical: 16,
    borderBottomWidth: 1,
    gap: 16,
  },
  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f0f0f0",
    justifyContent: "center",
    alignItems: "center",
  },
  infoContent: {
    flex: 1,
    justifyContent: "center",
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: "500",
    marginBottom: 4,
    letterSpacing: 0.3,
  },
  infoValue: {
    fontSize: 15,
    fontWeight: "500",
    lineHeight: 20,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderTopWidth: 1,
    gap: 12,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 10,
    gap: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
});
