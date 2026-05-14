import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from "../constants/theme";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width * 0.72;

export default function FeaturedBanner({ items, onPress }) {
  if (!items || items.length === 0) return null;

  return (
    <View style={styles.wrapper}>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.headerTitle}>Featured Deals</Text>
          <Text style={styles.headerSubtitle}>Handpicked for you</Text>
        </View>
        <TouchableOpacity style={styles.seeAllBtn}>
          <Text style={styles.seeAllText}>See All</Text>
          <Ionicons name="chevron-forward" size={14} color={COLORS.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        decelerationRate="fast"
        snapToInterval={CARD_WIDTH + SPACING.md}
      >
        {items.map((item, index) => {
          const gradients = [
            COLORS.gradientPrimary,
            COLORS.gradientSecondary,
            COLORS.gradientAccent,
            COLORS.gradientGold,
          ];
          const gradient = gradients[index % gradients.length];

          return (
            <TouchableOpacity
              key={item.id}
              activeOpacity={0.85}
              onPress={() => onPress?.(item)}
              style={styles.cardWrapper}
            >
              <LinearGradient
                colors={gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.card}
              >
                <View style={styles.cardOverlay}>
                  <View style={styles.cardTop}>
                    <View style={styles.featuredBadge}>
                      <Ionicons name="flash" size={12} color={COLORS.accentLight} />
                      <Text style={styles.featuredText}>FEATURED</Text>
                    </View>
                    <Text style={styles.emojiLarge}>{item.image}</Text>
                  </View>

                  <View style={styles.cardBottom}>
                    <Text style={styles.cardTitle} numberOfLines={1}>
                      {item.title}
                    </Text>
                    <View style={styles.cardPriceRow}>
                      <Text style={styles.cardPrice}>${item.price}</Text>
                      {item.originalPrice && (
                        <Text style={styles.cardOriginal}>
                          ${item.originalPrice}
                        </Text>
                      )}
                    </View>
                    <View style={styles.cardSellerRow}>
                      <View style={styles.miniAvatar}>
                        <Text style={styles.miniAvatarText}>
                          {item.sellerAvatar}
                        </Text>
                      </View>
                      <Text style={styles.cardSeller}>{item.seller}</Text>
                      {item.sellerVerified && (
                        <Ionicons
                          name="checkmark-circle"
                          size={14}
                          color="rgba(255,255,255,0.8)"
                        />
                      )}
                    </View>
                  </View>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: SPACING.lg,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
  },
  headerTitle: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.title,
    fontWeight: "700",
  },
  headerSubtitle: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.small,
    marginTop: 2,
  },
  seeAllBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  seeAllText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.small,
    fontWeight: "600",
  },
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    gap: SPACING.md,
  },
  cardWrapper: {
    width: CARD_WIDTH,
    borderRadius: BORDER_RADIUS.xl,
    ...SHADOWS.large,
  },
  card: {
    borderRadius: BORDER_RADIUS.xl,
    overflow: "hidden",
    height: 180,
  },
  cardOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.15)",
    padding: SPACING.lg,
    justifyContent: "space-between",
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  featuredBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(0,0,0,0.3)",
    paddingHorizontal: SPACING.sm + 2,
    paddingVertical: 4,
    borderRadius: BORDER_RADIUS.pill,
  },
  featuredText: {
    color: COLORS.accentLight,
    fontSize: FONT_SIZES.caption,
    fontWeight: "800",
    letterSpacing: 1,
  },
  emojiLarge: {
    fontSize: 44,
  },
  cardBottom: {},
  cardTitle: {
    color: "#FFF",
    fontSize: FONT_SIZES.subtitle,
    fontWeight: "700",
    marginBottom: 4,
  },
  cardPriceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  cardPrice: {
    color: "#FFF",
    fontSize: FONT_SIZES.heading,
    fontWeight: "800",
  },
  cardOriginal: {
    color: "rgba(255,255,255,0.5)",
    fontSize: FONT_SIZES.body,
    textDecorationLine: "line-through",
  },
  cardSellerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
  },
  miniAvatar: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },
  miniAvatarText: {
    color: "#FFF",
    fontSize: 9,
    fontWeight: "700",
  },
  cardSeller: {
    color: "rgba(255,255,255,0.8)",
    fontSize: FONT_SIZES.small,
    fontWeight: "500",
  },
});
