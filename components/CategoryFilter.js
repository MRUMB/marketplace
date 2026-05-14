import React, { useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from "../constants/theme";
import { CATEGORY_ICONS } from "../constants/theme";

export default function CategoryFilter({ categories, selected, onSelect }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      {categories.map((cat) => {
        const isActive = selected === cat;
        const iconData = CATEGORY_ICONS[cat] || CATEGORY_ICONS.All;

        return (
          <TouchableOpacity
            key={cat}
            activeOpacity={0.7}
            onPress={() => onSelect(cat)}
          >
            {isActive ? (
              <LinearGradient
                colors={COLORS.gradientPrimary}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.chip, styles.chipActive]}
              >
                <Ionicons name={iconData.icon} size={16} color="#FFF" />
                <Text style={[styles.chipText, styles.chipTextActive]}>
                  {cat}
                </Text>
              </LinearGradient>
            ) : (
              <View style={styles.chip}>
                <Ionicons
                  name={iconData.icon}
                  size={16}
                  color={iconData.color}
                />
                <Text style={styles.chipText}>{cat}</Text>
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    gap: SPACING.sm,
  },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm + 2,
    borderRadius: BORDER_RADIUS.pill,
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipActive: {
    borderColor: "transparent",
  },
  chipText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.small,
    fontWeight: "600",
  },
  chipTextActive: {
    color: "#FFF",
  },
});
