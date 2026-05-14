import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from "../constants/theme";

export default function ChatPreviewCard({ chat, onPress }) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      style={styles.container}
    >
      <View style={styles.avatarContainer}>
        <LinearGradient
          colors={COLORS.gradientPrimary}
          style={styles.avatar}
        >
          <Text style={styles.avatarText}>{chat.avatar}</Text>
        </LinearGradient>
        {chat.online && <View style={styles.onlineDot} />}
      </View>

      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={styles.name} numberOfLines={1}>
            {chat.name}
          </Text>
          <Text style={styles.time}>{chat.time}</Text>
        </View>

        <Text style={styles.product} numberOfLines={1}>
          Re: {chat.product}
        </Text>

        <Text style={styles.message} numberOfLines={1}>
          {chat.lastMessage}
        </Text>
      </View>

      {chat.unread > 0 && (
        <View style={styles.unreadBadge}>
          <LinearGradient
            colors={COLORS.gradientAccent}
            style={styles.unreadGradient}
          >
            <Text style={styles.unreadText}>{chat.unread}</Text>
          </LinearGradient>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.card,
    marginHorizontal: SPACING.lg,
    marginBottom: SPACING.sm,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  avatarContainer: {
    position: "relative",
    marginRight: SPACING.md,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#FFF",
    fontSize: FONT_SIZES.body,
    fontWeight: "700",
  },
  onlineDot: {
    position: "absolute",
    bottom: 1,
    right: 1,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: COLORS.success,
    borderWidth: 2.5,
    borderColor: COLORS.card,
  },
  content: {
    flex: 1,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 3,
  },
  name: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.bodyLarge,
    fontWeight: "600",
    flex: 1,
  },
  time: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.caption,
  },
  product: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.caption,
    fontWeight: "500",
    marginBottom: 3,
  },
  message: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.small,
  },
  unreadBadge: {
    marginLeft: SPACING.sm,
  },
  unreadGradient: {
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  unreadText: {
    color: "#FFF",
    fontSize: FONT_SIZES.caption,
    fontWeight: "800",
  },
});
