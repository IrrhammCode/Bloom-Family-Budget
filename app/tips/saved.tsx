import { Text, View, TouchableOpacity, StyleSheet, ScrollView, Platform } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeInUp } from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useApp, tipsDatabase } from "@/lib/app-context";
import { Ionicons } from "@expo/vector-icons";

const CATEGORY_ICONS: Record<string, { name: any; color: string }> = {
  food: { name: "nutrition-outline", color: "#22C55E" },
  home: { name: "home-outline", color: "#B8A5A3" },
  shopping: { name: "cart-outline", color: "#3B82F6" },
  investing: { name: "trending-up-outline", color: "#C49872" },
  tips: { name: "bulb-outline", color: "#F59E0B" },
};

export default function SavedTipsScreen() {
  const router = useRouter();
  const colors = useColors();
  const { state, toggleSaveTip } = useApp();

  const handleBack = () => {
    router.back();
  };

  const handleRemoveTip = (tipId: string) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    toggleSaveTip(tipId);
  };

  const savedTips = tipsDatabase.filter((tip) => state.savedTips.includes(tip.id));

  const getCategoryIcon = (category: string) => {
    return CATEGORY_ICONS[category] || CATEGORY_ICONS.tips;
  };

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
            <Ionicons name="arrow-back" size={24} color={colors.primary} />
          </TouchableOpacity>

          <Animated.View entering={FadeInUp.duration(500)}>
            <View className="flex-row items-center mb-2">
              <Ionicons name="heart" size={28} color="#E57373" style={{ marginRight: 12 }} />
              <Text className="text-2xl font-semibold text-foreground">Saved Tips</Text>
            </View>
            <Text className="text-base text-muted">
              Your collection of favorite money-saving tips.
            </Text>
          </Animated.View>
        </View>

        {/* Saved Tips List */}
        {savedTips.length > 0 ? (
          <Animated.View entering={FadeInUp.duration(500).delay(100)} className="px-6 mt-6">
            {savedTips.map((tip) => {
              const iconData = getCategoryIcon(tip.category);
              return (
                <View
                  key={tip.id}
                  style={[styles.tipCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
                >
                  <View className="flex-row items-start">
                    <View className="flex-1">
                      <View className="flex-row items-center mb-2">
                        <Ionicons name={iconData.name} size={16} color={iconData.color} style={{ marginRight: 8 }} />
                        <Text className="text-xs text-muted uppercase">
                          {tip.category === "tips" ? "General" : tip.category}
                        </Text>
                      </View>
                      <Text className="text-base font-medium text-foreground mb-1">
                        {tip.title}
                      </Text>
                      <Text className="text-sm text-muted leading-5">
                        {tip.description}
                      </Text>
                      {tip.savingsEstimate && (
                        <View
                          style={[styles.savingsBadge, { backgroundColor: colors.primary + "15" }]}
                          className="mt-3 self-start"
                        >
                          <View className="flex-row items-center">
                            <Ionicons name="wallet-outline" size={12} color={colors.primary} style={{ marginRight: 4 }} />
                            <Text className="text-xs font-medium" style={{ color: colors.primary }}>
                              {tip.savingsEstimate}
                            </Text>
                          </View>
                        </View>
                      )}
                    </View>
                    <TouchableOpacity
                      onPress={() => handleRemoveTip(tip.id)}
                      style={styles.removeButton}
                    >
                      <Ionicons name="heart" size={22} color="#E57373" />
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}
          </Animated.View>
        ) : (
          <Animated.View entering={FadeInUp.duration(500).delay(100)} className="px-6 mt-12 items-center">
            <View style={[styles.emptyIcon, { backgroundColor: colors.surface }]}>
              <Ionicons name="heart-outline" size={40} color="#D4D4D4" />
            </View>
            <Text className="text-lg font-medium text-foreground mt-4 text-center">
              No saved tips yet
            </Text>
            <Text className="text-sm text-muted mt-2 text-center">
              Tap the heart icon on any tip to save it here for easy reference.
            </Text>
            <TouchableOpacity
              onPress={handleBack}
              style={[styles.browseButton, { backgroundColor: colors.primary }]}
              activeOpacity={0.8}
            >
              <Text style={styles.browseButtonText}>Browse Tips</Text>
            </TouchableOpacity>
          </Animated.View>
        )}

        {/* Encouragement */}
        {savedTips.length > 0 && (
          <Animated.View entering={FadeInUp.duration(500).delay(200)} className="px-6 mt-8 mb-8">
            <Text className="text-sm text-muted text-center italic">
              "Review your saved tips weekly.{"\n"}Knowledge becomes action."
            </Text>
          </Animated.View>
        )}
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 40,
  },
  tipCard: {
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 12,
  },
  removeButton: {
    padding: 4,
    marginLeft: 8,
  },
  savingsBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  browseButton: {
    marginTop: 24,
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 25,
  },
  browseButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
