import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { Image } from "expo-image";
import Animated, { FadeInUp, FadeIn } from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";
import { useSubscription } from "@/lib/subscription-provider";
import { Alert } from "react-native";

export default function GroceryModeScreen() {
  const router = useRouter();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { isPremium } = useSubscription();

  const handlePlanMeals = () => {
    router.push("/food/budget-planner");
  };

  const handleFindSavings = () => {
    router.push("/food/price-compare-input");
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Standardized Hero Banner */}
        <Animated.View entering={FadeIn.duration(600)} style={styles.heroSection}>
          <Image
            source={require("../../assets/images/food/hero-banner.png")}
            style={styles.heroBanner}
            contentFit="cover"
            transition={200}
          />
          <LinearGradient
            colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.1)', 'rgba(0,0,0,0.4)', 'rgba(0,0,0,0.7)']}
            style={styles.heroOverlay}
          >
            {/* Header with Back Button */}
            <View style={styles.header}>
              <TouchableOpacity onPress={() => router.back()} style={[styles.backButton, { backgroundColor: "rgba(255,255,255,0.2)" }]}>
                <Ionicons name="arrow-back" size={22} color="#fff" />
              </TouchableOpacity>
            </View>

            <View style={styles.heroContent}>
              <Text style={styles.heroTitle}>Nourish Your Family 🥗</Text>
              <Text style={styles.heroSubtitle}>
                Eat better for much less — delicious, healthy, and on budget.
              </Text>
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Mode Selection Cards */}
        <View style={styles.cardsContainer}>

          {/* Plan Meals Card */}
          <Animated.View entering={FadeInUp.duration(500).delay(100)}>
            <TouchableOpacity onPress={handlePlanMeals} activeOpacity={0.9}>
              <LinearGradient
                colors={['#FFF', '#F9FAFB']}
                style={styles.modeCard}
              >
                <View style={[styles.modeIconContainer, { backgroundColor: '#E8F5EE' }]}>
                  <Ionicons name="calendar" size={28} color="#6B8E78" />
                </View>
                <View style={styles.modeContent}>
                  <Text style={[styles.modeTitle, { color: colors.foreground }]}>Yummy & Thrifty Meal Plans</Text>
                  <Text style={[styles.modeDesc, { color: colors.muted }]}>
                    Weekly plans your family will love, tailored to your budget.
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.muted} />
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>

          {/* Find Savings Card */}
          <Animated.View entering={FadeInUp.duration(500).delay(200)}>
            <TouchableOpacity onPress={handleFindSavings} activeOpacity={0.9}>
              <LinearGradient
                colors={['#FFF', '#F9FAFB']}
                style={styles.modeCard}
              >
                <View style={[styles.modeIconContainer, { backgroundColor: '#FDFCF6' }]}>
                  <Ionicons name="pricetag" size={28} color="#C49872" />
                </View>
                <View style={styles.modeContent}>
                  <Text style={[styles.modeTitle, { color: colors.foreground }]}>Smart Brand Swaps</Text>
                  <Text style={[styles.modeDesc, { color: colors.muted }]}>
                    Find the best value swap for your shopping list.
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={colors.muted} />
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>

        </View>

        {/* Quick Stats */}
        <Animated.View entering={FadeInUp.duration(500).delay(300)} style={styles.statsSection}>
          <View style={[styles.statCard, { backgroundColor: '#FFF' }]}>
            <Text style={[styles.statValue, { color: '#6B8E78' }]}>$0</Text>
            <Text style={[styles.statLabel, { color: colors.muted }]}>SAVED</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: '#FFF' }]}>
            <Text style={[styles.statValue, { color: '#C49872' }]}>0</Text>
            <Text style={[styles.statLabel, { color: colors.muted }]}>PLANS</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: '#FFF' }]}>
            <Text style={[styles.statValue, { color: '#B8A5A3' }]}>0</Text>
            <Text style={[styles.statLabel, { color: colors.muted }]}>MYTHS</Text>
          </View>
        </Animated.View>

        {/* Tips Banner - Clean Style */}
        <Animated.View entering={FadeInUp.duration(500).delay(400)}>
          <View style={[styles.tipBanner, { backgroundColor: '#FFF', borderColor: colors.border, borderWidth: 1 }]}>
            <View style={[styles.tipIcon, { backgroundColor: '#F5F0F8' }]}>
              <Ionicons name="information" size={24} color="#B8A5A3" />
            </View>
            <View style={styles.tipContent}>
              <Text style={[styles.tipText, { color: colors.foreground }]}>
                <Text style={{ fontWeight: '700' }}>Quick Mum Tip 💡</Text> Shopping at Aldi can save you up to 30% on groceries compared to other supermarkets.
              </Text>
            </View>
          </View>
        </Animated.View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 120,
  },
  header: {
    position: 'absolute',
    top: 60,
    left: 20,
    zIndex: 10,
    paddingHorizontal: 0, // Reset
    marginBottom: 0, // Reset
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
  },

  // Hero Section
  heroSection: {
    marginBottom: 24,
    height: 280,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: 'hidden',
    backgroundColor: '#000',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  heroBanner: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  heroIconContainer: {
    display: 'none',
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 8,
    letterSpacing: -0.5,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  heroSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.95)',
    fontWeight: '600',
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },

  // Card Styles
  cardsContainer: {
    paddingHorizontal: 20,
    gap: 16,
    marginBottom: 32,
  },
  modeCard: {
    borderRadius: 24,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.03)',
  },
  modeIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  modeContent: {
    flex: 1,
  },
  modeTitle: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 4,
  },
  modeDesc: {
    fontSize: 13,
    lineHeight: 18,
  },

  // Stats
  statsSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 32,
  },
  statCard: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 8,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  // Tips
  tipBanner: {
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  tipIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipContent: {
    flex: 1,
  },
  tipText: {
    fontSize: 14,
    lineHeight: 22,
  },
});
