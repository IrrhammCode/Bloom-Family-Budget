import { useState } from "react";
import { Text, View, TouchableOpacity, StyleSheet, ScrollView, Dimensions, TextInput, Keyboard, Platform, Pressable } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeIn, FadeInUp } from "react-native-reanimated";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useApp } from "@/lib/app-context";
import { useFinancial } from "@/lib/financial-context";
import { PremiumBackground } from "@/components/ui/premium-background";
import { GradientButton } from "@/components/ui/gradient-button";
import { Ionicons } from "@expo/vector-icons";
import { NumericKeypad } from "@/components/ui/numeric-keypad";

const { width } = Dimensions.get("window");

// Pay frequency options
const PAY_FREQUENCIES = [
  { value: "weekly", label: "Weekly" },
  { value: "fortnightly", label: "Fortnightly" },
  { value: "monthly", label: "Monthly" },
];

export default function OnboardingStep2() {
  const router = useRouter();
  const colors = useColors();
  const { setOnboardingStep } = useApp();
  const { setIncome, setDailyLimit: saveDailyLimit } = useFinancial();

  // Monthly income
  const [monthlyIncome, setMonthlyIncome] = useState("");

  // Current savings/wallet
  const [currentSavings, setCurrentSavings] = useState("");

  // Pay frequency and day
  const [payFrequency, setPayFrequency] = useState("monthly");
  const [payDay, setPayDay] = useState("");
  const [dailyLimit, setDailyLimit] = useState("50");

  // Keypad State
  const [activeInput, setActiveInput] = useState<"income" | "savings" | "daily" | "payday" | null>(null);

  const formatNumber = (text: string) => {
    const clean = text.replace(/[^0-9]/g, '');
    if (clean) {
      return parseInt(clean).toLocaleString();
    }
    return '';
  };

  const handleNext = () => {
    const income = parseInt(monthlyIncome.replace(/[^0-9]/g, '')) || 0;
    const savings = parseInt(currentSavings.replace(/[^0-9]/g, '')) || 0;
    const payDayNum = parseInt(payDay) || 1;

    // Save to financial context
    setIncome(income);
    saveDailyLimit(parseInt(dailyLimit.replace(/[^0-9]/g, '')) || 50);

    setOnboardingStep(3);
    router.push("/onboarding/step3");
  };

  const handleBack = () => {
    router.back();
  };

  const canContinue = monthlyIncome.length > 0;

  // Keypad Handlers
  const handleKeypadPress = (digit: string) => {
    if (!activeInput) return;

    let setter;
    let currentValue;

    switch (activeInput) {
      case "income":
        setter = setMonthlyIncome;
        currentValue = monthlyIncome;
        break;
      case "savings":
        setter = setCurrentSavings;
        currentValue = currentSavings;
        break;
      case "daily":
        setter = setDailyLimit;
        currentValue = dailyLimit;
        break;
      case "payday":
        setter = setPayDay;
        currentValue = payDay;
        break;
    }

    if (setter) return setter(formatNumber(currentValue.replace(/,/g, "") + digit));
  };

  const handleKeypadDelete = () => {
    if (!activeInput) return;

    let setter;
    let currentValue;

    switch (activeInput) {
      case "income":
        setter = setMonthlyIncome;
        currentValue = monthlyIncome;
        break;
      case "savings":
        setter = setCurrentSavings;
        currentValue = currentSavings;
        break;
      case "daily":
        setter = setDailyLimit;
        currentValue = dailyLimit;
        break;
      case "payday":
        setter = setPayDay;
        currentValue = payDay;
        break;
    }

    if (setter && currentValue) {
      const deleted = currentValue.replace(/,/g, "").slice(0, -1);
      setter(deleted ? formatNumber(deleted) : "");
    }
  };

  const openKeypad = (input: "income" | "savings" | "daily" | "payday") => {
    Keyboard.dismiss(); // Close system keyboard if open
    setActiveInput(input);
  };

  const closeKeypad = () => {
    setActiveInput(null);
  };

  return (
    <PremiumBackground variant="home">
      <ScreenContainer edges={["bottom", "left", "right"]} style={styles.transparent}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[styles.scrollContent, { paddingBottom: activeInput ? 320 : 20 }]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Back Button */}
          <TouchableOpacity onPress={handleBack} style={styles.floatingBackButton}>
            <Ionicons name="arrow-back-circle" size={40} color="#4A4A4A" />
          </TouchableOpacity>

          {/* Hero Banner */}
          <Animated.View entering={FadeIn.duration(600)} style={styles.heroContainer}>
            <Image
              source={require("@/assets/images/illustrations/onboarding-2-premium.png")}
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
            <View style={[styles.progressBar, { backgroundColor: '#6B8E78' }]} />
            <View style={[styles.progressBar, { backgroundColor: colors.border }]} />
          </View>

          {/* Content */}
          <Animated.View entering={FadeInUp.duration(600).delay(200)} style={styles.contentPadding}>
            <Text style={styles.title}>Let's peek at your numbers 👀</Text>
            <Text style={styles.subtitle}>
              No judgement here — just a starting point so I can help you better
            </Text>

            {/* Privacy Reminder */}
            <View style={styles.privacyReminder}>
              <Ionicons name="lock-closed" size={14} color="#6B8E78" />
              <Text style={styles.privacyText}>Pinky promise — this stays between us</Text>
            </View>

            {/* Monthly Income */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>What comes in each month?</Text>
              <Text style={styles.sectionHint}>Roughly, after tax — no need to be exact!</Text>

              <TouchableOpacity
                activeOpacity={1}
                onPress={() => openKeypad('income')}
                style={[
                  styles.moneyInputWrapper,
                  activeInput === 'income' && styles.activeInputWrapper
                ]}
              >
                <Text style={styles.currencySymbol}>$</Text>
                <Text style={[styles.moneyInputText, !monthlyIncome && styles.placeholderText]}>
                  {monthlyIncome || "0"}
                </Text>
                <Text style={styles.perMonth}>/month</Text>
              </TouchableOpacity>
            </View>

            {/* Current Savings */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Got any savings tucked away?</Text>
              <Text style={styles.sectionHint}>Even $0 is a great starting point 🌱</Text>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => openKeypad('savings')}
                style={[
                  styles.moneyInputWrapper,
                  activeInput === 'savings' && styles.activeInputWrapper
                ]}
              >
                <Text style={styles.currencySymbol}>$</Text>
                <Text style={[styles.moneyInputText, !currentSavings && styles.placeholderText]}>
                  {currentSavings || "0"}
                </Text>
              </TouchableOpacity>
            </View>

            {/* Pay Day */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>When do you get paid?</Text>

              {/* Frequency Pills */}
              <View style={styles.frequencyRow}>
                {PAY_FREQUENCIES.map((freq) => (
                  <TouchableOpacity
                    key={freq.value}
                    onPress={() => setPayFrequency(freq.value)}
                    style={[
                      styles.frequencyPill,
                      payFrequency === freq.value && styles.frequencyPillSelected
                    ]}
                  >
                    <Text style={[
                      styles.frequencyText,
                      payFrequency === freq.value && styles.frequencyTextSelected
                    ]}>
                      {freq.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Pay Day Input */}
              <View style={styles.payDayRow}>
                <Text style={styles.payDayLabel}>
                  {payFrequency === "monthly" ? "Day of month:" : "Starting from day:"}
                </Text>
                <TouchableOpacity
                  activeOpacity={1}
                  onPress={() => openKeypad('payday')}
                  style={[
                    styles.payDayInputWrapper,
                    activeInput === 'payday' && styles.activeInputWrapper
                  ]}
                >
                  <Text style={[styles.moneyInputText, !payDay && styles.placeholderText]}>
                    {payDay || "1"}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Daily Spending Limit - NEW */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Daily spending comfort zone</Text>
              <Text style={styles.sectionHint}>What feels comfortable for daily expenses?</Text>
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => openKeypad('daily')}
                style={[
                  styles.moneyInputWrapper,
                  activeInput === 'daily' && styles.activeInputWrapper
                ]}
              >
                <Text style={styles.currencySymbol}>$</Text>
                <Text style={[styles.moneyInputText, !dailyLimit && styles.placeholderText]}>
                  {dailyLimit || "50"}
                </Text>
                <Text style={styles.perMonth}>/day</Text>
              </TouchableOpacity>
            </View>

          </Animated.View>

          <View style={{ height: 20 }} />
        </ScrollView>

        {/* CTA Button - Hide when keypad is open to give space, or keep it floating above? 
            Let's keep it but ensure keypad doesn't cover it if we used KeyboardAvoidingView logic,
            but here we are using manual padding.
        */}
        {!activeInput && (
          <Animated.View entering={FadeInUp.duration(600).delay(500)} style={styles.ctaContainer}>
            <GradientButton
              label="Almost There!"
              onPress={handleNext}
              variant="primary"
              disabled={!canContinue}
            />
          </Animated.View>
        )}

        {/* Custom Numeric Keypad */}
        <NumericKeypad
          isVisible={!!activeInput}
          onPress={handleKeypadPress}
          onDelete={handleKeypadDelete}
          onClose={closeKeypad}
        />

      </ScreenContainer>
    </PremiumBackground>
  );
}

const styles = StyleSheet.create({
  transparent: { backgroundColor: "transparent" },
  scrollView: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingBottom: 20 },
  floatingBackButton: {
    position: "absolute",
    top: 50,
    left: 20,
    zIndex: 10,
  },
  heroContainer: {
    width: width,
    height: width * 0.65,
    position: "relative",
    marginTop: -40,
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
    marginVertical: 16,
  },
  progressBar: {
    width: 40,
    height: 4,
    borderRadius: 2,
  },
  contentPadding: { paddingHorizontal: 24 },
  title: {
    fontSize: 26,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 8,
    color: "#3D3D3D",
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 12,
    color: "#8B8B8B",
    lineHeight: 20,
  },

  // Privacy Reminder
  privacyReminder: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginBottom: 24,
  },
  privacyText: {
    fontSize: 12,
    color: "#6B8E78",
    fontWeight: "600",
  },

  section: { marginBottom: 24 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 4,
    color: "#3D3D3D",
  },
  sectionHint: {
    fontSize: 13,
    color: "#A0A0A0",
    marginBottom: 12,
  },

  // Money Input
  moneyInputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: "#E8E4E0",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
  },
  activeInputWrapper: {
    borderColor: "#6B8E78",
    backgroundColor: "#F9FCFA",
  },
  currencySymbol: {
    fontSize: 24,
    fontWeight: "700",
    color: "#6B8E78",
    marginRight: 4,
  },
  moneyInputText: {
    flex: 1,
    fontSize: 28,
    fontWeight: "700",
    color: "#3D3D3D",
  },
  placeholderText: {
    color: "#C0C0C0",
  },
  perMonth: {
    fontSize: 14,
    color: "#A0A0A0",
    fontWeight: "500",
  },

  // Pay Day
  frequencyRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 14,
  },
  frequencyPill: {
    flex: 1,
    paddingVertical: 12,
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#E8E4E0",
    alignItems: "center",
  },
  frequencyPillSelected: {
    backgroundColor: "#E8F5EE",
    borderColor: "#6B8E78",
  },
  frequencyText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#5D5D5D",
  },
  frequencyTextSelected: {
    color: "#4A7C59",
  },
  payDayRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  payDayLabel: {
    fontSize: 14,
    color: "#6B6B6B",
  },
  payDayInputWrapper: {
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "#E8E4E0",
    paddingHorizontal: 20,
    paddingVertical: 10,
    minWidth: 70,
    alignItems: 'center',
    justifyContent: 'center',
  },

  ctaContainer: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    paddingTop: 16,
    backgroundColor: "transparent",
  },

});

