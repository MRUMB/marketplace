import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from "../constants/theme";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - SPACING.lg * 2 - SPACING.md) / 2;

export default function ProductCard({ item, index = 0, onPress }) {
  const scaleAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        delay: index * 80,
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        delay: index * 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const discount = item.originalPrice
    ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
    : null;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      tension: 100,
      friction: 10,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      tension: 50,
      friction: 8,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View
      style={[
        styles.cardWrapper,
        {
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
        },
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={styles.cardTouch}
      >
        <LinearGradient
          colors={[COLORS.card, COLORS.cardHover]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.card}
        >
          {/* Image Area */}
          <View style={styles.imageContainer}>
            <LinearGradient
              colors={["rgba(108, 92, 231, 0.08)", "rgba(0, 206, 201, 0.06)"]}
              style={styles.imageGradient}
            >
              <Text style={styles.emoji}>{item.image}</Text>
            </LinearGradient>

            {/* Discount Badge */}
            {discount && (
              <View style={styles.discountBadge}>
                <LinearGradient
                  colors={COLORS.gradientAccent}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.discountGradient}
                >
                  <Text style={styles.discountText}>-{discount}%</Text>
                </LinearGradient>
              </View>
            )}

            {/* Save Button */}
            <TouchableOpacity style={styles.saveButton}>
              <Ionicons
                name={item.saved ? "heart" : "heart-outline"}
                size={18}
                color={item.saved ? COLORS.accent : COLORS.textSecondary}
              />
            </TouchableOpacity>

            {/* Condition Chip */}
            <View style={styles.conditionChip}>
              <Text style={styles.conditionText}>{item.condition}</Text>
            </View>
          </View>

          {/* Content */}
          <View style={styles.content}>
            <Text style={styles.title} numberOfLines={2}>
              {item.title}
            </Text>

            <View style={styles.priceRow}>
              <Text style={styles.price}>${item.price}</Text>
              {item.originalPrice && (
                <Text style={styles.originalPrice}>${item.originalPrice}</Text>
              )}
            </View>

            <View style={styles.ratingRow}>
              <Ionicons name="star" size={12} color={COLORS.accentLight} />
              <Text style={styles.rating}>{item.rating}</Text>
              <Text style={styles.reviews}>({item.reviews})</Text>
            </View>

            <View style={styles.sellerRow}>
              <View style={[styles.sellerDot, item.sellerVerified && styles.sellerVerified]} />
              <Text style={styles.sellerName} numberOfLines={1}>
                {item.seller}
              </Text>
              {item.sellerVerified && (
                <Ionicons name="checkmark-circle" size={12} color={COLORS.secondary} />
              )}
            </View>
          </View>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  cardWrapper: {
    width: CARD_WIDTH,
    marginBottom: SPACING.md,
  },
  cardTouch: {
    borderRadius: BORDER_RADIUS.lg,
    ...SHADOWS.medium,
  },
  card: {
    borderRadius: BORDER_RADIUS.lg,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  imageContainer: {
    position: "relative",
    height: CARD_WIDTH * 0.75,
  },
  imageGradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emoji: {
    fontSize: 48,
  },
  discountBadge: {
    position: "absolute",
    top: SPACING.sm,
    left: SPACING.sm,
    borderRadius: BORDER_RADIUS.sm,
    overflow: "hidden",
  },
  discountGradient: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
  },
  discountText: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.caption,
    fontWeight: "700",
  },
  saveButton: {
    position: "absolute",
    top: SPACING.sm,
    right: SPACING.sm,
    width: 32,
    height: 32,
    borderRadius: BORDER_RADIUS.circle,
    backgroundColor: "rgba(10, 14, 26, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  conditionChip: {
    position: "absolute",
    bottom: SPACING.sm,
    left: SPACING.sm,
    backgroundColor: "rgba(10, 14, 26, 0.6)",
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: BORDER_RADIUS.pill,
  },
  conditionText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.caption,
    fontWeight: "500",
  },
  content: {
    padding: SPACING.md,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.body,
    fontWeight: "600",
    lineHeight: 18,
    marginBottom: SPACING.xs,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    marginBottom: SPACING.xs,
  },
  price: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.subtitle,
    fontWeight: "800",
  },
  originalPrice: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.small,
    textDecorationLine: "line-through",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    marginBottom: SPACING.sm,
  },
  rating: {
    color: COLORS.accentLight,
    fontSize: FONT_SIZES.small,
    fontWeight: "600",
  },
  reviews: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.caption,
  },
  sellerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
  },
  sellerDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.textMuted,
  },
  sellerVerified: {
    backgroundColor: COLORS.success,
  },
  sellerName: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.caption,
    flex: 1,
  },
});