import React, { useState, useRef, useEffect } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  FlatList, StyleSheet, KeyboardAvoidingView,
  Platform, Animated, StatusBar,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import ChatPreviewCard from "../components/ChatPreviewCard";
import { chatPreviews } from "../data/products";
import { COLORS, SPACING, FONT_SIZES, BORDER_RADIUS } from "../constants/theme";

function ChatListView({ onOpenChat }) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }).start();
  }, []);
  const totalUnread = chatPreviews.reduce((s, c) => s + c.unread, 0);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Messages</Text>
          <Text style={styles.headerSub}>
            {totalUnread > 0 ? `${totalUnread} unread` : "All caught up ✨"}
          </Text>
        </View>
        <TouchableOpacity>
          <LinearGradient colors={COLORS.gradientPrimary} style={styles.composeBtn}>
            <Ionicons name="create-outline" size={18} color="#FFF" />
          </LinearGradient>
        </TouchableOpacity>
      </View>
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={18} color={COLORS.textMuted} />
        <TextInput style={styles.searchInput} placeholder="Search conversations..." placeholderTextColor={COLORS.textMuted} />
      </View>
      <View style={styles.onlineSection}>
        <Text style={styles.onlineLabel}>ACTIVE NOW</Text>
        <View style={styles.onlineRow}>
          {chatPreviews.filter(c => c.online).map(c => (
            <TouchableOpacity key={c.id} style={styles.onlineItem} onPress={() => onOpenChat(c)}>
              <LinearGradient colors={COLORS.gradientSecondary} style={styles.onlineAvatar}>
                <Text style={styles.onlineAvatarText}>{c.avatar}</Text>
              </LinearGradient>
              <View style={styles.onlineDot} />
              <Text style={styles.onlineName} numberOfLines={1}>{c.name.split(" ")[0]}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <FlatList data={chatPreviews} keyExtractor={i => i.id}
        renderItem={({ item }) => <ChatPreviewCard chat={item} onPress={() => onOpenChat(item)} />}
        showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }} />
    </Animated.View>
  );
}

function ChatConvoView({ chat, onBack }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    { id: "1", text: "Hey! Is this still available?", sent: true, time: "2:30 PM" },
    { id: "2", text: chat.lastMessage, sent: false, time: "2:32 PM" },
  ]);
  const listRef = useRef(null);

  const handleSend = () => {
    if (!message.trim()) return;
    setMessages(p => [...p, { id: Date.now().toString(), text: message, sent: true, time: "Now" }]);
    setMessage("");
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === "ios" ? "padding" : undefined} keyboardVerticalOffset={90}>
      <View style={styles.chatHeader}>
        <TouchableOpacity onPress={onBack} style={{ padding: 4 }}>
          <Ionicons name="chevron-back" size={22} color={COLORS.textPrimary} />
        </TouchableOpacity>
        <LinearGradient colors={COLORS.gradientPrimary} style={styles.chatAvatar}>
          <Text style={{ color: "#FFF", fontWeight: "700", fontSize: 12 }}>{chat.avatar}</Text>
        </LinearGradient>
        <View style={{ flex: 1 }}>
          <Text style={styles.chatName}>{chat.name}</Text>
          <Text style={{ color: COLORS.success, fontSize: 11 }}>{chat.online ? "Online" : "Last seen recently"}</Text>
        </View>
        <TouchableOpacity style={{ padding: 8 }}><Ionicons name="call-outline" size={20} color={COLORS.primary} /></TouchableOpacity>
      </View>
      <View style={styles.contextBar}>
        <Ionicons name="cube-outline" size={14} color={COLORS.primary} />
        <Text style={styles.contextText} numberOfLines={1}>Re: {chat.product}</Text>
        <Text style={{ color: COLORS.primary, fontSize: 12, fontWeight: "600" }}>View</Text>
      </View>
      <FlatList ref={listRef} data={messages} keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <View style={[styles.bubbleRow, item.sent ? styles.sentRow : styles.recvRow]}>
            {item.sent ? (
              <LinearGradient colors={COLORS.gradientPrimary} style={[styles.bubble, styles.sentBubble]}>
                <Text style={{ color: "#FFF", fontSize: 14 }}>{item.text}</Text>
                <Text style={{ color: "rgba(255,255,255,0.5)", fontSize: 10, marginTop: 4, textAlign: "right" }}>{item.time}</Text>
              </LinearGradient>
            ) : (
              <View style={[styles.bubble, styles.recvBubble]}>
                <Text style={{ color: COLORS.textPrimary, fontSize: 14 }}>{item.text}</Text>
                <Text style={{ color: COLORS.textMuted, fontSize: 10, marginTop: 4 }}>{item.time}</Text>
              </View>
            )}
          </View>
        )}
        contentContainerStyle={{ padding: 16 }} showsVerticalScrollIndicator={false} />
      <View style={styles.inputBar}>
        <TouchableOpacity><Ionicons name="add-circle-outline" size={24} color={COLORS.textMuted} /></TouchableOpacity>
        <View style={styles.inputWrap}>
          <TextInput style={styles.msgInput} value={message} onChangeText={setMessage}
            placeholder="Type a message..." placeholderTextColor={COLORS.textMuted} multiline />
        </View>
        <TouchableOpacity onPress={handleSend}>
          <LinearGradient colors={message.trim() ? COLORS.gradientPrimary : [COLORS.surfaceLight, COLORS.surfaceLight]} style={styles.sendBtn}>
            <Ionicons name="send" size={16} color={message.trim() ? "#FFF" : COLORS.textMuted} />
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

