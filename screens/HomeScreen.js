import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Animated,
  StatusBar,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import ProductCard from "../components/ProductCard";
import CategoryFilter from "../components/CategoryFilter";
import SearchBar from "../components/SearchBar";
import FeaturedBanner from "../components/FeaturedBanner";
import { products, CATEGORIES } from "../data/products";
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from "../constants/theme";

const { width } = Dimensions.get("window");

export default function HomeScreen({ navigation }) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const scrollY = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const featured = products.filter((p) => p.featured);

  const filtered = products.filter((p) => {
    const matchSearch =
      !search ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.seller.toLowerCase().includes(search.toLowerCase());
    const matchCategory =
      selectedCategory === "All" || p.category === selectedCategory;
    return matchSearch && matchCategory;
  });

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 80],
    outputRange: [1, 0.92],
    extrapolate: "clamp",
  });

  const renderHeader = () => (
    <Animated.View style={[styles.headerSection, { opacity: fadeAnim }]}>  
      {/* Top Bar */}
      <View style={styles.topBar}>
        <View>
          <Text style={styles.greeting}>Good evening 👋</Text>
          <Text style={styles.heroTitle}>UniMarket</Text>
        </View>
        <View style={styles.topBarRight}>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="notifications-outline" size={22} color={COLORS.textPrimary} />
            <View style={styles.notifDot} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconBtn}>
            <LinearGradient
              colors={COLORS.gradientPrimary}
              style={styles.avatarSmall}
            >
              <Ionicons name="person" size={16} color="#FFF" />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>

      {/* Search */}
      <SearchBar value={search} onChangeText={setSearch} />

      {/* Quick Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <LinearGradient
            colors={["rgba(108, 92, 231, 0.15)", "rgba(108, 92, 231, 0.05)"]}
            style={styles.statGradient}
          >
            <Ionicons name="cube-outline" size={20} color={COLORS.primary} />
            <Text style={styles.statNumber}>{products.length}</Text>
            <Text style={styles.statLabel}>Listings</Text>
          </LinearGradient>
        </View>
        <View style={styles.statCard}>
          <LinearGradient
            colors={["rgba(0, 206, 201, 0.15)", "rgba(0, 206, 201, 0.05)"]}
            style={styles.statGradient}
          >
            <Ionicons name="people-outline" size={20} color={COLORS.secondary} />
            <Text style={styles.statNumber}>248</Text>
            <Text style={styles.statLabel}>Students</Text>
          </LinearGradient>
        </View>
        <View style={styles.statCard}>
          <LinearGradient
            colors={["rgba(253, 121, 168, 0.15)", "rgba(253, 121, 168, 0.05)"]}
            style={styles.statGradient}
          >
            <Ionicons name="flash-outline" size={20} color={COLORS.accent} />
            <Text style={styles.statNumber}>15</Text>
            <Text style={styles.statLabel}>Deals</Text>
          </LinearGradient>
        </View>
      </View>

      {/* Featured Banner */}
      <FeaturedBanner
        items={featured}
        onPress={(item) => navigation.navigate("ProductDetail", { product: item })}
      />

      {/* Categories */}
      <CategoryFilter
        categories={CATEGORIES}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />

      {/* Section Header */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>
          {selectedCategory === "All" ? "All Listings" : selectedCategory}
        </Text>
        <Text style={styles.sectionCount}>{filtered.length} items</Text>
      </View>
    </Animated.View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        ListHeaderComponent={renderHeader}
        renderItem={({ item, index }) => (
          <ProductCard
            item={item}
            index={index}
            onPress={() => navigation.navigate("ProductDetail", { product: item })}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={48} color={COLORS.textMuted} />
            <Text style={styles.emptyTitle}>No items found</Text>
            <Text style={styles.emptySubtitle}>
              Try adjusting your search or filters
            </Text>
          </View>
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
      />

      {/* Floating Sell Button */}
      <TouchableOpacity style={styles.fabContainer} activeOpacity={0.85}>
        <LinearGradient
          colors={COLORS.gradientPrimary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.fab}
        >
          <Ionicons name="add" size={28} color="#FFF" />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  listContent: {
    paddingBottom: 100,
  },
  headerSection: {
    paddingTop: SPACING.sm,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  greeting: {
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.small,
    marginBottom: 2,
  },
  heroTitle: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.hero,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  topBarRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },
  iconBtn: {
    position: "relative",
    padding: SPACING.xs,
  },
  notifDot: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.accent,
    borderWidth: 1.5,
    borderColor: COLORS.background,
  },
  avatarSmall: {
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: "center",
    alignItems: "center",
  },
  statsRow: {
    flexDirection: "row",
    paddingHorizontal: SPACING.lg,
    gap: SPACING.sm,
    marginTop: SPACING.lg,
  },
  statCard: {
    flex: 1,
    borderRadius: BORDER_RADIUS.lg,
    overflow: "hidden",
  },
  statGradient: {
    alignItems: "center",
    paddingVertical: SPACING.md,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statNumber: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.title,
    fontWeight: "800",
    marginTop: SPACING.xs,
  },
  statLabel: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.caption,
    fontWeight: "500",
    marginTop: 1,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: SPACING.lg,
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.subtitle,
    fontWeight: "700",
  },
  sectionCount: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.small,
  },
  columnWrapper: {
    paddingHorizontal: SPACING.lg,
    justifyContent: "space-between",
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: SPACING.huge * 2,
  },
  emptyTitle: {
    color: COLORS.textPrimary,
    fontSize: FONT_SIZES.subtitle,
    fontWeight: "600",
    marginTop: SPACING.lg,
  },
  emptySubtitle: {
    color: COLORS.textMuted,
    fontSize: FONT_SIZES.body,
    marginTop: SPACING.xs,
  },
  fabContainer: {
    position: "absolute",
    bottom: 24,
    right: 20,
    ...SHADOWS.glow(COLORS.primary),
  },
  fab: {
    width: 58,
    height: 58,
    borderRadius: 29,
    justifyContent: "center",
    alignItems: "center",
  },
});