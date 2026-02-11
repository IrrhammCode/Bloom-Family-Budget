import { Text, View, TouchableOpacity, StyleSheet, ScrollView, Dimensions } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeInUp, FadeIn } from "react-native-reanimated";
import { Image } from "expo-image";
import { ScreenContainer } from "@/components/screen-container";
import { FloatingChatButton } from "@/components/floating-chat-button";
import { useColors } from "@/hooks/use-colors";

const { width } = Dimensions.get("window");
const SEASON_CARD_WIDTH = (width - 48 - 12) / 2;

export default function SmartShoppingScreen() {
  const router = useRouter();
  const colors = useColors();

  const handleBack = () => {
    router.back();
  };

  const storeGuide = [
    { category: "Fresh Produce", best: "Local markets, Aldi", tip: "Shop late for markdowns" },
    { category: "Pantry Staples", best: "Costco, Aldi", tip: "Buy in bulk" },
    { category: "Meat & Protein", best: "Butchers, Costco", tip: "Buy whole & portion" },
    { category: "Cleaning Products", best: "Aldi, Bunnings", tip: "Store brands work great" },
    { category: "Baby Products", best: "Chemist Warehouse", tip: "Use loyalty programs" },
  ];

  const brandComparisons = [
    { product: "Laundry Detergent", branded: "$18-25", generic: "$8-12", savings: "50-60%" },
    { product: "Cereal", branded: "$6-8", generic: "$3-4", savings: "50%" },
    { product: "Pasta", branded: "$3-4", generic: "$1-2", savings: "50-70%" },
    { product: "Canned Tomatoes", branded: "$2-3", generic: "$0.80-1.20", savings: "60%" },
  ];

  const seasonalTips = [
    { season: "Summer", items: "Stone fruits, berries, zucchini, tomatoes" },
    { season: "Autumn", items: "Apples, pears, pumpkin, sweet potato" },
    { season: "Winter", items: "Citrus, broccoli, cauliflower, cabbage" },
    { season: "Spring", items: "Asparagus, peas, strawberries, spinach" },
  ];

  const goldenRules = [
    "Never shop hungry — you'll spend 64% more",
    "Make a list and stick to it",
    "Check unit prices, not just total prices",
    "Shop the perimeter of the store first",
    "Use apps like Frugl to compare prices",
  ];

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
              source={require("@/assets/images/illustrations/icon-shopping.png")}
              style={styles.heroIcon}
              contentFit="contain"
            />
            <View style={styles.heroText}>
              <Text style={[styles.heroTitle, { color: colors.foreground }]}>Smart Shopping</Text>
              <Text style={[styles.heroSubtitle, { color: colors.muted }]}>
                Shop smarter, not harder. Save without sacrificing quality.
              </Text>
            </View>
          </Animated.View>
        </View>

        {/* Golden Rules */}
        <Animated.View entering={FadeInUp.duration(500).delay(100)} style={styles.rulesSection}>
          <View style={[styles.rulesCard, { backgroundColor: colors.primary + "10", borderColor: colors.primary + "20" }]}>
            <View style={styles.rulesHeader}>
              <Image
                source={require("@/assets/images/illustrations/icon-tips_original.png")}
                style={styles.rulesIcon}
                contentFit="contain"
              />
              <Text style={[styles.rulesTitle, { color: colors.foreground }]}>Golden Rules of Shopping</Text>
            </View>
            {goldenRules.map((rule, index) => (
              <View key={index} style={styles.ruleItem}>
                <View style={[styles.ruleBullet, { backgroundColor: colors.primary }]} />
                <Text style={[styles.ruleText, { color: colors.foreground }]}>{rule}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Store Guide */}
        <Animated.View entering={FadeInUp.duration(500).delay(200)} style={styles.storeSection}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Where to Shop</Text>
          <View style={[styles.tableCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            {storeGuide.map((item, index) => (
              <View 
                key={index}
                style={[
                  styles.tableRow,
                  index < storeGuide.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border }
                ]}
              >
                <View style={styles.tableRowMain}>
                  <Text style={[styles.categoryName, { color: colors.foreground }]}>{item.category}</Text>
                  <Text style={[styles.categoryBest, { color: colors.muted }]}>Best: {item.best}</Text>
                </View>
                <View style={[styles.tipBadge, { backgroundColor: colors.accent + "12" }]}>
                  <Text style={[styles.tipBadgeText, { color: colors.accent }]}>{item.tip}</Text>
                </View>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Brand Comparison */}
        <Animated.View entering={FadeInUp.duration(500).delay(300)} style={styles.comparisonSection}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Brand vs Generic</Text>
          <View style={[styles.tableCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View style={[styles.tableHeader, { backgroundColor: colors.background }]}>
              <Text style={[styles.headerText, styles.headerProduct, { color: colors.muted }]}>Product</Text>
              <Text style={[styles.headerText, styles.headerPrice, { color: colors.muted }]}>Brand</Text>
              <Text style={[styles.headerText, styles.headerPrice, { color: colors.muted }]}>Generic</Text>
              <Text style={[styles.headerText, styles.headerSave, { color: colors.muted }]}>Save</Text>
            </View>
            {brandComparisons.map((item, index) => (
              <View 
                key={index}
                style={[
                  styles.comparisonRow,
                  index < brandComparisons.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border }
                ]}
              >
                <Text style={[styles.comparisonProduct, { color: colors.foreground }]}>{item.product}</Text>
                <Text style={[styles.comparisonPrice, { color: colors.muted }]}>{item.branded}</Text>
                <Text style={[styles.comparisonPrice, { color: colors.foreground }]}>{item.generic}</Text>
                <Text style={[styles.comparisonSave, { color: colors.primary }]}>{item.savings}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Seasonal Guide */}
        <Animated.View entering={FadeInUp.duration(500).delay(400)} style={styles.seasonalSection}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Seasonal Produce</Text>
          <Text style={[styles.seasonalSubtitle, { color: colors.muted }]}>
            Buying in-season produce is cheaper and tastes better.
          </Text>
          <View style={styles.seasonalGrid}>
            {seasonalTips.map((tip, index) => (
              <View 
                key={index}
                style={[styles.seasonCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
              >
                <Text style={[styles.seasonName, { color: colors.foreground }]}>{tip.season}</Text>
                <Text style={[styles.seasonItems, { color: colors.muted }]}>{tip.items}</Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Encouragement */}
        <Animated.View entering={FadeInUp.duration(500).delay(500)} style={styles.encouragementSection}>
          <Text style={[styles.encouragement, { color: colors.muted }]}>
            "Every dollar saved is a dollar earned.{"\n"}You've got this."
          </Text>
        </Animated.View>
      </ScrollView>
      <FloatingChatButton context="shopping" />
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
    width: 64,
    height: 64,
    marginRight: 16,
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
  rulesSection: {
    paddingHorizontal: 24,
    marginTop: 24,
  },
  rulesCard: {
    padding: 18,
    borderRadius: 20,
    borderWidth: 1,
  },
  rulesHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  rulesIcon: {
    width: 28,
    height: 28,
    marginRight: 10,
  },
  rulesTitle: {
    fontSize: 16,
    fontWeight: "700",
  },
  ruleItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  ruleBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 6,
    marginRight: 10,
  },
  ruleText: {
    fontSize: 14,
    flex: 1,
    lineHeight: 20,
  },
  storeSection: {
    paddingHorizontal: 24,
    marginTop: 28,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 14,
  },
  tableCard: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
  },
  tableRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
  },
  tableRowMain: {
    flex: 1,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: "600",
  },
  categoryBest: {
    fontSize: 12,
    marginTop: 2,
  },
  tipBadge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    maxWidth: 120,
  },
  tipBadgeText: {
    fontSize: 11,
    fontWeight: "500",
  },
  comparisonSection: {
    paddingHorizontal: 24,
    marginTop: 28,
  },
  tableHeader: {
    flexDirection: "row",
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  headerText: {
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  headerProduct: {
    flex: 1,
  },
  headerPrice: {
    width: 60,
    textAlign: "center",
  },
  headerSave: {
    width: 50,
    textAlign: "right",
  },
  comparisonRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  comparisonProduct: {
    flex: 1,
    fontSize: 14,
  },
  comparisonPrice: {
    width: 60,
    fontSize: 13,
    textAlign: "center",
  },
  comparisonSave: {
    width: 50,
    fontSize: 13,
    fontWeight: "700",
    textAlign: "right",
  },
  seasonalSection: {
    paddingHorizontal: 24,
    marginTop: 28,
  },
  seasonalSubtitle: {
    fontSize: 14,
    marginBottom: 14,
  },
  seasonalGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  seasonCard: {
    width: SEASON_CARD_WIDTH,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
  },
  seasonName: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 4,
  },
  seasonItems: {
    fontSize: 12,
    lineHeight: 18,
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
