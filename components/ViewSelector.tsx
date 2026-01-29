import React from "react";
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  useColorScheme,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

type ViewType = "list" | "week" | "month";

interface ViewSelectorProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
}

export default function ViewSelector({
  currentView,
  onViewChange,
}: ViewSelectorProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const views: { type: ViewType; icon: string; label: string }[] = [
    { type: "list", icon: "list", label: "Liste" },
    { type: "week", icon: "event", label: "Semaine" },
    { type: "month", icon: "calendar-month", label: "Mois" },
  ];

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDark ? "#1c1c1e" : "#f5f5f5" },
      ]}
    >
      {views.map((view) => (
        <TouchableOpacity
          key={view.type}
          style={[
            styles.button,
            {
              backgroundColor:
                currentView === view.type
                  ? isDark
                    ? "#2c2c2e"
                    : "#fff"
                  : "transparent",
            },
          ]}
          onPress={() => onViewChange(view.type)}
        >
          <MaterialIcons
            name={view.icon as any}
            size={20}
            color={
              currentView === view.type
                ? "#34C759"
                : isDark
                  ? "#666"
                  : "#999"
            }
          />
          <Text
            style={[
              styles.label,
              {
                color:
                  currentView === view.type
                    ? "#34C759"
                    : isDark
                      ? "#666"
                      : "#999",
              },
            ]}
          >
            {view.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: 8,
    paddingVertical: 8,
    gap: 8,
  },
  button: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    gap: 6,
  },
  label: {
    fontSize: 12,
    fontWeight: "500",
  },
});
