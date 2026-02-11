import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeInUp, FadeIn } from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";
import { useSubscription } from "@/lib/subscription-provider";
import { Alert } from "react-native";

export default function InvestingScreen() {
  const router = useRouter();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { isPremium } = useSubscription();

  const handleLearn = () => {
    router.push("/investing/learn");
  };

  const handleCalculator = () => {
    router.push("/investing/projection");
  };

  const handleGetStarted = () => {
    router.push("/investing/input");
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={['#FAF5EF', '#F5EDE3', '#EFE5D9', '#FAF5EF']}
        style={StyleSheet.absoluteFillObject}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <Animated.View entering={FadeIn.duration(500)} style={styles.heroSection}>
          <Image
            source={require("../../assets/images/investing/hero-banner.png")}
            style={styles.heroBanner}
            resizeMode="cover"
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

            <Text style={styles.heroTitle}>Grow Your Wealth 🌱</Text>
            <Text style={styles.heroSubtitle}>
              Planting seeds for your family's future
            </Text>
          </LinearGradient>
        </Animated.View>

        {/* Mode Selection Cards */}
        <View style={styles.cardsContainer}>

          {/* Learn Basics Card */}
          <Animated.View entering={FadeInUp.duration(500).delay(100)}>
            <TouchableOpacity onPress={handleLearn} activeOpacity={0.9}>
              <LinearGradient
                colors={['#B08050', '#9A6A40', '#8A5A30']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.modeCard}
              >
                <View style={styles.modeIconContainer}>
                  <Ionicons name="book-outline" size={32} color="#fff" />
                </View>
                <View style={styles.modeContent}>
                  <Text style={styles.modeTitle}>Family Growth Basics</Text>
                  <Text style={styles.modeDesc}>
                    No jargon, just simple steps to get started. You got this!
                  </Text>
                </View>
                <View style={styles.modeArrow}>
                  <Ionicons name="arrow-forward" size={20} color="rgba(255,255,255,0.8)" />
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>

          {/* Calculator Card */}
          <Animated.View entering={FadeInUp.duration(500).delay(200)}>
            <TouchableOpacity onPress={handleCalculator} activeOpacity={0.9}>
              <LinearGradient
                colors={['#7A9D76', '#5A7D56', '#4A6D46']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.modeCard}
              >
                <View style={styles.modeIconContainer}>
                  <Ionicons name="calculator-outline" size={32} color="#fff" />
                </View>
                <View style={styles.modeContent}>
                  <Text style={styles.modeTitle}>Savings Calculator</Text>
                  <Text style={styles.modeDesc}>
                    See how your money can grow over time with compound interest.
                  </Text>
                </View>
                <View style={styles.modeArrow}>
                  <Ionicons name="arrow-forward" size={20} color="rgba(255,255,255,0.8)" />
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>

          {/* Get Started Card */}
          <Animated.View entering={FadeInUp.duration(500).delay(300)}>
            <TouchableOpacity onPress={handleGetStarted} activeOpacity={0.9}>
              <LinearGradient
                colors={['#6B8E8E', '#4A6E6E', '#3A5E5E']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.modeCard}
              >
                <View style={styles.modeIconContainer}>
                  <Ionicons name="rocket-outline" size={32} color="#fff" />
                </View>
                <View style={styles.modeContent}>
                  <Text style={styles.modeTitle}>Future Planning</Text>
                  <Text style={styles.modeDesc}>
                    Get a personalized plan based on your goals and budget.
                  </Text>
                </View>
                <View style={styles.modeArrow}>
                  <Ionicons name="arrow-forward" size={20} color="rgba(255,255,255,0.8)" />
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>

        </View>

        {/* Quick Facts */}
        <Animated.View entering={FadeInUp.duration(500).delay(400)} style={styles.factsSection}>
          <Text style={[styles.factsTitle, { color: "rgba(0,0,0,0.8)" }]}>Did you know?</Text>

          <View style={[styles.factCard, { backgroundColor: colors.surface }]}>
            <View style={[styles.factIcon, { backgroundColor: "#D1FAE5" }]}>
              <Ionicons name="cash-outline" size={22} color="#10B981" />
            </View>
            <View style={styles.factContent}>
              <Text style={[styles.factText, { color: colors.foreground }]}>
                Start with just <Text style={{ fontWeight: '700', color: '#B08050' }}>$5</Text> using micro-investing apps like Raiz or Spaceship
              </Text>
            </View>
          </View>

          <View style={[styles.factCard, { backgroundColor: colors.surface }]}>
            <View style={[styles.factIcon, { backgroundColor: "#FEF3C7" }]}>
              <Ionicons name="trending-up" size={22} color="#F59E0B" />
            </View>
            <View style={styles.factContent}>
              <Text style={[styles.factText, { color: colors.foreground }]}>
                Index funds return an average of <Text style={{ fontWeight: '700', color: '#B08050' }}>7-10% per year</Text> long-term
              </Text>
            </View>
          </View>


          <View style={[styles.factCard, { backgroundColor: colors.surface }]}>
            <View style={[styles.factIcon, { backgroundColor: "#DBEAFE" }]}>
              <Ionicons name="flag-outline" size={22} color="#3B82F6" />
            </View>
            <View style={styles.factContent}>
              <Text style={[styles.factText, { color: colors.foreground }]}>
                Extra super contributions can <Text style={{ fontWeight: '700', color: '#B08050' }}>reduce your tax</Text> while building retirement savings
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Reassurance Banner */}
        <Animated.View entering={FadeInUp.duration(500).delay(500)} style={styles.bannerSection}>
          <View style={[styles.banner, { backgroundColor: colors.surface }]}>
            <Ionicons name="heart-outline" size={28} color="#EC4899" style={{ marginRight: 12 }} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.bannerText, { color: colors.foreground }]}>
                No rush, mama! Start small when you're ready.
              </Text>
              <Text style={[styles.bannerSubtext, { color: colors.muted }]}>
                Investing is a marathon, not a sprint.
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Disclaimer */}
        <Animated.View entering={FadeInUp.duration(500).delay(600)} style={styles.disclaimerSection}>
          <Text style={[styles.disclaimer, { color: colors.muted }]}>
            This is general information only, not financial advice. Consider speaking with a qualified financial advisor.
          </Text>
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
    paddingBottom: 40,
  },
  header: {
    position: 'absolute',
    top: 60,
    left: 20,
    zIndex: 10,
    paddingHorizontal: 0,
    paddingBottom: 0,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  heroSection: {
    // Full width configuration
    marginBottom: 24,
    height: 260,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: 'hidden',
    marginTop: 0,
    // Removed margins and padding to ensure edge-to-edge
    backgroundColor: '#000', // Fallback
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  heroBanner: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '100%',
    justifyContent: 'center', // Center vertically
    alignItems: 'center', // Center horizontally
    padding: 20,
    paddingTop: 40,
  },
  heroIconContainer: {
    display: 'none',
  },
  heroTitle: {
    fontSize: 36, // Larger title
    fontWeight: '800',
    color: '#fff',
    marginBottom: 8,
    letterSpacing: -1,
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 8,
  },
  heroSubtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.95)',
    fontWeight: '600',
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },

  cardsContainer: {
    paddingHorizontal: 20,
    gap: 14,
    marginBottom: 28,
  },
  modeCard: {
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  modeIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modeContent: {
    flex: 1,
    marginLeft: 16,
  },
  modeTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  modeDesc: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.85)',
    lineHeight: 20,
  },
  modeArrow: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  factsSection: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  factsTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 14,
  },
  factCard: {
    padding: 14,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
  },
  factIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  factContent: {
    flex: 1,
  },
  factText: {
    fontSize: 14,
    lineHeight: 20,
  },
  bannerSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  banner: {
    padding: 16,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  bannerText: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 2,
  },
  bannerSubtext: {
    fontSize: 13,
  },
  disclaimerSection: {
    paddingHorizontal: 24,
  },
  disclaimer: {
    fontSize: 11,
    textAlign: 'center',
    lineHeight: 16,
  },
});
