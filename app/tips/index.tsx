import { useState } from "react";
import { Text, View, TouchableOpacity, StyleSheet, ScrollView, Platform } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeInUp, FadeIn } from "react-native-reanimated";
import * as Haptics from "expo-haptics";
import { Image } from "expo-image";
import { ScreenContainer } from "@/components/screen-container";
import { FloatingChatButton } from "@/components/floating-chat-button";
import { useColors } from "@/hooks/use-colors";
import { useApp, tipsDatabase, CategoryId } from "@/lib/app-context";
import { Ionicons } from "@expo/vector-icons";

// Category icons mapping
const CATEGORY_ICONS: Record<CategoryId | "all", any> = {
  all: require("@/assets/images/illustrations/icon-tips_original.png"),
  food: require("@/assets/images/illustrations/icon-food.png"),
  home: require("@/assets/images/illustrations/icon-home.png"),
  shopping: require("@/assets/images/illustrations/icon-shopping.png"),
  investing: require("@/assets/images/illustrations/icon-investing.png"),
  tips: require("@/assets/images/illustrations/icon-tips_original.png"),
  bills: require("@/assets/images/illustrations/icon-home.png"), // Reusing home icon
  kids: require("@/assets/images/illustrations/icon-tips_original.png"), // Reusing tips icon
};

