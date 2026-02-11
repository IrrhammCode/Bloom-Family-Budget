import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeInUp, FadeIn } from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";
import { useSubscription } from "@/lib/subscription-provider";
import { Alert } from "react-native";

export default function HomeBillsScreen() {
  const router = useRouter();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { isPremium } = useSubscription();

  const handleRenovation = () => {
    router.push("/home-bills/reno-input");
  };

  const handleBills = () => {
    router.push("/home-bills/bills-input");
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <LinearGradient
        colors={['#F0F6F7', '#E0EBED', '#D1E0E3', '#F0F6F7']}
        style={StyleSheet.absoluteFillObject}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Standardized Hero Banner */}
        <Animated.View entering={FadeIn.duration(500)} style={styles.heroSection}>
          <Image
            source={require("../../assets/images/bills/hero-banner.png")}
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

            <View style={styles.heroContent}>
              <Text style={styles.heroTitle}>Home Sweet Home 🏡</Text>
              <Text style={styles.heroSubtitle}>
                Making your home beautiful and affordable, step by step.
              </Text>
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Mode Selection Cards */}
        <View style={styles.cardsContainer}>

          {/* Renovation Card */}
          <Animated.View entering={FadeInUp.duration(500).delay(100)}>
            <TouchableOpacity onPress={handleRenovation} activeOpacity={0.9}>
              <LinearGradient
                colors={['#FFF', '#F9FAFB']}
                style={styles.modeCard}
              >
                <View style={[styles.modeIconContainer, { backgroundColor: '#E8F5EE' }]}>
                  <Ionicons name="hammer-outline" size={32} color="#6B8E78" />
                </View>
                <View style={styles.modeContent}>
                  <Text style={[styles.modeTitle, { color: colors.foreground }]}>Dream Home Projects</Text>
                  <Text style={[styles.modeDesc, { color: colors.muted }]}>
                    Renovating on a budget? I've got step-by-step plans for you.
                  </Text>
                </View>
                <View style={styles.modeArrow}>
                  <Ionicons name="chevron-forward" size={20} color={colors.muted} />
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>

          {/* Bills Card */}
          <Animated.View entering={FadeInUp.duration(500).delay(200)}>
            <TouchableOpacity onPress={handleBills} activeOpacity={0.9}>
              <LinearGradient
                colors={['#FFF', '#F9FAFB']}
                style={styles.modeCard}
              >
                <View style={[styles.modeIconContainer, { backgroundColor: '#FDFCF6' }]}>
                  <Ionicons name="flash-outline" size={32} color="#C49872" />
                </View>
                <View style={styles.modeContent}>
                  <Text style={[styles.modeTitle, { color: colors.foreground }]}>Bill Busters</Text>
                  <Text style={[styles.modeDesc, { color: colors.muted }]}>
                    Found some extra cash hiding in your bills? Let's check!
                  </Text>
                </View>
                <View style={styles.modeArrow}>
                  <Ionicons name="chevron-forward" size={20} color={colors.muted} />
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>

        </View>

        {/* Quick Stats */}
        <Animated.View entering={FadeInUp.duration(500).delay(300)} style={styles.statsSection}>
          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <Text style={[styles.statValue, { color: "#6B8E78" }]}>$450</Text>
            <Text style={[styles.statLabel, { color: colors.muted }]}>Reno savings</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
            <Text style={[styles.statValue, { color: "#C49872" }]}>$120</Text>
            <Text style={[styles.statLabel, { color: colors.muted }]}>Monthly bills saved</Text>
          </View>
        </Animated.View>

        {/* Quick Tips */}
        <Animated.View entering={FadeInUp.duration(500).delay(400)} style={styles.tipsSection}>
          <Text style={[styles.tipsTitle, { color: colors.foreground }]}>Quick Tips</Text>

          <View style={[styles.tipCard, { backgroundColor: colors.surface }]}>
            <View style={[styles.tipIcon, { backgroundColor: "#FDFCF6" }]}>
              <Text style={{ fontSize: 18 }}>💡</Text>
            </View>
            <View style={styles.tipContent}>
              <Text style={[styles.tipText, { color: colors.foreground }]}>
                Switch to LED bulbs to save up to $100/year on electricity
              </Text>
            </View>
          </View>

          <View style={[styles.tipCard, { backgroundColor: colors.surface }]}>
            <View style={[styles.tipIcon, { backgroundColor: "#EFF6FF" }]}>
              <Text style={{ fontSize: 18 }}>🚿</Text>
            </View>
            <View style={styles.tipContent}>
              <Text style={[styles.tipText, { color: colors.foreground }]}>
                Shorter showers can save $50/year on water and heating
              </Text>
            </View>
          </View>

          <View style={[styles.tipCard, { backgroundColor: colors.surface }]}>
            <View style={[styles.tipIcon, { backgroundColor: "#E8F5EE" }]}>
              <Text style={{ fontSize: 18 }}>🔌</Text>
            </View>
            <View style={styles.tipContent}>
              <Text style={[styles.tipText, { color: colors.foreground }]}>
                Unplug standby devices - they use 10% of your electricity!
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
  cardsContainer: {
    paddingHorizontal: 20,
    gap: 16,
    marginBottom: 24,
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
  statsSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 28,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
  statValue: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
  tipsSection: {
    paddingHorizontal: 20,
  },
  tipsTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 14,
  },
  tipCard: {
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
  tipIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tipContent: {
    flex: 1,
  },
  tipText: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '500',
  },
});
