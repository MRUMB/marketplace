import React, { useRef, useEffect } from "react";
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated, StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS, SHADOWS } from "../constants/theme";

const MENU_ITEMS = [
  { icon: "cube-outline", label: "My Listings", count: "3", color: COLORS.primary },
  { icon: "heart-outline", label: "Saved Items", count: "7", color: COLORS.accent },
  { icon: "card-outline", label: "Payment Methods", count: null, color: COLORS.secondary },
  { icon: "location-outline", label: "Campus Location", count: null, color: COLORS.accentLight },
  { icon: "shield-checkmark-outline", label: "Verification", count: null, color: COLORS.success },
  { icon: "settings-outline", label: "Settings", count: null, color: COLORS.textSecondary },
];

const STATS = [
  { label: "Items Sold", value: "12", icon: "trending-up-outline", color: COLORS.success },
  { label: "Items Bought", value: "8", icon: "bag-check-outline", color: COLORS.primary },
  { label: "Avg Rating", value: "4.9", icon: "star-outline", color: COLORS.accentLight },
];

export default function ProfileScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 50, friction: 9, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
          {/* Header Gradient */}
          <LinearGradient colors={[COLORS.primary, COLORS.primaryDark]} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.headerGradient}>
            <View style={styles.headerTop}>
              <Text style={styles.headerLabel}>My Profile</Text>
              <TouchableOpacity style={styles.editBtn}>
                <Ionicons name="create-outline" size={18} color="#FFF" />
              </TouchableOpacity>
            </View>
            <View style={styles.avatarSection}>
              <View style={styles.avatarRing}>
                <View style={styles.avatar}>
                  <Ionicons name="person" size={36} color={COLORS.primary} />
                </View>
              </View>
              <Text style={styles.profileName}>Student Account</Text>
              <Text style={styles.profileEmail}>student@university.edu</Text>
              <View style={styles.verifiedBadge}>
                <Ionicons name="checkmark-circle" size={14} color={COLORS.secondary} />
                <Text style={styles.verifiedText}>Verified Student</Text>
              </View>
            </View>
          </LinearGradient>

          {/* Stats Row */}
          <View style={styles.statsRow}>
            {STATS.map((stat, i) => (
              <View key={i} style={styles.statCard}>
                <Ionicons name={stat.icon} size={20} color={stat.color} />
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>

          {/* Account Security */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Account Security</Text>
            <View style={styles.securityCard}>
              {[
                { label: "Email Verified", icon: "mail-outline", done: true },
                { label: "Student ID Verified", icon: "school-outline", done: true },
                { label: "Marketplace Protection", icon: "shield-outline", done: true },
                { label: "Two-Factor Auth", icon: "lock-closed-outline", done: false },
              ].map((item, i) => (
                <View key={i} style={[styles.securityRow, i < 3 && styles.securityBorder]}>
                  <Ionicons name={item.icon} size={18} color={item.done ? COLORS.success : COLORS.textMuted} />
                  <Text style={[styles.securityLabel, !item.done && { color: COLORS.textMuted }]}>{item.label}</Text>
                  {item.done ? (
                    <Ionicons name="checkmark-circle" size={18} color={COLORS.success} />
                  ) : (
                    <TouchableOpacity style={styles.setupBtn}>
                      <Text style={styles.setupBtnText}>Set Up</Text>
                    </TouchableOpacity>
                  )}
                </View>
              ))}
            </View>
          </View>

          {/* Menu Items */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Account</Text>
            <View style={styles.menuCard}>
              {MENU_ITEMS.map((item, i) => (
                <TouchableOpacity key={i} activeOpacity={0.7} style={[styles.menuRow, i < MENU_ITEMS.length - 1 && styles.menuBorder]}>
                  <View style={[styles.menuIcon, { backgroundColor: `${item.color}15` }]}>
                    <Ionicons name={item.icon} size={20} color={item.color} />
                  </View>
                  <Text style={styles.menuLabel}>{item.label}</Text>
                  {item.count && (
                    <View style={styles.menuCount}>
                      <Text style={styles.menuCountText}>{item.count}</Text>
                    </View>
                  )}
                  <Ionicons name="chevron-forward" size={18} color={COLORS.textMuted} />
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Logout */}
          <TouchableOpacity style={styles.logoutBtn} activeOpacity={0.7}>
            <Ionicons name="log-out-outline" size={20} color={COLORS.error} />
            <Text style={styles.logoutText}>Sign Out</Text>
          </TouchableOpacity>

          <Text style={styles.version}>UniMarket v2.0.0</Text>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  headerGradient: { paddingTop: SPACING.xl, paddingBottom: SPACING.xxxl, paddingHorizontal: SPACING.lg, borderBottomLeftRadius: BORDER_RADIUS.xxl, borderBottomRightRadius: BORDER_RADIUS.xxl },
  headerTop: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: SPACING.xl },
  headerLabel: { color: "rgba(255,255,255,0.8)", fontSize: FONT_SIZES.bodyLarge, fontWeight: "600" },
  editBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: "rgba(255,255,255,0.15)", justifyContent: "center", alignItems: "center" },
  avatarSection: { alignItems: "center" },
  avatarRing: { width: 88, height: 88, borderRadius: 44, borderWidth: 3, borderColor: "rgba(255,255,255,0.3)", justifyContent: "center", alignItems: "center", marginBottom: SPACING.md },
  avatar: { width: 76, height: 76, borderRadius: 38, backgroundColor: "#FFF", justifyContent: "center", alignItems: "center" },
  profileName: { color: "#FFF", fontSize: FONT_SIZES.heading, fontWeight: "800", marginBottom: 4 },
  profileEmail: { color: "rgba(255,255,255,0.7)", fontSize: FONT_SIZES.body, marginBottom: SPACING.sm },
  verifiedBadge: { flexDirection: "row", alignItems: "center", gap: 4, backgroundColor: "rgba(0,0,0,0.2)", paddingHorizontal: SPACING.md, paddingVertical: 4, borderRadius: BORDER_RADIUS.pill },
  verifiedText: { color: COLORS.secondaryLight, fontSize: FONT_SIZES.small, fontWeight: "600" },
  statsRow: { flexDirection: "row", marginHorizontal: SPACING.lg, marginTop: -SPACING.xl, gap: SPACING.sm },
  statCard: { flex: 1, backgroundColor: COLORS.card, padding: SPACING.md, borderRadius: BORDER_RADIUS.lg, alignItems: "center", borderWidth: 1, borderColor: COLORS.border, ...SHADOWS.small },
  statValue: { color: COLORS.textPrimary, fontSize: FONT_SIZES.title, fontWeight: "800", marginTop: SPACING.xs },
  statLabel: { color: COLORS.textMuted, fontSize: FONT_SIZES.caption, marginTop: 2 },
  section: { paddingHorizontal: SPACING.lg, marginTop: SPACING.xl },
  sectionTitle: { color: COLORS.textPrimary, fontSize: FONT_SIZES.subtitle, fontWeight: "700", marginBottom: SPACING.md },
  securityCard: { backgroundColor: COLORS.card, borderRadius: BORDER_RADIUS.lg, padding: SPACING.lg, borderWidth: 1, borderColor: COLORS.border },
  securityRow: { flexDirection: "row", alignItems: "center", gap: SPACING.md, paddingVertical: SPACING.md },
  securityBorder: { borderBottomWidth: 1, borderBottomColor: COLORS.border },
  securityLabel: { flex: 1, color: COLORS.textPrimary, fontSize: FONT_SIZES.body, fontWeight: "500" },
  setupBtn: { backgroundColor: "rgba(108,92,231,0.1)", paddingHorizontal: SPACING.md, paddingVertical: 4, borderRadius: BORDER_RADIUS.pill },
  setupBtnText: { color: COLORS.primary, fontSize: FONT_SIZES.small, fontWeight: "600" },
  menuCard: { backgroundColor: COLORS.card, borderRadius: BORDER_RADIUS.lg, borderWidth: 1, borderColor: COLORS.border, overflow: "hidden" },
  menuRow: { flexDirection: "row", alignItems: "center", padding: SPACING.lg, gap: SPACING.md },
  menuBorder: { borderBottomWidth: 1, borderBottomColor: COLORS.border },
  menuIcon: { width: 38, height: 38, borderRadius: BORDER_RADIUS.md, justifyContent: "center", alignItems: "center" },
  menuLabel: { flex: 1, color: COLORS.textPrimary, fontSize: FONT_SIZES.body, fontWeight: "500" },
  menuCount: { backgroundColor: COLORS.primary, paddingHorizontal: 8, paddingVertical: 2, borderRadius: BORDER_RADIUS.pill, marginRight: SPACING.sm },
  menuCountText: { color: "#FFF", fontSize: FONT_SIZES.caption, fontWeight: "700" },
  logoutBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: SPACING.sm, marginHorizontal: SPACING.lg, marginTop: SPACING.xl, padding: SPACING.lg, borderRadius: BORDER_RADIUS.lg, backgroundColor: "rgba(255,107,107,0.08)", borderWidth: 1, borderColor: "rgba(255,107,107,0.2)" },
  logoutText: { color: COLORS.error, fontSize: FONT_SIZES.body, fontWeight: "600" },
  version: { textAlign: "center", color: COLORS.textMuted, fontSize: FONT_SIZES.caption, marginTop: SPACING.lg },
});