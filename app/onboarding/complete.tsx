import { Text, View, TouchableOpacity, StyleSheet, Dimensions, ScrollView, Platform } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeInUp, FadeIn } from "react-native-reanimated";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useApp } from "@/lib/app-context";
import { PremiumBackground } from "@/components/ui/premium-background";
import { GradientButton } from "@/components/ui/gradient-button";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

// Feature icons
const FEATURE_ICONS: Record<string, string> = {
  tips: "💡",
  food: "🥘",
  shopping: "🛍️",
};

export default function OnboardingComplete() {
  const router = useRouter();
  const colors = useColors();
  const { state, completeOnboarding, getTodaysTip } = useApp();

  const handleStart = () => {
    completeOnboarding();
    getTodaysTip();
    router.replace("/home");
  };

  const userName = state.profile.name || "there";

  const features = [
    { icon: "tips", text: "Daily tips tailored to you" },
    { icon: "food", text: "Meal planning that saves money" },
    { icon: "shopping", text: "Guides for every category you chose" },
  ];

  return (
    <PremiumBackground variant="home">
      <ScreenContainer edges={["bottom", "left", "right"]} style={styles.transparent}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Hero Banner */}
          <Animated.View
            entering={FadeIn.duration(600)}
            style={styles.heroContainer}
          >
            <Image
              source={require("@/assets/images/illustrations/onboarding-complete-premium.png")}
              style={styles.heroImage}
              contentFit="cover"
            />
            <LinearGradient
              colors={["transparent", colors.background]}
              style={styles.heroGradient}
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 1 }}
            />
          </Animated.View>

          {/* Content */}
          <Animated.View entering={FadeInUp.duration(600).delay(200)} style={styles.contentPadding}>
            {/* Title */}
            <View style={styles.titleContainer}>
              <Text style={[styles.title, { color: colors.foreground }]}>
                You're all set, {userName}!
              </Text>
            </View>

            {/* Message */}
            <View style={styles.messageContainer}>
              <Text style={[styles.message, { color: colors.muted }]}>
                Your personalized dashboard is ready.{"\n"}
                Let's start saving smarter together.
              </Text>
            </View>

            {/* What's Next Card */}
            <View
              style={[
                styles.nextCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  shadowColor: colors.primary,
                }
              ]}
            >
              <Text style={[styles.nextTitle, { color: colors.foreground }]}>
                What you'll find inside:
              </Text>
              <View style={styles.featuresList}>
                {features.map((feature, index) => (
                  <View key={index} style={styles.featureRow}>
                    <View style={[styles.featureIconContainer, { backgroundColor: colors.accent + "15" }]}>
                      <Text style={{ fontSize: 20 }}>{FEATURE_ICONS[feature.icon]}</Text>
                    </View>
                    <Text style={[styles.featureText, { color: colors.muted }]}>
                      {feature.text}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </Animated.View>
        </ScrollView>

        {/* CTA Button */}
        <Animated.View entering={FadeInUp.duration(600).delay(800)} style={styles.ctaContainer}>
          <GradientButton
            label="Let's Go!"
            onPress={handleStart}
            variant="primary"
          />
        </Animated.View>
      </ScreenContainer>
    </PremiumBackground>
  );
}

const styles = StyleSheet.create({
  transparent: { backgroundColor: "transparent" },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  heroContainer: {
    width: width,
    height: width * 0.85,
    position: "relative",
    marginTop: -40, // Pull up into status bar area if desired, or remove
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  heroGradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
  },
  contentPadding: {
    paddingHorizontal: 24,
  },
  titleContainer: {
    alignItems: "center",
    marginBottom: 8,
  },
  title: {
    fontSize: 28,
    fontFamily: "PlusJakartaSans_700Bold",
    textAlign: "center",
  },
  messageContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  message: {
    fontSize: 16,
    fontFamily: "PlusJakartaSans_400Regular",
    textAlign: "center",
    lineHeight: 24,
  },
  nextCard: {
    width: "100%",
    padding: 24,
    borderRadius: 24,
    borderWidth: 1,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  nextTitle: {
    fontSize: 16,
    fontFamily: "PlusJakartaSans_600SemiBold",
    marginBottom: 16,
  },
  featuresList: {
    gap: 16,
  },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  featureIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  featureText: {
    fontSize: 15,
    fontFamily: "PlusJakartaSans_500Medium",
    flex: 1,
    lineHeight: 22,
  },
  ctaContainer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    paddingTop: 16,
  },
});
