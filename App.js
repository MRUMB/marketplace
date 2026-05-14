import React from "react";
import { View, Platform } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";

import HomeScreen from "./screens/HomeScreen";
import ChatScreen from "./screens/ChatScreen";
import ProfileScreen from "./screens/ProfileScreen";
import ProductDetailScreen from "./screens/ProductDetailScreen";

const COLORS = {
  background: "#0A0E1A",
  surface: "#111827",
  primary: "#6C5CE7",
  tabActive: "#6C5CE7",
  tabInactive: "#64748B",
  border: "rgba(148, 163, 184, 0.08)",
  accent: "#FD79A8",
};

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size, focused }) => {
          let icon;
          if (route.name === "Home") icon = focused ? "home" : "home-outline";
          else if (route.name === "Chat") icon = focused ? "chatbubble" : "chatbubble-outline";
          else if (route.name === "Explore") icon = focused ? "compass" : "compass-outline";
          else icon = focused ? "person" : "person-outline";

          return (
            <View style={{ alignItems: "center" }}>
              {focused && (
                <View style={{
                  position: "absolute", top: -8, width: 4, height: 4,
                  borderRadius: 2, backgroundColor: COLORS.primary
                }} />
              )}
              <Ionicons name={icon} size={22} color={color} />
            </View>
          );
        },
        tabBarActiveTintColor: COLORS.tabActive,
        tabBarInactiveTintColor: COLORS.tabInactive,
        tabBarStyle: {
          backgroundColor: COLORS.surface,
          borderTopWidth: 1,
          borderTopColor: COLORS.border,
          height: Platform.OS === "ios" ? 85 : 65,
          paddingTop: 8,
          paddingBottom: Platform.OS === "ios" ? 28 : 10,
          elevation: 0,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
          marginTop: 2,
        },
        headerShown: false,
        tabBarBadgeStyle: {
          backgroundColor: COLORS.accent,
          fontSize: 10,
          minWidth: 18,
          height: 18,
          lineHeight: 18,
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen
        name="Chat"
        component={ChatScreen}
        options={{ tabBarBadge: 3 }}
      />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <>
      <StatusBar style="light" backgroundColor={COLORS.background} />
      <NavigationContainer
        theme={{
          dark: true,
          colors: {
            primary: COLORS.primary,
            background: COLORS.background,
            card: COLORS.surface,
            text: "#F8F9FA",
            border: COLORS.border,
            notification: COLORS.accent,
          },
        }}
      >
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="MainTabs" component={HomeTabs} />
          <Stack.Screen
            name="ProductDetail"
            component={ProductDetailScreen}
            options={{
              animation: "slide_from_right",
              presentation: "card",
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}