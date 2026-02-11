import { Text, View, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeInUp } from "react-native-reanimated";
import { ScreenContainer } from "@/components/screen-container";
import { useApp, Meal } from "@/lib/app-context";
import { useColors } from "@/hooks/use-colors";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

export default function WeeklyBriefScreen() {
  const router = useRouter();
  const { state, generateWeeklyBrief } = useApp();
  const colors = useColors();
  const brief = state.currentBrief;

  const triggerHaptic = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  if (!brief) {
    return (
      <ScreenContainer className="flex-1 items-center justify-center px-8">
        <Text className="text-lg text-muted text-center mb-6">
          Let's create your first weekly brief.
        </Text>
        <TouchableOpacity
          onPress={async () => {
            triggerHaptic();
            await generateWeeklyBrief();
          }}
          style={[styles.primaryButton, { backgroundColor: colors.primary }]}
        >
          <Text className="text-white font-semibold">Generate Brief</Text>
        </TouchableOpacity>
      </ScreenContainer>
    );
  }

  const navigateToRecipe = (meal: Meal) => {
    triggerHaptic();
    router.push(`/recipe/${meal.id}`);
  };

  const navigateToShoppingList = () => {
    triggerHaptic();
    router.push("/food/shopping-list");
  };

  const navigateToHome = () => {
    triggerHaptic();
    router.push("/home");
  };

  const navigateToGuide = () => {
    triggerHaptic();
    router.push("/guide");
  };

  return (
    <ScreenContainer edges={["top", "left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <Animated.View entering={FadeInUp.duration(500)} className="px-6 pt-4 pb-6">
          <Text className="text-sm text-muted mb-1">{brief.weekLabel}</Text>
          <Text className="text-2xl font-semibold text-foreground">
            Your Weekly Brief
          </Text>
        </Animated.View>

        {/* This Week's Focus */}
        <Animated.View entering={FadeInUp.duration(500).delay(100)} className="px-6 mb-6">
          <View style={[styles.focusCard, { backgroundColor: colors.primary + "15" }]}>
            <Text className="text-xs font-medium text-primary uppercase tracking-wide mb-2">
              This Week's Focus
            </Text>
            <Text className="text-lg font-medium text-foreground mb-2">
              {brief.focus.title}
            </Text>
            <Text className="text-sm text-muted leading-6">
              {brief.focus.explanation}
            </Text>
          </View>
        </Animated.View>

        {/* Meal Strategy */}
        <Animated.View entering={FadeInUp.duration(500).delay(200)} className="px-6 mb-6">
          <Text className="text-lg font-semibold text-foreground mb-3">
            Meal Strategy
          </Text>
          <Text className="text-sm text-muted mb-4">
            Not just meals — a plan that stretches across days.
          </Text>

          {brief.meals.map((meal, index) => (
            <TouchableOpacity
              key={meal.id}
              onPress={() => navigateToRecipe(meal)}
              style={[styles.mealCard, { backgroundColor: colors.surface }]}
              activeOpacity={0.7}
            >
              <View className="flex-row justify-between items-start mb-2">
                <Text className="text-base font-medium text-foreground flex-1 pr-4">
                  {meal.name}
                </Text>
                <Text className="text-sm text-primary">
                  View →
                </Text>
              </View>
              <Text className="text-sm text-muted mb-2" numberOfLines={2}>
                {meal.description}
              </Text>
              <Text className="text-xs text-accent italic">
                {meal.stretchTip}
              </Text>
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* Cost Awareness */}
        <Animated.View entering={FadeInUp.duration(500).delay(300)} className="px-6 mb-6">
          <View style={[styles.costCard, { backgroundColor: colors.surface }]}>
            <Text className="text-sm font-medium text-foreground mb-3">
              Estimated Costs
            </Text>
            <View className="flex-row justify-between mb-2">
              <Text className="text-sm text-muted">Total grocery cost</Text>
              <Text className="text-sm font-medium text-foreground">
                ~${brief.totalCost.toFixed(2)}
              </Text>
            </View>
            <View className="flex-row justify-between mb-3">
              <Text className="text-sm text-muted">Per portion</Text>
              <Text className="text-sm font-medium text-foreground">
                ~${brief.costPerPortion.toFixed(2)}
              </Text>
            </View>
            <Text className="text-xs text-muted italic">
              That's less than half the cost of takeaway.
            </Text>
          </View>
        </Animated.View>

        {/* Shopping Rules */}
        <Animated.View entering={FadeInUp.duration(500).delay(400)} className="px-6 mb-6">
          <Text className="text-lg font-semibold text-foreground mb-3">
            This Week's Shopping Rules
          </Text>
          {brief.shoppingRules.map((rule, index) => (
            <View key={index} className="flex-row mb-3">
              <View
                style={[styles.ruleDot, { backgroundColor: colors.primary }]}
              />
              <Text className="text-sm text-muted flex-1 leading-5">
                {rule}
              </Text>
            </View>
          ))}
        </Animated.View>

        {/* Home Saving Tip */}
        <Animated.View entering={FadeInUp.duration(500).delay(500)} className="px-6 mb-6">
          <View style={[styles.tipCard, { backgroundColor: colors.accent + "20" }]}>
            <Text className="text-xs font-medium text-accent uppercase tracking-wide mb-2">
              One Home Saving Focus
            </Text>
            <Text className="text-base font-medium text-foreground mb-2">
              {brief.homeSavingTip.title}
            </Text>
            <Text className="text-sm text-muted leading-5">
              {brief.homeSavingTip.description}
            </Text>
          </View>
        </Animated.View>

        {/* Shopping List Button */}
        <Animated.View entering={FadeInUp.duration(500).delay(600)} className="px-6 mb-6">
          <TouchableOpacity
            onPress={navigateToShoppingList}
            style={[styles.primaryButton, { backgroundColor: colors.primary }]}
            activeOpacity={0.8}
          >
            <Text className="text-white font-semibold text-base">
              View Shopping List
            </Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Navigation Links */}
        <Animated.View entering={FadeInUp.duration(500).delay(700)} className="px-6 mb-6">
          <View className="flex-row justify-center gap-6">
            <TouchableOpacity onPress={navigateToHome} activeOpacity={0.7}>
              <Text className="text-sm text-primary">Back to Home</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={navigateToGuide} activeOpacity={0.7}>
              <Text className="text-sm text-primary">Investing Guide</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>

        {/* Closure Message */}
        <Animated.View entering={FadeInUp.duration(500).delay(800)} className="px-6 pb-12">
          <View style={[styles.closureCard, { borderColor: colors.border }]}>
            <Text className="text-sm text-muted text-center italic">
              That's enough for this week.{"\n"}
              You've done what matters.
            </Text>
          </View>
        </Animated.View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 40,
  },
  focusCard: {
    padding: 20,
    borderRadius: 16,
  },
  mealCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  costCard: {
    padding: 16,
    borderRadius: 12,
  },
  ruleDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 6,
    marginRight: 12,
  },
  tipCard: {
    padding: 20,
    borderRadius: 16,
  },
  primaryButton: {
    paddingVertical: 16,
    borderRadius: 32,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  closureCard: {
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
  },
});
