import { useState } from "react";
import { Text, View, TouchableOpacity, TextInput, StyleSheet, Dimensions, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import Animated, { FadeIn, FadeInUp } from "react-native-reanimated";
import { Image } from "expo-image";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useApp } from "@/lib/app-context";
import { PremiumBackground } from "@/components/ui/premium-background";
import { GradientButton } from "@/components/ui/gradient-button";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

export default function OnboardingStep1() {
  const router = useRouter();
  const colors = useColors();
  const { state, updateProfile, setOnboardingStep } = useApp();

  const [name, setName] = useState(state.profile.name || "");

  const canContinue = name.trim().length > 0;

  const handleNext = () => {
    updateProfile({ name: name.trim() });
    setOnboardingStep(2);
    router.push("/onboarding/step2");
  };

  return (
    <PremiumBackground variant="home">
      <ScreenContainer edges={["top", "bottom", "left", "right"]} style={styles.transparent}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.keyboardView}
          keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* Illustration Hero */}
            <Animated.View
              entering={FadeIn.duration(600)}
              style={styles.heroContainer}
            >
              <Image
                source={require("@/assets/images/illustrations/onboarding-1-premium.png")}
                style={styles.heroImage}
                contentFit="cover"
              />
              <LinearGradient
                colors={["transparent", "#FDFCF8"]}
                style={styles.heroGradient}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 1 }}
              />
            </Animated.View>

            {/* Progress Indicator */}
            <View style={styles.progressContainer}>
              <View style={[styles.progressBar, { backgroundColor: '#6B8E78' }]} />
              <View style={[styles.progressBar, { backgroundColor: colors.border }]} />
              <View style={[styles.progressBar, { backgroundColor: colors.border }]} />
            </View>

            {/* Content */}
            <Animated.View entering={FadeInUp.duration(600).delay(200)}>
              <Text style={styles.title}>Hey there, Mama 💚</Text>
              <Text style={styles.subtitle}>
                I'm Bloom — your calm corner for managing life's little (and big) things
              </Text>
            </Animated.View>

            {/* Privacy Notice */}
            <Animated.View entering={FadeInUp.duration(600).delay(250)} style={styles.privacyCard}>
              <View style={styles.privacyIcon}>
                <Ionicons name="shield-checkmark" size={20} color="#6B8E78" />
              </View>
              <View style={styles.privacyContent}>
                <Text style={styles.privacyTitle}>Just between us 🤫</Text>
                <Text style={styles.privacyDesc}>
                  Everything stays safe on your phone. Your budget, your business — no one else's.
                </Text>
              </View>
            </Animated.View>

            {/* Name Input */}
            <Animated.View entering={FadeInUp.duration(600).delay(300)} style={styles.inputSection}>
              <Text style={styles.label}>First things first — what's your name?</Text>
              <View style={styles.inputWrapper}>
                <Ionicons name="person-outline" size={20} color="#A0A0A0" />
                <TextInput
                  value={name}
                  onChangeText={setName}
                  placeholder="Your first name"
                  placeholderTextColor="#B8B8B8"
                  style={styles.textInput}
                  autoCapitalize="words"
                  autoFocus
                />
              </View>
            </Animated.View>

          </ScrollView>

          {/* CTA Button */}
          <Animated.View
            entering={FadeInUp.duration(600).delay(400)}
            style={styles.ctaContainer}
          >
            <GradientButton
              label="Let's Go!"
              onPress={handleNext}
              variant="primary"
              disabled={!canContinue}
            />
          </Animated.View>
        </KeyboardAvoidingView>
      </ScreenContainer>
    </PremiumBackground>
  );
}

const styles = StyleSheet.create({
  transparent: { backgroundColor: "transparent" },
  keyboardView: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 0,
    paddingBottom: 20,
  },
  heroContainer: {
    width: width,
    height: width * 0.7,
    marginLeft: -24,
    marginBottom: 20,
    position: "relative",
  },
  heroImage: { width: "100%", height: "100%" },
  heroGradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
  },
  progressContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    marginBottom: 24,
  },
  progressBar: {
    width: 40,
    height: 4,
    borderRadius: 2,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 8,
    color: "#3D3D3D",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    textAlign: "center",
    marginBottom: 24,
    color: "#8B8B8B",
    lineHeight: 22,
  },

  // Privacy Notice
  privacyCard: {
    flexDirection: "row",
    backgroundColor: "#F5FAF8",
    borderRadius: 14,
    padding: 16,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: "#E0EDE8",
  },
  privacyIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#E0EDE8",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  privacyContent: { flex: 1 },
  privacyTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#2D5A3D",
    marginBottom: 4,
  },
  privacyDesc: {
    fontSize: 12,
    color: "#5D7A6A",
    lineHeight: 18,
  },

  inputSection: { marginBottom: 28 },
  label: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
    color: "#3D3D3D",
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "#E8E4E0",
    height: 56,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  textInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    fontWeight: "500",
    color: "#3D3D3D",
  },
  ctaContainer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    backgroundColor: "transparent",
  },
});
