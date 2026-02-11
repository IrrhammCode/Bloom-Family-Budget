import { useEffect } from "react";
import { Text, View, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeInUp, FadeIn } from "react-native-reanimated";
import { Image } from "expo-image";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useApp, Meal } from "@/lib/app-context";

export default function MealPlanScreen() {
  const router = useRouter();
  const colors = useColors();
  const { state, generateMealPlan } = useApp();

  useEffect(() => {
    if (!state.currentMealPlan) {
      generateMealPlan();
    }
  }, []);

  const handleBack = () => {
    router.back();
  };

  const handleRecipePress = (meal: Meal) => {
    router.push(`/food/recipe/${meal.id}` as any);
  };

  const handleShoppingList = () => {
    router.push("/food/shopping-list" as any);
  };

  const handleNewPlan = () => {
    generateMealPlan();
  };

  if (!state.currentMealPlan) {
    return (
      <ScreenContainer edges={["top", "left", "right"]}>
        <View style={styles.loadingContainer}>
          <Image
            source={require("@/assets/images/illustrations/meal-plan.png")}
            style={styles.loadingImage}
            contentFit="contain"
          />
          <Text style={[styles.loadingText, { color: colors.muted }]}>Generating your meal plan...</Text>
        </View>
      </ScreenContainer>
    );
  }

  const { weekLabel, meals, totalCost } = state.currentMealPlan;
  const totalServings = meals.reduce((sum, m) => sum + m.servings, 0);
  const costPerServing = totalCost / totalServings;

  return (
    <ScreenContainer edges={["top", "left", "right"]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBack} style={styles.backButton}>
            <Text style={[styles.backText, { color: colors.primary }]}>← Back</Text>
          </TouchableOpacity>

          <Animated.View entering={FadeIn.duration(500)} style={styles.heroSection}>
            <Image
              source={require("@/assets/images/illustrations/meal-plan.png")}
              style={styles.heroIcon}
              contentFit="contain"
            />
            <View style={styles.heroText}>
              <Text style={[styles.heroTitle, { color: colors.foreground }]}>Your Meal Plan</Text>
              <Text style={[styles.heroSubtitle, { color: colors.muted }]}>{weekLabel}</Text>
            </View>
          </Animated.View>
        </View>

        {/* Summary Card */}
        <Animated.View entering={FadeInUp.duration(500).delay(100)} style={styles.summarySection}>
          <View style={[styles.summaryCard, { backgroundColor: colors.primary + "10", borderColor: colors.primary + "20" }]}>
            <View style={styles.summaryStats}>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: colors.foreground }]}>{meals.length}</Text>
                <Text style={[styles.statLabel, { color: colors.muted }]}>Meals</Text>
              </View>
              <View style={[styles.statDivider, { backgroundColor: colors.primary + "20" }]} />
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: colors.foreground }]}>{totalServings}</Text>
                <Text style={[styles.statLabel, { color: colors.muted }]}>Servings</Text>
              </View>
              <View style={[styles.statDivider, { backgroundColor: colors.primary + "20" }]} />
              <View style={styles.statItem}>
                <Text style={[styles.statValue, { color: colors.primary }]}>${totalCost.toFixed(0)}</Text>
                <Text style={[styles.statLabel, { color: colors.muted }]}>Total</Text>
              </View>
            </View>
            <View style={[styles.costPerServing, { backgroundColor: colors.background }]}>
              <Image
                source={require("@/assets/images/illustrations/savings-jar.png")}
                style={styles.savingsIcon}
                contentFit="contain"
              />
              <Text style={[styles.costPerServingText, { color: colors.muted }]}>
                That's just <Text style={[styles.costHighlight, { color: colors.primary }]}>${costPerServing.toFixed(2)}</Text> per serving
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Meals List */}
        <Animated.View entering={FadeInUp.duration(500).delay(200)} style={styles.mealsSection}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>This Week's Meals</Text>
          {meals.map((meal, index) => (
            <TouchableOpacity
              key={meal.id}
              onPress={() => handleRecipePress(meal)}
              style={[styles.mealCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
              activeOpacity={0.7}
            >
              <View style={styles.mealContent}>
                <View style={[styles.mealNumber, { backgroundColor: colors.primary + "15" }]}>
                  <Text style={[styles.mealNumberText, { color: colors.primary }]}>{index + 1}</Text>
                </View>
                <View style={styles.mealInfo}>
                  <Text style={[styles.mealName, { color: colors.foreground }]}>{meal.name}</Text>
                  <Text style={[styles.mealDescription, { color: colors.muted }]} numberOfLines={2}>
                    {meal.description}
                  </Text>
                  <View style={styles.mealMeta}>
                    <View style={styles.mealMetaItem}>
                      <Image
                        source={require("@/assets/images/illustrations/icon-food.png")}
                        style={styles.metaIcon}
                        contentFit="contain"
                      />
                      <Text style={[styles.metaText, { color: colors.muted }]}>{meal.servings} servings</Text>
                    </View>
                    <Text style={[styles.metaText, { color: colors.muted }]}>⏱️ {meal.prepTime}</Text>
                    <Text style={[styles.mealPrice, { color: colors.primary }]}>
                      ${(meal.costPerServing * meal.servings).toFixed(2)}
                    </Text>
                  </View>
                </View>
                <Text style={[styles.mealArrow, { color: colors.muted }]}>→</Text>
              </View>
            </TouchableOpacity>
          ))}
        </Animated.View>

        {/* Action Buttons */}
        <Animated.View entering={FadeInUp.duration(500).delay(300)} style={styles.actionsSection}>
          <TouchableOpacity
            onPress={handleShoppingList}
            style={[styles.primaryButton, { backgroundColor: colors.primary }]}
            activeOpacity={0.8}
          >
            <Image
              source={require("@/assets/images/illustrations/shopping-list.png")}
              style={styles.buttonIcon}
              contentFit="contain"
            />
            <Text style={styles.primaryButtonText}>View Shopping List</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleNewPlan}
            style={[styles.secondaryButton, { borderColor: colors.border }]}
            activeOpacity={0.7}
          >
            <Text style={[styles.secondaryButtonText, { color: colors.foreground }]}>Generate New Plan</Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Tip */}
        <Animated.View entering={FadeInUp.duration(500).delay(400)} style={styles.tipSection}>
          <View style={[styles.tipCard, { backgroundColor: colors.accent + "10", borderColor: colors.accent + "20" }]}>
            <Image
              source={require("@/assets/images/illustrations/icon-tips_original.png")}
              style={styles.tipIcon}
              contentFit="contain"
            />
            <Text style={[styles.tipText, { color: colors.muted }]}>
              <Text style={styles.tipLabel}>Pro tip:</Text> Cook all meals on Sunday. Store portions in the fridge for 3-4 days, freeze the rest.
            </Text>
          </View>
        </Animated.View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  loadingImage: {
    width: 100,
    height: 100,
    marginBottom: 16,
  },
  loadingText: {
    fontSize: 16,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  backButton: {
    marginBottom: 16,
  },
  backText: {
    fontSize: 16,
    fontWeight: "500",
  },
  heroSection: {
    flexDirection: "row",
    alignItems: "center",
  },
  heroIcon: {
    width: 56,
    height: 56,
    marginRight: 14,
  },
  heroText: {
    flex: 1,
  },
  heroTitle: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 2,
  },
  heroSubtitle: {
    fontSize: 15,
  },
  summarySection: {
    paddingHorizontal: 24,
    marginTop: 24,
  },
  summaryCard: {
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
  },
  summaryStats: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statValue: {
    fontSize: 28,
    fontWeight: "700",
  },
  statLabel: {
    fontSize: 12,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    height: 40,
    marginHorizontal: 8,
  },
  costPerServing: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
    paddingVertical: 12,
    borderRadius: 12,
  },
  savingsIcon: {
    width: 20,
    height: 20,
    marginRight: 8,
  },
  costPerServingText: {
    fontSize: 14,
  },
  costHighlight: {
    fontWeight: "700",
  },
  mealsSection: {
    paddingHorizontal: 24,
    marginTop: 28,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
  },
  mealCard: {
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 12,
  },
  mealContent: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  mealNumber: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  mealNumberText: {
    fontSize: 16,
    fontWeight: "700",
  },
  mealInfo: {
    flex: 1,
  },
  mealName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  mealDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  mealMeta: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    gap: 12,
  },
  mealMetaItem: {
    flexDirection: "row",
    alignItems: "center",
  },
  metaIcon: {
    width: 14,
    height: 14,
    marginRight: 4,
  },
  metaText: {
    fontSize: 12,
  },
  mealPrice: {
    fontSize: 12,
    fontWeight: "600",
  },
  mealArrow: {
    fontSize: 18,
    marginLeft: 8,
  },
  actionsSection: {
    paddingHorizontal: 24,
    marginTop: 24,
  },
  primaryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 16,
    borderRadius: 30,
  },
  buttonIcon: {
    width: 22,
    height: 22,
    marginRight: 10,
    tintColor: "#FFFFFF",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  secondaryButton: {
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
    borderWidth: 1,
    marginTop: 12,
  },
  secondaryButtonText: {
    fontSize: 15,
    fontWeight: "500",
  },
  tipSection: {
    paddingHorizontal: 24,
    marginTop: 24,
    marginBottom: 24,
  },
  tipCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
  },
  tipIcon: {
    width: 24,
    height: 24,
    marginRight: 12,
  },
  tipText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  tipLabel: {
    fontWeight: "600",
  },
});
