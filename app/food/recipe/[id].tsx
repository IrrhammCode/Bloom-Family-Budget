import { Text, View, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import Animated, { FadeInUp } from "react-native-reanimated";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useApp, mealDatabase } from "@/lib/app-context";

export default function RecipeDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const colors = useColors();
  const { state } = useApp();

  const handleBack = () => {
    router.back();
  };

  // Find meal from current plan or database
  let meal = state.currentMealPlan?.meals.find((m) => m.id === id);
  if (!meal) {
    meal = mealDatabase.find((m) => m.id === id);
  }

  if (!meal) {
    return (
      <ScreenContainer className="items-center justify-center px-6">
        <Text className="text-muted text-center">Recipe not found</Text>
        <TouchableOpacity onPress={handleBack} className="mt-4">
          <Text className="text-primary">Go back</Text>
        </TouchableOpacity>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer edges={["top", "left", "right"]}>
      <ScrollView 
        className="flex-1" 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="px-6 pt-4">
          <TouchableOpacity onPress={handleBack} className="mb-4">
            <Text className="text-primary">← Back</Text>
          </TouchableOpacity>
          
          <Animated.View entering={FadeInUp.duration(500)}>
            <Text className="text-2xl font-semibold text-foreground mb-2">
              {meal.name}
            </Text>
            <Text className="text-base text-muted leading-6">
              {meal.description}
            </Text>
          </Animated.View>
        </View>

        {/* Quick Info */}
        <Animated.View entering={FadeInUp.duration(500).delay(100)} className="px-6 mt-6">
          <View style={[styles.infoRow, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View className="items-center flex-1">
              <Text className="text-lg">🍽️</Text>
              <Text className="text-sm font-medium text-foreground mt-1">{meal.servings}</Text>
              <Text className="text-xs text-muted">servings</Text>
            </View>
            <View style={[styles.infoDivider, { backgroundColor: colors.border }]} />
            <View className="items-center flex-1">
              <Text className="text-lg">⏱️</Text>
              <Text className="text-sm font-medium text-foreground mt-1">{meal.prepTime}</Text>
              <Text className="text-xs text-muted">prep time</Text>
            </View>
            <View style={[styles.infoDivider, { backgroundColor: colors.border }]} />
            <View className="items-center flex-1">
              <Text className="text-lg">💰</Text>
              <Text className="text-sm font-medium text-foreground mt-1">${meal.costPerServing.toFixed(2)}</Text>
              <Text className="text-xs text-muted">per serving</Text>
            </View>
          </View>
        </Animated.View>

        {/* Ingredients */}
        <Animated.View entering={FadeInUp.duration(500).delay(200)} className="px-6 mt-6">
          <Text className="text-lg font-semibold text-foreground mb-4">Ingredients</Text>
          <View style={[styles.ingredientsCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            {meal.ingredients.map((ingredient, index) => (
              <View 
                key={index} 
                style={[
                  styles.ingredientRow,
                  index < meal.ingredients.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border }
                ]}
              >
                <View style={[styles.bullet, { backgroundColor: colors.primary }]} />
                <Text className="text-base text-foreground flex-1">{ingredient}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Steps */}
        <Animated.View entering={FadeInUp.duration(500).delay(300)} className="px-6 mt-6">
          <Text className="text-lg font-semibold text-foreground mb-4">Instructions</Text>
          {meal.steps.map((step, index) => (
            <View key={index} style={styles.stepRow}>
              <View style={[styles.stepNumber, { backgroundColor: colors.primary + "20" }]}>
                <Text style={{ color: colors.primary }} className="font-semibold">
                  {index + 1}
                </Text>
              </View>
              <Text className="text-base text-foreground flex-1 leading-6">{step}</Text>
            </View>
          ))}
        </Animated.View>

        {/* Freezer Tips */}
        <Animated.View entering={FadeInUp.duration(500).delay(400)} className="px-6 mt-6 mb-8">
          <View style={[styles.freezerCard, { backgroundColor: colors.accent + "15", borderColor: colors.accent + "30" }]}>
            <View className="flex-row items-center mb-2">
              <Text className="text-lg mr-2">❄️</Text>
              <Text className="text-base font-semibold text-foreground">Freezer Tips</Text>
            </View>
            <Text className="text-sm text-muted leading-5">{meal.freezerTips}</Text>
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
  infoRow: {
    flexDirection: "row",
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
  },
  infoDivider: {
    width: 1,
    height: 50,
    marginHorizontal: 8,
  },
  ingredientsCard: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: "hidden",
  },
  ingredientRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 12,
  },
  stepRow: {
    flexDirection: "row",
    marginBottom: 16,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
    marginTop: 2,
  },
  freezerCard: {
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
  },
});
