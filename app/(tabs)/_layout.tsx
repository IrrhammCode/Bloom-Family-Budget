import { Tabs } from "expo-router";
import { View, Text, StyleSheet, Platform, TouchableOpacity } from "react-native";
import { useColors } from "@/hooks/use-colors";
import { BlurView } from "expo-blur";
import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import Animated, {
  useAnimatedStyle,
  withSpring,
  withTiming,
  useSharedValue,
  withSequence,
  ZoomIn
} from "react-native-reanimated";
import { useEffect } from "react";

// Animated Tab Icon Component
function TabIcon({ focused, color, name, label }: { focused: boolean; color: string; name: any; label: string }) {
  const scale = useSharedValue(1);

  useEffect(() => {
    if (focused) {
      scale.value = withSpring(1.2, { damping: 10, stiffness: 200 });
    } else {
      scale.value = withTiming(1, { duration: 200 });
    }
  }, [focused]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <View style={styles.iconContainer}>
      <Animated.View style={[animatedStyle, focused && styles.activeIconBg]}>
        <Ionicons name={name} size={22} color={color} />
      </Animated.View>
      <Text numberOfLines={1} style={[styles.label, { color, fontWeight: focused ? "600" : "500" }]}>{label}</Text>
    </View>
  );
}

// Special Center Button Component
function CenterButton({ focused }: { focused: boolean }) {
  const scale = useSharedValue(1);

  useEffect(() => {
    scale.value = withSpring(focused ? 1.1 : 1, { damping: 12 });
  }, [focused]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={[styles.centerButtonOuter, animatedStyle]}>
      <View style={styles.centerButtonInner}>
        <Image
          source={require("@/assets/images/illustrations/ai-avatar.png")}
          style={styles.avatarImage}
          contentFit="contain"
        />
      </View>
    </Animated.View>
  );
}

export default function TabLayout() {
  const colors = useColors();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 90,
          borderTopLeftRadius: 28,
          borderTopRightRadius: 28,
          borderTopWidth: 0,
          elevation: 20,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.08,
          shadowRadius: 12,
          backgroundColor: "#FFFFFF",
          paddingBottom: 20, // Safe area padding
          paddingTop: 10,
        },
        tabBarBackground: () => (
          Platform.OS === "ios" ? (
            // Add an extra white layer behind blur to ensure opacity
            <View style={StyleSheet.absoluteFill}>
              <View style={[StyleSheet.absoluteFill, { backgroundColor: "rgba(255,255,255,0.9)" }]} />
              <BlurView intensity={40} tint="light" style={StyleSheet.absoluteFill} />
            </View>
          ) : null
        ),
        tabBarShowLabel: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: "#9CA3AF",
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon focused={focused} color={color} name={focused ? "home" : "home-outline"} label="Home" />
          ),
        }}
      />
      <Tabs.Screen
        name="subscription"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon
              focused={focused}
              color={focused ? "#D97706" : color}
              name={focused ? "diamond" : "diamond-outline"}
              label="Premium"
            />
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          tabBarIcon: ({ focused }) => <CenterButton focused={focused} />,
          tabBarAllowFontScaling: false,
          tabBarStyle: { display: "none" },
        }}
      />
      <Tabs.Screen
        name="plans"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon focused={focused} color={color} name={focused ? "calendar" : "calendar-outline"} label="Plans" />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <TabIcon focused={focused} color={color} name={focused ? "person" : "person-outline"} label="Profile" />
          ),
        }}
      />

      {/* Hidden Tabs */}
      <Tabs.Screen name="tips" options={{ href: null }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    height: 50,
    marginTop: 10,
    minWidth: 60, // Ensure enough width for text
  },
  label: {
    fontSize: 9.5, // Slightly smaller
    marginTop: 2,
    textAlign: "center",
  },
  activeIconBg: {
    // Optional: Add background bubble for active state
    // backgroundColor: "#eff6ff",
    // borderRadius: 12,
    // padding: 4,
  },
  centerButtonOuter: {
    marginBottom: 30, // Lifts the button
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#FFFFFF", // White background ring
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 10,
    padding: 4, // creates the white border effect
  },
  centerButtonInner: {
    flex: 1,
    width: "100%",
    height: "100%",
    borderRadius: 36,
    backgroundColor: "#7c3aed", // Fallback color
    overflow: "hidden",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
    backgroundColor: "#2E7D32", // Bloom Green
  }
});