export default function TipsScreen() {
  const router = useRouter();
  const colors = useColors();
  const { state, toggleSaveTip } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | "all">("all");

  const handleBack = () => {
    router.back();
  };

  const handleSavedTips = () => {
    router.push("/tips/saved" as any);
  };

  const handleSaveTip = (tipId: string) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    toggleSaveTip(tipId);
  };

  const categories: { id: CategoryId | "all"; label: string }[] = [
    { id: "all", label: "All" },
    { id: "food", label: "Food" },
    { id: "home", label: "Home" },
    { id: "shopping", label: "Shopping" },
    { id: "investing", label: "Investing" },
    { id: "tips", label: "General" },
  ];

  const filteredTips = selectedCategory === "all"
    ? tipsDatabase
    : tipsDatabase.filter((tip) => tip.category === selectedCategory);

  return (
    <ScreenContainer edges={["top", "left", "right"]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerNav}>
            <TouchableOpacity onPress={handleBack}>
              <Text style={[styles.backText, { color: colors.primary }]}>← Back</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleSavedTips} style={[styles.savedButton, { backgroundColor: colors.accent + "15" }]}>
              <Text style={[styles.savedText, { color: colors.accent }]}>
                Saved ({state.savedTips.length})
              </Text>
            </TouchableOpacity>
          </View>

          <Animated.View entering={FadeIn.duration(500)} style={styles.heroSection}>
            <Image
              source={require("@/assets/images/illustrations/icon-tips_original.png")}
              style={styles.heroIcon}
              contentFit="contain"
            />
            <View style={styles.heroText}>
              <Text style={[styles.heroTitle, { color: colors.foreground }]}>Daily Tips</Text>
              <Text style={[styles.heroSubtitle, { color: colors.muted }]}>
                Quick ideas to help you save money every day.
              </Text>
            </View>
          </Animated.View>
        </View>

        {/* Category Filter */}
        <Animated.View entering={FadeInUp.duration(500).delay(100)} style={styles.filterSection}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryScroll}
          >
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                onPress={() => setSelectedCategory(cat.id)}
                style={[
                  styles.categoryPill,
                  {
                    backgroundColor: selectedCategory === cat.id ? colors.primary : colors.surface,
                    borderColor: selectedCategory === cat.id ? colors.primary : colors.border,
                  },
                ]}
                activeOpacity={0.7}
              >
                <Image
                  source={CATEGORY_ICONS[cat.id]}
                  style={[
                    styles.categoryIcon,
                    selectedCategory === cat.id && styles.categoryIconSelected
                  ]}
                  contentFit="contain"
                />
                <Text
                  style={[
                    styles.categoryLabel,
                    {
                      color: selectedCategory === cat.id ? "#FFFFFF" : colors.foreground,
                      fontWeight: selectedCategory === cat.id ? "600" : "400",
                    }
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Tips List */}
        <Animated.View entering={FadeInUp.duration(500).delay(200)} style={styles.tipsSection}>
          {filteredTips.map((tip) => {
            const isSaved = state.savedTips.includes(tip.id);
            return (
              <View
                key={tip.id}
                style={[styles.tipCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
              >
                <View style={styles.tipContent}>
                  <View style={styles.tipMain}>
                    <View style={styles.tipHeader}>
                      <View style={[styles.tipIconContainer, { backgroundColor: colors.background }]}>
                        <Image
                          source={CATEGORY_ICONS[tip.category]}
                          style={styles.tipIcon}
                          contentFit="contain"
                        />
                      </View>
                      <Text style={[styles.tipCategory, { color: colors.muted }]}>
                        {tip.category === "tips" ? "GENERAL" : tip.category.toUpperCase()}
                      </Text>
                    </View>
                    <Text style={[styles.tipTitle, { color: colors.foreground }]}>
                      {tip.title}
                    </Text>
                    <Text style={[styles.tipDescription, { color: colors.muted }]}>
                      {tip.description}
                    </Text>
                    {tip.savingsEstimate && (
                      <View style={[styles.savingsBadge, { backgroundColor: colors.primary + "12" }]}>
                        <Image
                          source={require("@/assets/images/illustrations/savings-jar.png")}
                          style={styles.savingsIcon}
                          contentFit="contain"
                        />
                        <Text style={[styles.savingsText, { color: colors.primary }]}>
                          {tip.savingsEstimate}
                        </Text>
                      </View>
                    )}
                  </View>
                  <TouchableOpacity
                    onPress={() => handleSaveTip(tip.id)}
                    style={[
                      styles.saveButton,
                      { backgroundColor: isSaved ? colors.accent + "20" : colors.background }
                    ]}
                  >
                    <Ionicons
                      name={isSaved ? "heart" : "heart-outline"}
                      size={20}
                      color={isSaved ? "#E57373" : "#C0C0C0"}
                    />
                  </TouchableOpacity>
                </View>
              </View>
            );
          })}
        </Animated.View>

        {/* Empty State */}
        {filteredTips.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={[styles.emptyText, { color: colors.muted }]}>
              No tips in this category yet.
            </Text>
          </View>
        )}

        {/* Encouragement */}
        <Animated.View entering={FadeInUp.duration(500).delay(300)} style={styles.encouragementSection}>
          <Text style={[styles.encouragement, { color: colors.muted }]}>
            "Try one new tip each week.{"\n"}Small changes, big impact."
          </Text>
        </Animated.View>
      </ScrollView>
      <FloatingChatButton context="tips" />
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
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },
  headerNav: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  backText: {
    fontSize: 16,
    fontWeight: "500",
  },
  savedButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  savedText: {
    fontSize: 14,
    fontWeight: "600",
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
    marginBottom: 4,
  },
  heroSubtitle: {
    fontSize: 15,
    lineHeight: 22,
  },
  filterSection: {
    marginTop: 20,
  },
  categoryScroll: {
    paddingHorizontal: 24,
    gap: 10,
  },
  categoryPill: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
  },
  categoryIcon: {
    width: 20,
    height: 20,
    marginRight: 6,
  },
  categoryIconSelected: {
    tintColor: "#FFFFFF",
  },
  categoryLabel: {
    fontSize: 14,
  },
  tipsSection: {
    paddingHorizontal: 24,
    marginTop: 20,
  },
  tipCard: {
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    marginBottom: 12,
  },
  tipContent: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  tipMain: {
    flex: 1,
  },
  tipHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  tipIconContainer: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  tipIcon: {
    width: 18,
    height: 18,
  },
  tipCategory: {
    fontSize: 11,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  tipDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
  savingsBadge: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
    marginTop: 12,
  },
  savingsIcon: {
    width: 16,
    height: 16,
    marginRight: 6,
  },
  savingsText: {
    fontSize: 12,
    fontWeight: "600",
  },
  saveButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 10,
  },
  saveIcon: {
    fontSize: 18,
  },
  emptyState: {
    paddingHorizontal: 24,
    marginTop: 32,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 14,
    textAlign: "center",
  },
  encouragementSection: {
    paddingHorizontal: 24,
    marginTop: 32,
    marginBottom: 24,
  },
  encouragement: {
    fontSize: 14,
    textAlign: "center",
    fontStyle: "italic",
    lineHeight: 22,
  },
});