export default function ChatScreen() {
  const [activeChat, setActiveChat] = useState(null);
  if (activeChat) return <ChatConvoView chat={activeChat} onBack={() => setActiveChat(null)} />;
  return <ChatListView onOpenChat={setActiveChat} />;
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: SPACING.lg, paddingTop: SPACING.xl },
  headerTitle: { color: COLORS.textPrimary, fontSize: FONT_SIZES.hero, fontWeight: "800" },
  headerSub: { color: COLORS.textMuted, fontSize: 12, marginTop: 2 },
  composeBtn: { width: 42, height: 42, borderRadius: 21, justifyContent: "center", alignItems: "center" },
  searchBar: { flexDirection: "row", alignItems: "center", backgroundColor: COLORS.surfaceLight, marginHorizontal: SPACING.lg, marginBottom: SPACING.lg, paddingHorizontal: SPACING.lg, height: 42, borderRadius: BORDER_RADIUS.xl, borderWidth: 1, borderColor: COLORS.border, gap: 8 },
  searchInput: { flex: 1, color: COLORS.textPrimary, fontSize: 14 },
  onlineSection: { paddingHorizontal: SPACING.lg, marginBottom: SPACING.lg },
  onlineLabel: { color: COLORS.textSecondary, fontSize: 11, fontWeight: "600", letterSpacing: 1, marginBottom: 8 },
  onlineRow: { flexDirection: "row", gap: SPACING.lg },
  onlineItem: { alignItems: "center", width: 56 },
  onlineAvatar: { width: 48, height: 48, borderRadius: 24, justifyContent: "center", alignItems: "center" },
  onlineAvatarText: { color: "#FFF", fontSize: 12, fontWeight: "700" },
  onlineDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: COLORS.success, borderWidth: 2, borderColor: COLORS.background, position: "absolute", top: 36, right: 6 },
  onlineName: { color: COLORS.textSecondary, fontSize: 11, marginTop: 4 },
  chatHeader: { flexDirection: "row", alignItems: "center", padding: SPACING.md, backgroundColor: COLORS.surface, borderBottomWidth: 1, borderBottomColor: COLORS.border, gap: 8 },
  chatAvatar: { width: 36, height: 36, borderRadius: 18, justifyContent: "center", alignItems: "center" },
  chatName: { color: COLORS.textPrimary, fontSize: 16, fontWeight: "600" },
  contextBar: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: SPACING.lg, paddingVertical: 8, backgroundColor: "rgba(108,92,231,0.06)", borderBottomWidth: 1, borderBottomColor: COLORS.border },
  contextText: { color: COLORS.textSecondary, fontSize: 12, flex: 1 },
  bubbleRow: { marginBottom: 8, maxWidth: "80%" },
  sentRow: { alignSelf: "flex-end" },
  recvRow: { alignSelf: "flex-start" },
  bubble: { paddingHorizontal: 16, paddingVertical: 12 },
  sentBubble: { borderRadius: 20, borderBottomRightRadius: 4 },
  recvBubble: { backgroundColor: COLORS.surfaceLight, borderRadius: 20, borderBottomLeftRadius: 4, borderWidth: 1, borderColor: COLORS.border },
  inputBar: { flexDirection: "row", alignItems: "flex-end", padding: SPACING.md, paddingBottom: SPACING.xl, backgroundColor: COLORS.surface, borderTopWidth: 1, borderTopColor: COLORS.border, gap: 8 },
  inputWrap: { flex: 1, backgroundColor: COLORS.surfaceLight, borderRadius: 20, paddingHorizontal: 14, minHeight: 42, borderWidth: 1, borderColor: COLORS.border, justifyContent: "center" },
  msgInput: { color: COLORS.textPrimary, fontSize: 14, paddingVertical: 8, maxHeight: 80 },
  sendBtn: { width: 42, height: 42, borderRadius: 21, justifyContent: "center", alignItems: "center" },
});