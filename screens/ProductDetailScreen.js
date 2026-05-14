import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  StatusBar,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from "../constants/theme";

const { width } = Dimensions.get("window");

export default function ProductDetailScreen({ route, navigation }) {
  const { product } = route.params;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 50,
        friction: 9,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : null;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Image Area */}
        <View style={styles.heroArea}>
          <LinearGradient
            colors={["rgba(108, 92, 231, 0.12)", "rgba(0, 206, 201, 0.08)"]}
            style={styles.heroGradient}
          >
            <Text style={styles.heroEmoji}>{product.image}</Text>
          </LinearGradient>

          {/* Back Button */}
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => navigation.goBack()}
          >
            <View style={styles.backBtnBg}>
              <Ionicons name="chevron-back" size={22} color={COLORS.textPrimary} />
            </View>
          </TouchableOpacity>

          {/* Action Buttons */}
          <View style={styles.heroActions}>
            <TouchableOpacity style={styles.heroActionBtn}>
              <Ionicons name="share-outline" size={20} color={COLORS.textPrimary} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.heroActionBtn}>
              <Ionicons
                name={product.saved ? "heart" : "heart-outline"}
                size={20}
                color={product.saved ? COLORS.accent : COLORS.textPrimary}
              />
            </TouchableOpacity>
          </View>

          {/* Condition Badge */}
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>{product.condition}</Text>
          </View>
        </View>

        {/* Content */}
        <Animated.View
          style={[
            styles.contentArea,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          {/* Category + Posted */}
          <View style={styles.metaRow}>
            <View style={styles.categoryChip}>
              <Text style={styles.categoryText}>{product.category}</Text>
            </View>
            <Text style={styles.postedTime}>{product.postedAgo}</Text>
          </View>

          {/* Title */}
          <Text style={styles.title}>{product.title}</Text>

          {/* Price Row */}
          <View style={styles.priceRow}>
            <Text style={styles.price}>${product.price}</Text>
            {product.originalPrice && (
              <Text style={styles.originalPrice}>${product.originalPrice}</Text>
            )}
            {discount && (
              <View style={styles.discountBadge}>
                <Text style={styles.discountText}>{discount}% OFF</Text>
              </View>
            )}
          </View>

          {/* Rating */}
          <View style={styles.ratingRow}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Ionicons
                key={star}
                name={star <= Math.floor(product.rating) ? "star" : "star-half"}
                size={18}
                color={COLORS.accentLight}
              />
            ))}
            <Text style={styles.ratingText}>{product.rating}</Text>
            <Text style={styles.reviewCount}>({product.reviews} reviews)</Text>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Seller Card */}
          <View style={styles.sellerCard}>
            <LinearGradient
              colors={COLORS.gradientPrimary}
              style={styles.sellerAvatar}
            >
              <Text style={styles.sellerAvatarText}>{product.sellerAvatar}</Text>
            </LinearGradient>
            <View style={styles.sellerInfo}>
              <View style={styles.sellerNameRow}>
                <Text style={styles.sellerName}>{product.seller}</Text>
                {product.sellerVerified && (
                  <Ionicons
                    name="checkmark-circle"
                    size={16}
                    color={COLORS.secondary}
                  />
                )}
              </View>
              <Text style={styles.sellerStatus}>
                {product.sellerVerified ? "Verified Student" : "Student Seller"}
              </Text>
            </View>
            <TouchableOpacity style={styles.viewProfileBtn}>
              <Text style={styles.viewProfileText}>View</Text>
            </TouchableOpacity>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Description */}
          <Text style={styles.sectionLabel}>Description</Text>
          <Text style={styles.description}>{product.description}</Text>

          {/* Details Grid */}
          <Text style={styles.sectionLabel}>Details</Text>
          <View style={styles.detailsGrid}>
            <View style={styles.detailItem}>
              <Ionicons name="pricetag-outline" size={18} color={COLORS.primary} />
              <View>
                <Text style={styles.detailLabel}>Condition</Text>
                <Text style={styles.detailValue}>{product.condition}</Text>
              </View>
            </View>
            <View style={styles.detailItem}>
              <Ionicons name="folder-outline" size={18} color={COLORS.secondary} />
              <View>
                <Text style={styles.detailLabel}>Category</Text>
                <Text style={styles.detailValue}>{product.category}</Text>
              </View>
            </View>
            <View style={styles.detailItem}>
              <Ionicons name="time-outline" size={18} color={COLORS.accent} />
              <View>
                <Text style={styles.detailLabel}>Posted</Text>
                <Text style={styles.detailValue}>{product.postedAgo}</Text>
              </View>
            </View>
            <View style={styles.detailItem}>
              <Ionicons name="shield-checkmark-outline" size={18} color={COLORS.success} />
              <View>
                <Text style={styles.detailLabel}>Protection</Text>
                <Text style={styles.detailValue}>UniMarket Safe</Text>
              </View>
            </View>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Bottom Action Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomPriceCol}>
          <Text style={styles.bottomLabel}>Price</Text>
          <Text style={styles.bottomPrice}>${product.price}</Text>
        </View>
        <View style={styles.bottomActions}>
          <TouchableOpacity style={styles.offerBtn}>
            <Ionicons name="pricetags-outline" size={18} color={COLORS.primary} />
            <Text style={styles.offerBtnText}>Offer</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.messageBtn} activeOpacity={0.85}>
            <LinearGradient
              colors={COLORS.gradientPrimary}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.messageBtnGradient}
            >
              <Ionicons name="chatbubble-outline" size={18} color="#FFF" />
              <Text style={styles.messageBtnText}>Message</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  heroArea: {
    position: "relative",
    height: width * 0.7,
  },
  heroGradient: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  heroEmoji: {
    fontSize: 96,
  },
  backBtn: {
    position: "absolute",
    top: SPACING.xl,
    left: SPACING.lg,
  },
  backBtnBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(10, 14, 26, 0.6)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  heroActions: {
    position: "absolute",
    top: SPACING.xl,
    right: SPACING.lg,
    gap: SPACING.sm,
  },
  heroActionBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(10, 14, 26, 0.6)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  heroBadge: {
    position: "absolute",
    bottom: SPACING.lg,
    left: SPACING.lg,
    backgroundColor: "rgba(10, 14, 26, 0.7)",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.pill,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  heroBadgeText: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.small,
    fontWeight: "600",
  },
  contentArea: {
    padding: SPACING.lg,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: SPACING.sm,
  },
  categoryChip: {
    backgroundColor: "rgba(108, 92, 231, 0.12)",
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: BORDER_RADIUS.pill,
  },
  categoryText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.small,
    fontWeight: "600",
  },
  postedTime: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.small,
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.heading,
    fontWeight: "800",
    marginBottom: SPACING.sm,
    lineHeight: 30,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    marginBottom: SPACING.md,
  },
  price: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.hero,
    fontWeight: "800",
  },
  originalPrice: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.subtitle,
    textDecorationLine: "line-through",
  },
  discountBadge: {
    backgroundColor: "rgba(253, 121, 168, 0.15)",
    paddingHorizontal: SPACING.sm,
    paddingVertical: 3,
    borderRadius: BORDER_RADIUS.sm,
  },
  discountText: {
    color: COLORS.accent,
    fontSize: FONT_SIZES.caption,
    fontWeight: "700",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    marginBottom: SPACING.lg,
  },
  ratingText: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.body,
    fontWeight: "600",
    marginLeft: SPACING.xs,
  },
  reviewCount: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.small,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.lg,
  },
  sellerCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surfaceLight,
    padding: SPACING.lg,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sellerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginRight: SPACING.md,
  },
  sellerAvatarText: {
    color: "#FFF",
    fontSize: FONT_SIZES.body,
    fontWeight: "700",
  },
  sellerInfo: {
    flex: 1,
  },
  sellerNameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
  },
  sellerName: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.bodyLarge,
    fontWeight: "600",
  },
  sellerStatus: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.small,
    marginTop: 2,
  },
  viewProfileBtn: {
    backgroundColor: "rgba(108, 92, 231, 0.1)",
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: BORDER_RADIUS.pill,
  },
  viewProfileText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.small,
    fontWeight: "600",
  },
  sectionLabel: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.subtitle,
    fontWeight: "700",
    marginBottom: SPACING.md,
  },
  description: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.body,
    lineHeight: 22,
    marginBottom: SPACING.xl,
  },
  detailsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.sm,
  },
  detailItem: {
    width: "48%",
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    backgroundColor: COLORS.surfaceLight,
    padding: SPACING.md,
    borderRadius: BORDER_RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  detailLabel: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.caption,
  },
  detailValue: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.small,
    fontWeight: "600",
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.surface,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    paddingBottom: SPACING.xxl,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  bottomPriceCol: {},
  bottomLabel: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.caption,
  },
  bottomPrice: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.heading,
    fontWeight: "800",
  },
  bottomActions: {
    flexDirection: "row",
    gap: SPACING.sm,
  },
  offerBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.xl,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  offerBtnText: {
    color: COLORS.primary,
    fontSize: FONT_SIZES.body,
    fontWeight: "600",
  },
  messageBtn: {
    borderRadius: BORDER_RADIUS.xl,
    overflow: "hidden",
    ...SHADOWS.glow(COLORS.primary),
  },
  messageBtnGradient: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.md,
  },
  messageBtnText: {
    color: "#FFF",
    fontSize: FONT_SIZES.body,
    fontWeight: "700",
  },
});
