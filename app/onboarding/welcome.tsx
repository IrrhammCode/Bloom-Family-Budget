import { useEffect } from "react";
import { Text, View, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeIn, FadeInUp, FadeInDown } from "react-native-reanimated";
import { Image } from "expo-image";
import { PremiumBackground } from "@/components/ui/premium-background";
import { GradientButton } from "@/components/ui/gradient-button";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useApp } from "@/lib/app-context";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

export default function WelcomeScreen() {
  const router = useRouter();
  const colors = useColors();
  const { state, resetApp } = useApp();

  // Onboarding logic is now handled by root index redirector

  if (state.isLoading) {
    return (
      <ScreenContainer className="items-center justify-center">
        <Text className="text-muted">Loading...</Text>
      </ScreenContainer>
    );
  }

  const handleGetStarted = () => {
    router.push("/onboarding/step1");
  };

  return (
    <PremiumBackground variant="home">
      <ScreenContainer edges={["top", "bottom", "left", "right"]} style={styles.transparent}>
        <View style={styles.container}>
          {/* Hero Illustration */}
          <Animated.View
            entering={FadeIn.duration(800).delay(200)}
            style={styles.heroContainer}
          >
            <Image
              source={require("@/assets/images/illustrations/hero-welcome-clean.png")}
              style={styles.heroImage}
              contentFit="cover"
            />
            <LinearGradient
              colors={["transparent", "#FDFCF8"]}
              style={styles.heroGradient}
              start={{ x: 0.5, y: 0.6 }}
              end={{ x: 0.5, y: 1 }}
            />
          </Animated.View>

          {/* Content */}
          <View style={styles.contentContainer}>
            <Animated.View entering={FadeInUp.duration(600).delay(400)}>
              <Text style={[styles.title, { color: colors.foreground }]}>
                Your pocket guide to{"\n"}saving smarter
              </Text>
            </Animated.View>

            <Animated.View entering={FadeInUp.duration(600).delay(500)}>
              <Text style={[styles.subtitle, { color: colors.muted }]}>
                Save on food, bills, and shopping.{"\n"}
                Learn simple investing basics.{"\n"}
                All without the overwhelm.
              </Text>
            </Animated.View>

            <Animated.View entering={FadeInUp.duration(600).delay(600)}>
              <Text style={[styles.tagline, { color: colors.primary }]}>
                "Financial confidence for busy mums"
              </Text>
            </Animated.View>
          </View>

          {/* CTA Button */}
          <Animated.View
            entering={FadeInDown.duration(600).delay(700)}
            style={styles.ctaContainer}
          >
            <GradientButton
              label="Let's Get Started"
              onPress={handleGetStarted}
              variant="primary"
            />

            <Text style={[styles.ctaHint, { color: colors.muted }]}>
              Takes less than 2 minutes to set up
            </Text>


          </Animated.View>
        </View>
      </ScreenContainer>
    </PremiumBackground>
  );
}

const styles = StyleSheet.create({
  transparent: { backgroundColor: "transparent" },
  container: {
    flex: 1,
    paddingHorizontal: 0,
    paddingBottom: 40,
  },
  heroContainer: {
    alignItems: "center",
    justifyContent: "flex-start",
    width: "100%",
    height: width * 1.1,
    marginTop: -40,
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
    height: 200, // Smooth fade height
  },
  contentContainer: {
    alignItems: "center",
    paddingHorizontal: 24,
    marginTop: -60, // Reduced from -80 to give text more space
    paddingBottom: 20,
    backgroundColor: 'transparent',
  },
  title: {
    fontSize: 32, // Larger, more magazine-like
    fontFamily: "PlusJakartaSans_700Bold",
    textAlign: "center",
    lineHeight: 38,
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: "PlusJakartaSans_400Regular",
    textAlign: "center",
    lineHeight: 24,
    marginTop: 12,
  },
  tagline: {
    fontSize: 14,
    fontFamily: "PlusJakartaSans_600SemiBold",
    fontStyle: "italic",
    textAlign: "center",
    marginTop: 16,
    opacity: 0.8,
  },
  ctaContainer: {
    alignItems: "center",
    paddingTop: 16,
    width: "100%",
    paddingHorizontal: 24,
  },
  ctaHint: {
    fontSize: 13,
    fontFamily: "PlusJakartaSans_400Regular",
    marginTop: 12,
  },
});
