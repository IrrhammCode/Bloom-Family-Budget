import { useEffect } from "react";
import {
  Text,
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image,
  Modal,
  FlatList,
} from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import Animated, { FadeInUp, FadeIn, FadeInRight } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/use-colors";
import { useApp } from "@/lib/app-context";
import { useMission, MissionType } from "@/lib/mission-context";
import { useFinancial } from "@/lib/financial-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

// Beautiful soft color palette for moms
const THEME = {
  // Soft dusty rose/blush palette
  primary: '#B8A5A3',      // Dusty rose
  secondary: '#6B8E78',    // Sage mint
  accent: '#E8D5B7',       // Warm cream
  highlight: '#F5E6D3',    // Soft peach
  text: '#4A4A4A',         // Warm charcoal
  muted: '#8B8B8B',        // Soft gray
  surface: '#FFFFFF',
  background: '#FAF8F5',   // Warm off-white
};

// Mission cards with softer, mom-friendly aesthetics
const MISSIONS = [
  {
    type: "food" as MissionType,
    icon: "nutrition-outline" as const,
    label: "Meal Magic",
    desc: "Delicious meals the family will love",
    gradient: ['#6B8E78', '#4E6B54'] as const,
    iconBg: '#E8F5EE',
  },
  {
    type: "reno" as MissionType,
    icon: "home-outline" as const,
    label: "Home & Bills",
    desc: "Smart savings on household essentials",
    gradient: ['#B8A5A3', '#A69090'] as const,
    iconBg: '#F5EFEE',
  },
  {
    type: "investing" as MissionType,
    icon: "trending-up-outline" as const,
    label: "Future Planning",
    desc: "Growing your family's wealth gently",
    gradient: ['#D4B896', '#C5A882'] as const,
    iconBg: '#FBF5EE',
  },
  {
    type: "daily" as MissionType,
    icon: "sparkles-outline" as const,
    label: "Daily Wins",
    desc: "Little tips for a smoother day",
    gradient: ['#C9B8D4', '#B5A3C4'] as const,
    iconBg: '#F5F0F8',
  },
];

