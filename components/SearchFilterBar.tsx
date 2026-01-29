import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Modal,
  useColorScheme,
  SafeAreaView,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

interface SearchFilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  filters: string[];
  onFiltersChange: (filters: string[]) => void;
  eventTypes: string[];
  showHidden?: boolean;
  onShowHiddenChange?: (show: boolean) => void;
}

export default function SearchFilterBar({
  searchQuery,
  onSearchChange,
  filters,
  onFiltersChange,
  eventTypes,
  showHidden,
  onShowHiddenChange,
}: SearchFilterBarProps) {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const [showFilterModal, setShowFilterModal] = React.useState(false);

  const toggleFilter = (type: string) => {
    if (filters.includes(type)) {
      onFiltersChange(filters.filter((t) => t !== type));
    } else {
      onFiltersChange([...filters, type]);
    }
  };

  return (
    <>
      <View style={[styles.container, { backgroundColor: isDark ? "#1c1c1e" : "#f5f5f5" }]}>
        {/* Search Bar */}
        <View
          style={[
            styles.searchBar,
            { backgroundColor: isDark ? "#2c2c2e" : "#fff" },
          ]}
        >
          <MaterialIcons
            name="search"
            size={20}
            color={isDark ? "#999" : "#ccc"}
          />
          <TextInput
            style={[styles.searchInput, { color: isDark ? "#fff" : "#000" }]}
            placeholder="Rechercher un événement..."
            placeholderTextColor={isDark ? "#666" : "#999"}
            value={searchQuery}
            onChangeText={onSearchChange}
          />
          {searchQuery ? (
            <TouchableOpacity onPress={() => onSearchChange("")}>
              <MaterialIcons name="close" size={20} color={isDark ? "#999" : "#ccc"} />
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Filter Button */}
        <TouchableOpacity
          style={[
            styles.filterButton,
            { backgroundColor: isDark ? "#2c2c2e" : "#fff" },
          ]}
          onPress={() => setShowFilterModal(true)}
        >
          <MaterialIcons
            name="filter-list"
            size={20}
            color={isDark ? "#fff" : "#000"}
          />
          {filters.length > 0 && (
            <View style={styles.filterBadge}>
              <Text style={styles.filterBadgeText}>{filters.length}</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Show hidden (blacklisted) toggle */}
        {onShowHiddenChange ? (
          <TouchableOpacity
            style={[
              styles.filterButton,
              { backgroundColor: isDark ? "#2c2c2e" : "#fff" },
            ]}
            onPress={() => onShowHiddenChange(!showHidden)}
          >
            <MaterialIcons
              name={showHidden ? "visibility" : "visibility-off"}
              size={20}
              color={showHidden ? "#34C759" : isDark ? "#fff" : "#000"}
            />
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Filter Modal */}
      <Modal
        visible={showFilterModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowFilterModal(false)}
      >
        <SafeAreaView
          style={[
            styles.modalContainer,
            { backgroundColor: isDark ? "#000" : "#fff" },
          ]}
        >
          <View style={styles.modalHeader}>
            <Text
              style={[styles.modalTitle, { color: isDark ? "#fff" : "#000" }]}
            >
              Filtrer par type
            </Text>
            <TouchableOpacity onPress={() => setShowFilterModal(false)}>
              <MaterialIcons
                name="close"
                size={24}
                color={isDark ? "#fff" : "#000"}
              />
            </TouchableOpacity>
          </View>

          <ScrollView
            style={styles.filterList}
            contentInsetAdjustmentBehavior="automatic"
          >
            {eventTypes.map((type) => (
              <TouchableOpacity
                key={type}
                style={[
                  styles.filterItem,
                  {
                    backgroundColor: isDark ? "#1c1c1e" : "#f5f5f5",
                    borderBottomColor: isDark ? "#2c2c2e" : "#e5e5e5",
                  },
                ]}
                onPress={() => toggleFilter(type)}
              >
                <View
                  style={[
                    styles.checkbox,
                    {
                      borderColor: isDark ? "#666" : "#999",
                      backgroundColor: filters.includes(type)
                        ? "#34C759"
                        : "transparent",
                    },
                  ]}
                >
                  {filters.includes(type) && (
                    <MaterialIcons name="check" size={16} color="#fff" />
                  )}
                </View>
                <Text style={[styles.filterName, { color: isDark ? "#fff" : "#000" }]}>
                  {type}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {filters.length > 0 && (
            <TouchableOpacity
              style={styles.clearButton}
              onPress={() => onFiltersChange([])}
            >
              <Text style={styles.clearButtonText}>Réinitialiser les filtres</Text>
            </TouchableOpacity>
          )}
        </SafeAreaView>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingHorizontal: 12,
    paddingVertical: 12,
    gap: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    borderRadius: 10,
    paddingVertical: 10,
  },
  searchInput: {
    flex: 1,
    marginHorizontal: 8,
    fontSize: 15,
  },
  filterButton: {
    width: 44,
    height: 44,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  filterBadge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: "#FF3B30",
    borderRadius: 12,
    width: 20,
    height: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  filterBadgeText: {
    fontSize: 10,
    fontWeight: "600",
    color: "#fff",
  },
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e5e5e5",
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  filterList: {
    flex: 1,
  },
  filterItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 2,
    marginRight: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  filterName: {
    fontSize: 16,
    fontWeight: "500",
  },
  clearButton: {
    margin: 16,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: "#FF3B30",
    alignItems: "center",
  },
  clearButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
