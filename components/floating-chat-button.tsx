import { TouchableOpacity, StyleSheet, Platform, View, Text } from "react-native";
import { useRouter } from "expo-router";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withSequence,
  withDelay,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { Image } from "expo-image";
import * as Haptics from "expo-haptics";
import { useColors } from "@/hooks/use-colors";
import { useEffect } from "react";
import { Ionicons } from "@expo/vector-icons";

interface FloatingChatButtonProps {
  context?: string;
  planContext?: string | object;
}

export function FloatingChatButton({ context = "general", planContext }: FloatingChatButtonProps) {
  const router = useRouter();
  const colors = useColors();
  const scale = useSharedValue(1);
  const pulseOpacity = useSharedValue(0);

  // Subtle pulse animation on mount
  useEffect(() => {
    pulseOpacity.value = withDelay(
      1000,
      withRepeat(
        withSequence(
          withTiming(0.3, { duration: 1500 }),
          withTiming(0, { duration: 1500 })
        ),
        3, // Repeat 3 times then stop
        false
      )
    );
  }, []);

  const handlePress = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    scale.value = withSequence(
      withSpring(0.9, { damping: 15 }),
      withSpring(1, { damping: 15 })
    );

    router.push({
      pathname: "/chat",
      params: {
        context,
        planContext: planContext ? (typeof planContext === 'string' ? planContext : JSON.stringify(planContext)) : undefined
      }
    } as any);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const pulseStyle = useAnimatedStyle(() => ({
    opacity: pulseOpacity.value,
    transform: [{ scale: 1.3 }],
  }));

  // Determine button text based on context
  const buttonText = planContext
    ? "Chat about this"
    : "Ask Bloom";

  return (
    <View style={styles.container}>
      {/* Pulse ring */}
      <Animated.View
        style={[
          styles.pulseRing,
          { backgroundColor: colors.primary },
          pulseStyle
        ]}
      />

      {/* Main button */}
      <Animated.View style={animatedStyle}>
        <TouchableOpacity
          onPress={handlePress}
          style={[styles.button, { backgroundColor: colors.primary }]}
          activeOpacity={0.8}
        >
          <View style={styles.avatarContainer}>
            <Ionicons name="sparkles" size={18} color="#FFF" />
          </View>
          <Text style={styles.buttonText}>{buttonText}</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: Platform.OS === "ios" ? 100 : 80,
    right: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  pulseRing: {
    position: "absolute",
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingLeft: 10,
    paddingRight: 16,
    borderRadius: 28,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  avatarContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
});