export default function HomeScreen() {
  const router = useRouter();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const { state: appState, getTodaysTip } = useApp();
  const { state: missionState } = useMission();
  const { state: financialState, getUpcomingBills, getBudgetUsagePercent, getRemainingBudget, getTotalSavings, getSavingsHistory } = useFinancial();
  const [showSavings, setShowSavings] = useState(false);
  const savingsHistory = getSavingsHistory();

  const upcomingBills = getUpcomingBills(7);
  const hasFinancialSetup = financialState.profile.hasCompletedFinancialSetup;
  const dailyLimit = financialState.profile.dailySpendingLimit || 50;
  const walletBalance = financialState.profile.walletBalance || 0;

  // Bloom Daily Brief - Proactive AI Insight
  const getDailyBrief = (): { message: string; icon: string; color: string } => {
    const transactions = financialState.profile.transactions || [];
    const todayExpenses = transactions
      .filter((t) => {
        const today = new Date().toDateString();
        const isToday = new Date(t.date).toDateString() === today;
        const isExpense = t.category !== 'income'; // Everything except income is an expense
        return isToday && isExpense;
      })
      .reduce((sum, t) => sum + t.amount, 0);

    const remainingDaily = dailyLimit - todayExpenses;
    const billsDueSoon = upcomingBills.length;
    const totalBillsAmount = upcomingBills.reduce((sum, b) => sum + b.amount, 0);

    // Priority: Bills due > Budget warning > Positive reinforcement
    if (billsDueSoon > 0 && totalBillsAmount > walletBalance * 0.8) {
      return {
        message: `Heads up, love! ${billsDueSoon} bill${billsDueSoon > 1 ? 's' : ''} totaling $${totalBillsAmount.toFixed(0)} due soon. Maybe a good time to check your wallet? 💸`,
        icon: 'alert-circle',
        color: '#E07A5F'
      };
    }
    if (remainingDaily < dailyLimit * 0.2 && remainingDaily > 0) {
      return {
        message: `You've been busy today! Only $${remainingDaily.toFixed(0)} left in your daily budget — how about a cozy night in? 🌙`,
        icon: 'wallet',
        color: '#D4A017'
      };
    }
    if (billsDueSoon > 0 && totalBillsAmount <= walletBalance) {
      return {
        message: `${billsDueSoon} bill${billsDueSoon > 1 ? 's' : ''} coming up ($${totalBillsAmount.toFixed(0)}), and you're all set! Look at you being on top of things! ⭐`,
        icon: 'checkmark-circle',
        color: '#4E6B54'
      };
    }
    if (remainingDaily >= dailyLimit * 0.5) {
      return {
        message: `You're doing amazing today, mama! $${remainingDaily.toFixed(0)} still in your pocket for whatever you need. 🌿`,
        icon: 'leaf',
        color: '#4E6B54'
      };
    }
    return {
      message: `Welcome back, beautiful! Your wallet has $${walletBalance.toFixed(0)} ready for whatever the day brings. You've got this! 💪`,
      icon: 'sparkles',
      color: '#6B8E78'
    };
  };

  const dailyBrief = hasFinancialSetup ? getDailyBrief() : null;

  useEffect(() => {
    if (!appState.todaysTip) {
      getTodaysTip();
    }
  }, []);

  const handleMissionStart = (type: MissionType) => {
    const routes: Record<MissionType, string> = {
      food: "/food",
      reno: "/home-bills",
      investing: "/investing",
      bills: "/home-bills",
      daily: "/daily-living",
    };
    if (routes[type]) {
      router.push(routes[type] as any);
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning, sunshine";
    if (hour < 17) return "Hey there, lovely";
    return "Evening, superstar";
  };

  const getCurrencySymbol = (code: string = "AUD") => {
    const symbols: Record<string, string> = { "USD": "$", "GBP": "£", "AUD": "$", "EUR": "€" };
    return symbols[code] || "$";
  };
  const currencySymbol = getCurrencySymbol(appState.profile.currency);

  return (
    <View style={styles.container}>
      {/* Soft warm gradient background */}
      <LinearGradient
        colors={['#FAF8F5', '#F5F0EB', '#FDF9F5']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={StyleSheet.absoluteFillObject}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 20 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header - Warm & Personal */}
        <Animated.View entering={FadeIn.duration(600)} style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>{getGreeting()}</Text>
            <Text style={styles.userName}>
              {appState.profile.name || "Beautiful Mum"}
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => router.push("/(tabs)/profile")}
            style={styles.profileButton}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#B8A5A3', '#A69090']}
              style={styles.profileGradient}
            >
              <Text style={styles.profileInitial}>
                {(appState.profile.name || "M").charAt(0).toUpperCase()}
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>

        {/* Inspirational Quote / Daily Tip */}
        {appState.todaysTip && (
          <Animated.View entering={FadeInUp.duration(500).delay(100)} style={styles.quoteSection}>
            <TouchableOpacity
              style={styles.quoteCard}
              onPress={() => router.push("/(tabs)/tips")}
              activeOpacity={0.9}
            >
              <View style={styles.quoteIconContainer}>
                <Ionicons name="bulb-outline" size={22} color="#C49872" />
              </View>
              <View style={styles.quoteContent}>
                <Text style={styles.quoteLabel}>Today's Tip</Text>
                <Text style={styles.quoteText} numberOfLines={2}>
                  {appState.todaysTip.title}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={THEME.muted} />
            </TouchableOpacity>
          </Animated.View>
        )}

        {/* Bloom Daily Brief - Proactive AI Insight */}
        {dailyBrief && (
          <Animated.View entering={FadeInUp.duration(500).delay(150)} style={styles.briefSection}>
            <View style={[styles.briefCard, { borderLeftColor: dailyBrief.color }]}>
              <View style={[styles.briefIconContainer, { backgroundColor: dailyBrief.color + '20' }]}>
                <Ionicons name={dailyBrief.icon as any} size={22} color={dailyBrief.color} />
              </View>
              <View style={styles.briefContent}>
                <Text style={styles.briefLabel}>Bloom Daily Brief ✨</Text>
                <Text style={styles.briefText}>{dailyBrief.message}</Text>
              </View>
            </View>
          </Animated.View>
        )}

        {/* Financial Overview Card - Beautiful gradient */}
        <Animated.View entering={FadeInUp.duration(500).delay(200)} style={styles.financeSection}>
          {hasFinancialSetup ? (
            <TouchableOpacity
              style={styles.financeCard}
              onPress={() => router.push("/wallet")}
              activeOpacity={0.9}
            >
              <LinearGradient
                colors={['#6B8E78', '#4E6B54']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.financeGradient}
              >
                {/* Decorative elements */}
                <View style={styles.financeDecor}>
                  <Ionicons name="leaf" size={80} color="rgba(255,255,255,0.08)" />
                </View>

                <View style={styles.financeTop}>
                  <View style={styles.financeBadge}>
                    <Ionicons name="leaf-outline" size={12} color="#fff" />
                    <Text style={styles.financeBadgeText}>Your Budget</Text>
                  </View>
                </View>

                <View style={styles.financeMain}>
                  <Text style={styles.financeLabel}>Wallet Balance</Text>
                  <Text style={styles.financeAmount}>
                    ${(financialState.profile.walletBalance || 0).toLocaleString()}
                  </Text>
                </View>

                {/* Progress bar */}
                <View style={styles.progressBar}>
                  <View
                    style={[
                      styles.progressFill,
                      { width: `${Math.min(getBudgetUsagePercent(), 100)}%` }
                    ]}
                  />
                </View>
                <Text style={styles.progressText}>
                  {getBudgetUsagePercent()}% spent • {upcomingBills.length} bills coming up
                </Text>

                {/* Quick action */}
                <View style={styles.financeAction}>
                  <Text style={styles.financeActionText}>View Analytics</Text>
                  <Ionicons name="arrow-forward" size={14} color="rgba(255,255,255,0.9)" />
                </View>
              </LinearGradient>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.setupCard}
              onPress={() => router.push("/onboarding/financial-setup" as any)}
              activeOpacity={0.9}
            >
              <View style={styles.setupIconContainer}>
                <Ionicons name="leaf" size={32} color="#6B8E78" />
              </View>
              <View style={styles.setupContent}>
                <Text style={styles.setupTitle}>Start Your Budget Journey</Text>
                <Text style={styles.setupDesc}>
                  Track spending, plan bills, and watch your savings grow
                </Text>
              </View>
              <View style={styles.setupArrow}>
                <Ionicons name="arrow-forward-circle" size={28} color={THEME.secondary} />
              </View>
            </TouchableOpacity>
          )}
        </Animated.View>

        {/* Savings Celebration */}
        <Animated.View entering={FadeInUp.duration(500).delay(300)} style={styles.savingsSection}>
          <View style={styles.savingsCard}>
            <View style={styles.savingsLeft}>
              <View style={styles.savingsIconBg}>
                <Ionicons name="sparkles" size={28} color="#C49872" />
              </View>
            </View>
            <View style={styles.savingsCenter}>
              <Text style={styles.savingsLabel}>Total Saved</Text>
              <Text style={styles.savingsAmount}>
                {currencySymbol}{getTotalSavings().toFixed(0)}
              </Text>
            </View>
            <View style={styles.savingsRight}>
              <TouchableOpacity
                onPress={() => setShowSavings(true)}
                style={styles.detailsBtn}
              >
                <Text style={styles.detailsBtnText}>Details</Text>
                <Ionicons name="chevron-forward" size={14} color="#B45309" />
              </TouchableOpacity>
            </View>
          </View>
        </Animated.View>

        {/* Section Title */}
        <Animated.View entering={FadeInUp.duration(500).delay(350)} style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your Toolkit</Text>
          <Text style={styles.sectionSubtitle}>Everything you need to thrive</Text>
        </Animated.View>

        {/* Mission Cards - Beautiful Grid Layout */}
        <View style={styles.missionGrid}>
          {MISSIONS.map((mission, idx) => (
            <Animated.View
              key={mission.type}
              entering={FadeInUp.duration(400).delay(400 + idx * 60)}
              style={styles.missionCardWrapper}
            >
              <TouchableOpacity
                onPress={() => handleMissionStart(mission.type)}
                activeOpacity={0.9}
                style={styles.missionCard}
              >
                <LinearGradient
                  colors={mission.gradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.missionGradient}
                >
                  <View style={[styles.missionIcon, { backgroundColor: 'rgba(255,255,255,0.25)' }]}>
                    <Ionicons name={mission.icon as any} size={28} color="#fff" />
                  </View>
                  <Text style={styles.missionLabel}>{mission.label}</Text>
                  <Text style={styles.missionDesc}>{mission.desc}</Text>

                  <View style={styles.missionArrow}>
                    <Ionicons name="arrow-forward" size={16} color="rgba(255,255,255,0.8)" />
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>
          ))}
        </View>

        {/* Quick Actions Row */}
        <Animated.View entering={FadeInUp.duration(500).delay(600)} style={styles.quickSection}>
          <Text style={styles.quickTitle}>Quick Actions</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.quickRow}
          >
            {[
              { label: 'Plan Meal', icon: 'restaurant-outline', color: '#4E6B54', bg: '#EAF2EC', route: '/food' },
              { label: 'View Bills', icon: 'wallet-outline', color: '#A69090', bg: '#F5EFEE', route: '/(tabs)/plans' },
              { label: 'Analytics', icon: 'pie-chart-outline', color: '#C5A882', bg: '#FBF5EE', route: '/analytics' },
              { label: 'Daily Tips', icon: 'bulb-outline', color: '#B5A3C4', bg: '#F5F0F8', route: '/(tabs)/tips' },
            ].map((action, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.quickCard, { backgroundColor: action.bg }]}
                onPress={() => router.push(action.route as any)}
                activeOpacity={0.8}
              >
                <View style={styles.quickIconContainer}>
                  <Ionicons name={action.icon as any} size={28} color={action.color} />
                </View>
                <Text style={[styles.quickLabel, { color: action.color }]}>{action.label}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Motivational Footer */}
        <Animated.View entering={FadeInUp.duration(500).delay(700)} style={styles.footerSection}>
          <Text style={styles.footerText}>
            You're doing great, mama! 💝
          </Text>
        </Animated.View>

        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Savings History Modal */}
      <Modal
        visible={showSavings}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowSavings(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Savings History</Text>
              <TouchableOpacity onPress={() => setShowSavings(false)} style={styles.closeBtn}>
                <Ionicons name="close" size={24} color={THEME.text} />
              </TouchableOpacity>
            </View>
            <FlatList
              data={savingsHistory}
              keyExtractor={item => item.id}
              contentContainerStyle={{ paddingBottom: 20 }}
              renderItem={({ item }) => (
                <View style={styles.historyItem}>
                  <View style={[styles.historyIcon, {
                    backgroundColor: item.category === 'bills' ? '#FEF3C7' : item.category === 'food' ? '#E8F5EE' : '#F5EFEE'
                  }]}>
                    <Ionicons
                      name={item.category === 'bills' ? 'flash' : item.category === 'food' ? 'nutrition' : 'home'}
                      size={18}
                      color={item.category === 'bills' ? '#D97706' : item.category === 'food' ? '#059669' : '#475569'}
                    />
                  </View>
                  <View style={styles.historyInfo}>
                    <Text style={styles.historyTitle}>{item.title}</Text>
                    <Text style={styles.historyDate}>{new Date(item.date).toLocaleDateString()}</Text>
                  </View>
                  <Text style={styles.historyAmount}>+${item.amount.toFixed(0)}</Text>
                </View>
              )}
              ListEmptyComponent={
                <View style={styles.emptyState}>
                  <Ionicons name="wallet-outline" size={48} color="#D1D5DB" />
                  <Text style={styles.emptyText}>No savings recorded yet.</Text>
                  <Text style={styles.emptySubtext}>Complete missions to start saving!</Text>
                </View>
              }
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollView: { flex: 1 },
  scrollContent: { paddingBottom: 40 },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  headerLeft: {},
  greeting: {
    fontSize: 15,
    color: THEME.muted,
    marginBottom: 4,
    fontWeight: '500',
  },
  userName: {
    fontSize: 28,
    fontWeight: "800",
    color: THEME.text,
    letterSpacing: -0.5,
  },
  profileButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    overflow: 'hidden',
    shadowColor: THEME.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  profileGradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileInitial: {
    fontSize: 20,
    fontWeight: "700",
    color: "#fff",
  },

  // Quote/Tip Card
  quoteSection: {
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  quoteCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  quoteIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#FEF9E7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  quoteIcon: { fontSize: 22 },
  quoteContent: { flex: 1 },
  quoteLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#D4A017',
    letterSpacing: 0.5,
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  quoteText: {
    fontSize: 14,
    fontWeight: '600',
    color: THEME.text,
    lineHeight: 20,
  },

  // Finance Card
  financeSection: {
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  financeCard: {
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#4E6B54',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  financeGradient: {
    padding: 22,
    minHeight: 180,
  },
  financeDecor: {
    position: 'absolute',
    right: -20,
    top: -20,
  },
  financeTop: {
    marginBottom: 16,
  },
  financeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  financeBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#fff',
  },
  financeMain: {},
  financeLabel: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 4,
  },
  financeAmount: {
    fontSize: 36,
    fontWeight: '800',
    color: '#fff',
    letterSpacing: -1,
  },
  progressBar: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 3,
    marginTop: 16,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: 'rgba(255,255,255,0.8)',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.75)',
    marginTop: 8,
  },
  financeAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.15)',
  },
  financeActionText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#fff',
  },

  // Setup Card
  setupCard: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
    borderWidth: 2,
    borderColor: '#F0EBE5',
    borderStyle: 'dashed',
  },
  setupIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: '#E8F5EE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  setupContent: { flex: 1 },
  setupTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: THEME.text,
    marginBottom: 4,
  },
  setupDesc: {
    fontSize: 13,
    color: THEME.muted,
    lineHeight: 18,
  },
  setupArrow: {},

  // Savings Card
  savingsSection: {
    paddingHorizontal: 24,
    marginBottom: 28,
  },
  savingsCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  savingsLeft: {},
  savingsIconBg: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#FEF9E7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  savingsCenter: { flex: 1 },
  savingsLabel: {
    fontSize: 12,
    color: THEME.muted,
    marginBottom: 4,
    fontWeight: '500',
  },
  savingsAmount: {
    fontSize: 26,
    fontWeight: '800',
    color: THEME.text,
    letterSpacing: -0.5,
  },
  savingsRight: {},
  savingsCheer: {
    fontSize: 13,
    fontWeight: '600',
    color: '#D4A017',
  },
  detailsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 2,
  },
  detailsBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#B45309',
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    height: '70%',
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: THEME.text,
  },
  closeBtn: {
    padding: 4,
    backgroundColor: '#F3F4F6',
    borderRadius: 20,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  historyIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  historyInfo: {
    flex: 1,
  },
  historyTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: THEME.text,
    marginBottom: 4,
  },
  historyDate: {
    fontSize: 12,
    color: THEME.muted,
  },
  historyAmount: {
    fontSize: 16,
    fontWeight: '700',
    color: '#059669',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: THEME.text,
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: THEME.muted,
    marginTop: 8,
  },

  // Section Header
  sectionHeader: {
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: THEME.text,
    letterSpacing: -0.3,
  },
  sectionSubtitle: {
    fontSize: 13,
    color: THEME.muted,
    marginTop: 4,
  },

  // Mission Grid
  missionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 28,
  },
  missionCardWrapper: {
    width: (SCREEN_WIDTH - 52) / 2,
  },
  missionCard: {
    borderRadius: 22,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  missionGradient: {
    padding: 18,
    minHeight: 150,
  },
  missionIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  missionEmoji: { fontSize: 22 },
  missionLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  missionDesc: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.85)',
    lineHeight: 16,
  },
  missionArrow: {
    position: 'absolute',
    bottom: 14,
    right: 14,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Quick Actions
  quickSection: {
    marginBottom: 24,
  },
  quickTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: THEME.text,
    paddingHorizontal: 24,
    marginBottom: 16,
    letterSpacing: -0.3,
  },
  quickRow: {
    paddingHorizontal: 24,
    gap: 12,
  },
  quickCard: {
    width: 100,
    height: 100,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 2,
  },
  quickIconContainer: {
    width: 44,
    height: 44,
    backgroundColor: '#fff',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  quickLabel: {
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },


  // Footer
  footerSection: {
    paddingHorizontal: 24,
    alignItems: 'center',
    marginTop: 8,
  },
  footerText: {
    fontSize: 14,
    color: THEME.muted,
    fontWeight: '500',
  },

  // Bloom Daily Brief
  briefSection: {
    paddingHorizontal: 24,
    marginBottom: 16,
  },
  briefCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  briefIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  briefContent: {
    flex: 1,
  },
  briefLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: THEME.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  briefText: {
    fontSize: 14,
    fontWeight: '500',
    color: THEME.text,
    lineHeight: 20,
  },
});
