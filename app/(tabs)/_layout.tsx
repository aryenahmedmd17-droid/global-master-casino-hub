import { Tabs } from "expo-router";
import { Platform } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { HapticTab } from "@/components/haptic-tab";
import { Icon } from "@/components/lucky-ui";
import { COLORS } from "@/constants/lucky-data";

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const bottomPadding = Platform.OS === "web" ? 12 : Math.max(insets.bottom, 8);
  return <Tabs screenOptions={{ headerShown: false, tabBarButton: HapticTab, tabBarActiveTintColor: COLORS.violetSoft, tabBarInactiveTintColor: COLORS.dim, tabBarLabelStyle: { fontSize: 10, fontWeight: "800", marginBottom: 1 }, tabBarStyle: { paddingTop: 8, paddingBottom: bottomPadding, height: 62 + bottomPadding, backgroundColor: COLORS.ink, borderTopColor: COLORS.line, borderTopWidth: 1 } }}>
    <Tabs.Screen name="index" options={{ title: "Lobby", tabBarIcon: ({ color, size }) => <Icon name="home" size={size} color={color} /> }} />
    <Tabs.Screen name="games" options={{ title: "Discover", tabBarIcon: ({ color, size }) => <Icon name="apps" size={size} color={color} /> }} />
    <Tabs.Screen name="wallet" options={{ title: "Points", tabBarIcon: ({ color, size }) => <Icon name="flash" size={size} color={color} /> }} />
    <Tabs.Screen name="account" options={{ title: "Profile", tabBarIcon: ({ color, size }) => <Icon name="person" size={size} color={color} /> }} />
  </Tabs>;
}
