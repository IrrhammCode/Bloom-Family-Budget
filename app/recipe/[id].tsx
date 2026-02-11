import { Text, View, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import Animated, { FadeInUp } from "react-native-reanimated";
import { ScreenContainer } from "@/components/screen-container";
import { useApp } from "@/lib/app-context";
import { useColors } from "@/hooks/use-colors";

export default function RecipeDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { state } = useApp();
  const colors = useColors();
  
  const meal = state.currentBrief?.meals.find((m) => m.id === id);

  if (!meal) {
    return (
      <ScreenContainer className="flex-1 items-center justify-center px-8">
        <Text className="text-lg text-muted text-center">
          Recipe not found.
        </Text>
        <TouchableOpacity
          onPress={() => router.back()}
          className="mt-6"
        >
          <Text className="text-primary">Go Back</Text>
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
        <Animated.View entering={FadeInUp.duration(500)} className="px-6 pt-4 pb-6">
          <TouchableOpacity 
            onPress={() => router.back()}
            className="mb-4"
          >
            <Text className="text-primary">← Back to Brief</Text>
          </TouchableOpacity>
          
          <Text className="text-2xl font-semibold text-foreground mb-2">
            {meal.name}
          </Text>
          <Text className="text-base text-muted leading-6">
            {meal.description}
          </Text>
        </Animated.View>

        {/* Quick Info */}
        <Animated.View entering={FadeInUp.duration(500).delay(100)} className="px-6 mb-6">
          <View className="flex-row gap-4">
            <View style={[styles.infoCard, { backgroundColor: colors.surface }]}>
              <Text className="text-2xl font-semibold text-foreground">
                {meal.servings}
              </Text>
              <Text className="text-xs text-muted">servings</Text>
            </View>
            <View style={[styles.infoCard, { backgroundColor: colors.surface }]}>
              <Text className="text-2xl font-semibold text-foreground">
                ${meal.costPerServing.toFixed(2)}
              </Text>
              <Text className="text-xs text-muted">per serving</Text>
            </View>
          </View>
        </Animated.View>

        {/* Stretch Tip */}
        <Animated.View entering={FadeInUp.duration(500).delay(200)} className="px-6 mb-6">
          <View style={[styles.tipCard, { backgroundColor: colors.accent + "20" }]}>
            <Text className="text-xs font-medium text-accent uppercase tracking-wide mb-2">
              How to Stretch It
            </Text>
            <Text className="text-sm text-foreground leading-5">
              {meal.stretchTip}
            </Text>
          </View>
        </Animated.View>

        {/* Ingredients */}
        <Animated.View entering={FadeInUp.duration(500).delay(300)} className="px-6 mb-6">
          <Text className="text-lg font-semibold text-foreground mb-3">
            Key Ingredients
          </Text>
          <View style={[styles.ingredientsCard, { backgroundColor: colors.surface }]}>
            {meal.ingredients.map((ingredient, index) => (
              <View 
                key={index}
                style={[
                  styles.ingredientRow,
                  index < meal.ingredients.length - 1 && {
                    borderBottomWidth: 1,
                    borderBottomColor: colors.border,
                  },
                ]}
              >
                <View style={[styles.bullet, { backgroundColor: colors.primary }]} />
                <Text className="text-base text-foreground flex-1">
                  {ingredient}
                </Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Steps */}
        <Animated.View entering={FadeInUp.duration(500).delay(400)} className="px-6 mb-6">
          <Text className="text-lg font-semibold text-foreground mb-3">
            Simple Steps
          </Text>
          {meal.steps.map((step, index) => (
            <View key={index} className="flex-row mb-4">
              <View 
                style={[styles.stepNumber, { backgroundColor: colors.primary }]}
              >
                <Text className="text-white text-sm font-semibold">
                  {index + 1}
                </Text>
              </View>
              <Text className="text-base text-foreground flex-1 leading-6">
                {step}
              </Text>
            </View>
          ))}
        </Animated.View>

        {/* Freezer Tips */}
        <Animated.View entering={FadeInUp.duration(500).delay(500)} className="px-6 mb-6">
          <View style={[styles.freezerCard, { backgroundColor: colors.surface }]}>
            <Text className="text-sm font-medium text-foreground mb-2">
              ❄️ Freezer & Leftover Tips
            </Text>
            <Text className="text-sm text-muted leading-5">
              {meal.freezerTips}
            </Text>
          </View>
        </Animated.View>

        {/* Closure */}
        <Animated.View entering={FadeInUp.duration(500).delay(600)} className="px-6 pb-12">
          <Text className="text-sm text-muted text-center italic">
            That's all you need. Keep it simple.
          </Text>
        </Animated.View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 40,
  },
  infoCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  tipCard: {
    padding: 16,
    borderRadius: 12,
  },
  ingredientsCard: {
    borderRadius: 12,
    overflow: "hidden",
  },
  ingredientRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 12,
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
    borderRadius: 12,
  },
});
