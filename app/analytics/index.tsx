import { useState, useMemo } from "react";
import { View, StyleSheet, ScrollView, Text, TouchableOpacity, Dimensions } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeInUp, FadeIn } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import Svg, { Rect, Circle, Line, Text as SvgText, Path, G, Defs, LinearGradient as SvgLinearGradient, Stop } from "react-native-svg";
import { useFinancial, BUDGET_CATEGORIES, BILL_CATEGORIES } from "@/lib/financial-context";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CHART_WIDTH = SCREEN_WIDTH - 48;
const CHART_HEIGHT = 180;

// Mock spending data for demo (in real app, this would come from transaction tracking)
const MOCK_SPENDING_HISTORY = [
    { month: "Sep", bills: 850, groceries: 720, transport: 280, subscriptions: 120, discretionary: 450 },
    { month: "Oct", bills: 920, groceries: 680, transport: 310, subscriptions: 135, discretionary: 380 },
    { month: "Nov", bills: 780, groceries: 750, transport: 250, subscriptions: 135, discretionary: 520 },
    { month: "Dec", bills: 1100, groceries: 890, transport: 320, subscriptions: 150, discretionary: 680 },
    { month: "Jan", bills: 850, groceries: 720, transport: 290, subscriptions: 150, discretionary: 420 },
    { month: "Feb", bills: 800, groceries: 650, transport: 270, subscriptions: 145, discretionary: 350 },
];

// Detected subscriptions (mock)
const DETECTED_SUBSCRIPTIONS = [
    { name: "Netflix", amount: 22.99, lastUsed: "Today", status: "active" },
    { name: "Spotify Family", amount: 18.99, lastUsed: "2 days ago", status: "active" },
    { name: "Disney+", amount: 13.99, lastUsed: "3 weeks ago", status: "warning" },
    { name: "Gym Membership", amount: 59.00, lastUsed: "2 months ago", status: "unused" },
    { name: "Adobe CC", amount: 54.99, lastUsed: "1 month ago", status: "warning" },
];

// Savings opportunities
const SAVINGS_OPPORTUNITIES = [
    { tip: "Bundle Netflix + Stan to save $8/month", savings: 96, icon: "tv-outline" },
    { tip: "Cancel unused gym membership", savings: 708, icon: "barbell-outline" },
    { tip: "Switch electricity to AGL", savings: 288, icon: "flash-outline" },
    { tip: "Downgrade phone plan", savings: 180, icon: "phone-portrait-outline" },
];

export default function AnalyticsScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { state, getTotalBudgeted, getBudgetUsagePercent } = useFinancial();
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    const hasFinancialSetup = state.profile.hasCompletedFinancialSetup;

    // Calculate spending by category from current budget
    const spendingByCategory = useMemo(() => {
        const budgets = state.profile.budgetCategories;
        const total = Object.values(budgets).reduce((sum, val) => sum + val, 0);

        return BUDGET_CATEGORIES.map(cat => ({
            ...cat,
            amount: budgets[cat.key],
            percentage: total > 0 ? Math.round((budgets[cat.key] / total) * 100) : 0,
        })).filter(c => c.amount > 0).sort((a, b) => b.amount - a.amount);
    }, [state.profile.budgetCategories]);

    // Calculate total potential savings
    const totalPotentialSavings = SAVINGS_OPPORTUNITIES.reduce((sum, o) => sum + o.savings, 0);

    // Calculate trend (comparing last 2 months)
    const lastMonthTotal = MOCK_SPENDING_HISTORY[5].bills + MOCK_SPENDING_HISTORY[5].groceries +
        MOCK_SPENDING_HISTORY[5].transport + MOCK_SPENDING_HISTORY[5].subscriptions +
        MOCK_SPENDING_HISTORY[5].discretionary;
    const prevMonthTotal = MOCK_SPENDING_HISTORY[4].bills + MOCK_SPENDING_HISTORY[4].groceries +
        MOCK_SPENDING_HISTORY[4].transport + MOCK_SPENDING_HISTORY[4].subscriptions +
        MOCK_SPENDING_HISTORY[4].discretionary;
    const trendPercent = Math.round(((lastMonthTotal - prevMonthTotal) / prevMonthTotal) * 100);
    const trendPositive = trendPercent <= 0;

    // Bar chart data
    const maxSpending = Math.max(...MOCK_SPENDING_HISTORY.map(m =>
        m.bills + m.groceries + m.transport + m.subscriptions + m.discretionary
    ));
    const barWidth = (CHART_WIDTH - 60) / MOCK_SPENDING_HISTORY.length;

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#FDF8F3', '#FDFCF8']}
                style={StyleSheet.absoluteFillObject}
            />

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={22} color="#1E293B" />
                    </TouchableOpacity>
                    <View style={styles.headerContent}>
                        <Text style={styles.headerTitle}>Analytics</Text>
                        <Text style={styles.headerSubtitle}>Your spending insights</Text>
                    </View>
                </View>

                {!hasFinancialSetup ? (
                    <Animated.View entering={FadeInUp.duration(400)} style={styles.emptyState}>
                        <View style={styles.emptyIcon}>
                            <Ionicons name="analytics-outline" size={48} color="#C49872" />
                        </View>
                        <Text style={styles.emptyTitle}>No Data Yet</Text>
                        <Text style={styles.emptyDesc}>
                            Set up your budget to see spending insights and analytics
                        </Text>
                        <TouchableOpacity
                            style={styles.setupButton}
                            onPress={() => router.push("/onboarding/financial-setup" as any)}
                        >
                            <Text style={styles.setupButtonText}>Set Up Budget</Text>
                        </TouchableOpacity>
                    </Animated.View>
                ) : (
                    <>
                        {/* Summary Cards */}
                        <Animated.View entering={FadeIn.duration(400)} style={styles.summaryRow}>
                            <View style={[styles.summaryCard, { backgroundColor: '#ECFDF5' }]}>
                                <Text style={styles.summaryLabel}>Monthly Spend</Text>
                                <Text style={[styles.summaryAmount, { color: '#059669' }]}>
                                    ${lastMonthTotal.toLocaleString()}
                                </Text>
                                <View style={styles.trendBadge}>
                                    <Ionicons
                                        name={trendPositive ? "trending-down" : "trending-up"}
                                        size={12}
                                        color={trendPositive ? "#059669" : "#DC2626"}
                                    />
                                    <Text style={[
                                        styles.trendText,
                                        { color: trendPositive ? "#059669" : "#DC2626" }
                                    ]}>
                                        {Math.abs(trendPercent)}%
                                    </Text>
                                </View>
                            </View>

                            <View style={[styles.summaryCard, { backgroundColor: '#FEF3C7' }]}>
                                <Text style={styles.summaryLabel}>Can Save</Text>
                                <Text style={[styles.summaryAmount, { color: '#D97706' }]}>
                                    ${totalPotentialSavings}/yr
                                </Text>
                                <Text style={styles.summaryHint}>detected</Text>
                            </View>
                        </Animated.View>

                        {/* Spending Trend Chart */}
                        <Animated.View entering={FadeInUp.duration(400).delay(200)} style={styles.section}>
                            <Text style={styles.sectionTitle}>6-Month Trend</Text>
                            <View style={styles.chartCard}>
                                <Svg width={CHART_WIDTH} height={CHART_HEIGHT}>
                                    <Defs>
                                        <SvgLinearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                                            <Stop offset="0%" stopColor="#C49872" />
                                            <Stop offset="100%" stopColor="#A67C59" />
                                        </SvgLinearGradient>
                                    </Defs>

                                    {/* Grid lines */}
                                    {[0, 1, 2, 3].map(i => (
                                        <Line
                                            key={i}
                                            x1={40}
                                            y1={20 + (i * 40)}
                                            x2={CHART_WIDTH - 10}
                                            y2={20 + (i * 40)}
                                            stroke="#E2E8F0"
                                            strokeWidth={1}
                                        />
                                    ))}

                                    {/* Bars */}
                                    {MOCK_SPENDING_HISTORY.map((month, index) => {
                                        const total = month.bills + month.groceries + month.transport +
                                            month.subscriptions + month.discretionary;
                                        const barHeight = (total / maxSpending) * 120;

                                        return (
                                            <G key={month.month}>
                                                <Rect
                                                    x={50 + index * barWidth + barWidth * 0.2}
                                                    y={140 - barHeight}
                                                    width={barWidth * 0.6}
                                                    height={barHeight}
                                                    rx={6}
                                                    fill="url(#barGradient)"
                                                />
                                                <SvgText
                                                    x={50 + index * barWidth + barWidth * 0.5}
                                                    y={165}
                                                    fontSize={11}
                                                    fill="#64748B"
                                                    textAnchor="middle"
                                                >
                                                    {month.month}
                                                </SvgText>
                                            </G>
                                        );
                                    })}

                                    {/* Y-axis labels */}
                                    <SvgText x={5} y={25} fontSize={10} fill="#94A3B8">$4k</SvgText>
                                    <SvgText x={5} y={65} fontSize={10} fill="#94A3B8">$3k</SvgText>
                                    <SvgText x={5} y={105} fontSize={10} fill="#94A3B8">$2k</SvgText>
                                    <SvgText x={5} y={145} fontSize={10} fill="#94A3B8">$1k</SvgText>
                                </Svg>
                            </View>
                        </Animated.View>

                        {/* Category Breakdown */}
                        <Animated.View entering={FadeInUp.duration(400).delay(300)} style={styles.section}>
                            <Text style={styles.sectionTitle}>Where Your Money Goes</Text>
                            <View style={styles.categoryCard}>
                                {spendingByCategory.map((cat, index) => (
                                    <TouchableOpacity
                                        key={cat.key}
                                        style={styles.categoryRow}
                                        onPress={() => setSelectedCategory(selectedCategory === cat.key ? null : cat.key)}
                                    >
                                        <View style={[styles.categoryIcon, { backgroundColor: cat.color + '15' }]}>
                                            <Ionicons name={cat.icon as any} size={18} color={cat.color} />
                                        </View>
                                        <View style={styles.categoryInfo}>
                                            <Text style={styles.categoryLabel}>{cat.label}</Text>
                                            <View style={styles.categoryBar}>
                                                <View
                                                    style={[
                                                        styles.categoryBarFill,
                                                        { width: `${cat.percentage}%`, backgroundColor: cat.color }
                                                    ]}
                                                />
                                            </View>
                                        </View>
                                        <View style={styles.categoryAmount}>
                                            <Text style={styles.categoryAmountText}>${cat.amount}</Text>
                                            <Text style={styles.categoryPercent}>{cat.percentage}%</Text>
                                        </View>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </Animated.View>

                        {/* Subscription Audit */}
                        <Animated.View entering={FadeInUp.duration(400).delay(400)} style={styles.section}>
                            <View style={styles.sectionHeader}>
                                <Text style={styles.sectionTitle}>Subscription Audit</Text>
                                <View style={styles.alertBadge}>
                                    <Text style={styles.alertBadgeText}>2 issues</Text>
                                </View>
                            </View>

                            <View style={styles.subscriptionCard}>
                                {DETECTED_SUBSCRIPTIONS.map((sub, index) => (
                                    <View key={index} style={styles.subscriptionRow}>
                                        <View style={[
                                            styles.statusDot,
                                            {
                                                backgroundColor:
                                                    sub.status === 'active' ? '#22C55E' :
                                                        sub.status === 'warning' ? '#F59E0B' : '#EF4444'
                                            }
                                        ]} />
                                        <View style={styles.subscriptionInfo}>
                                            <Text style={styles.subscriptionName}>{sub.name}</Text>
                                            <Text style={styles.subscriptionUsage}>Last used: {sub.lastUsed}</Text>
                                        </View>
                                        <Text style={[
                                            styles.subscriptionAmount,
                                            sub.status === 'unused' && styles.subscriptionUnused
                                        ]}>
                                            ${sub.amount}/mo
                                        </Text>
                                    </View>
                                ))}
                            </View>
                        </Animated.View>

                        {/* Savings Opportunities */}
                        <Animated.View entering={FadeInUp.duration(400).delay(500)} style={styles.section}>
                            <Text style={styles.sectionTitle}>Savings Opportunities</Text>
                            <Text style={styles.sectionHint}>We found ${totalPotentialSavings}/year in potential savings</Text>

                            {SAVINGS_OPPORTUNITIES.map((opportunity, index) => (
                                <View key={index} style={styles.opportunityCard}>
                                    <View style={styles.opportunityIcon}>
                                        <Ionicons name={opportunity.icon as any} size={22} color="#6B8E67" />
                                    </View>
                                    <View style={styles.opportunityContent}>
                                        <Text style={styles.opportunityText}>{opportunity.tip}</Text>
                                    </View>
                                    <View style={styles.savingsBadge}>
                                        <Text style={styles.savingsText}>${opportunity.savings}/yr</Text>
                                    </View>
                                </View>
                            ))}
                        </Animated.View>

                        {/* Insights */}
                        <Animated.View entering={FadeInUp.duration(400).delay(600)} style={styles.section}>
                            <Text style={styles.sectionTitle}>Smart Insights</Text>

                            <View style={styles.insightCard}>
                                <View style={[styles.insightIcon, { backgroundColor: '#DBEAFE' }]}>
                                    <Ionicons name="trending-down" size={20} color="#3B82F6" />
                                </View>
                                <View style={styles.insightContent}>
                                    <Text style={styles.insightTitle}>Spending is down!</Text>
                                    <Text style={styles.insightDesc}>
                                        You spent 8% less this month compared to last month. Keep it up!
                                    </Text>
                                </View>
                            </View>

                            <View style={styles.insightCard}>
                                <View style={[styles.insightIcon, { backgroundColor: '#FEF3C7' }]}>
                                    <Ionicons name="restaurant-outline" size={20} color="#D97706" />
                                </View>
                                <View style={styles.insightContent}>
                                    <Text style={styles.insightTitle}>Groceries spiked in Dec</Text>
                                    <Text style={styles.insightDesc}>
                                        Holiday season pushed grocery spending up 23%. Normal pattern.
                                    </Text>
                                </View>
                            </View>
                        </Animated.View>
                    </>
                )}

                <View style={{ height: 100 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollView: { flex: 1 },
    scrollContent: { paddingBottom: 40 },

    // Header
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 24,
        marginBottom: 24
    },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        marginRight: 16,
    },
    headerContent: { flex: 1 },
    headerTitle: { fontSize: 24, fontWeight: '800', color: '#1E293B', letterSpacing: -0.5 },
    headerSubtitle: { fontSize: 13, color: '#64748B', marginTop: 2 },

    // Empty State
    emptyState: {
        alignItems: 'center',
        paddingHorizontal: 40,
        paddingVertical: 60,
    },
    emptyIcon: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#FDF8F3',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 24,
    },
    emptyTitle: { fontSize: 20, fontWeight: '700', color: '#1E293B', marginBottom: 8 },
    emptyDesc: { fontSize: 14, color: '#64748B', textAlign: 'center', lineHeight: 20, marginBottom: 24 },
    setupButton: {
        backgroundColor: '#C49872',
        paddingHorizontal: 24,
        paddingVertical: 14,
        borderRadius: 16,
    },
    setupButtonText: { fontSize: 15, fontWeight: '700', color: '#fff' },

    // Summary Cards
    summaryRow: {
        flexDirection: 'row',
        paddingHorizontal: 24,
        gap: 12,
        marginBottom: 24,
    },
    summaryCard: {
        flex: 1,
        borderRadius: 20,
        padding: 16,
    },
    summaryLabel: { fontSize: 12, color: '#64748B', marginBottom: 4 },
    summaryAmount: { fontSize: 24, fontWeight: '800', letterSpacing: -0.5 },
    summaryHint: { fontSize: 11, color: '#92400E', marginTop: 4 },
    trendBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
    trendText: { fontSize: 12, fontWeight: '600' },

    // Section
    section: { paddingHorizontal: 24, marginBottom: 24 },
    sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
    sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1E293B', marginBottom: 4 },
    sectionHint: { fontSize: 12, color: '#64748B', marginBottom: 12 },
    alertBadge: { backgroundColor: '#FEE2E2', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 10 },
    alertBadgeText: { fontSize: 11, fontWeight: '600', color: '#DC2626' },

    // Chart
    chartCard: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 16,
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },

    // Category Breakdown
    categoryCard: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    categoryRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    categoryIcon: {
        width: 36,
        height: 36,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    categoryInfo: { flex: 1 },
    categoryLabel: { fontSize: 14, fontWeight: '600', color: '#1E293B', marginBottom: 6 },
    categoryBar: {
        height: 6,
        backgroundColor: '#E2E8F0',
        borderRadius: 3,
        overflow: 'hidden',
    },
    categoryBarFill: { height: '100%', borderRadius: 3 },
    categoryAmount: { alignItems: 'flex-end', minWidth: 70 },
    categoryAmountText: { fontSize: 15, fontWeight: '700', color: '#1E293B' },
    categoryPercent: { fontSize: 11, color: '#64748B', marginTop: 2 },

    // Subscriptions
    subscriptionCard: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    subscriptionRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    statusDot: { width: 8, height: 8, borderRadius: 4, marginRight: 12 },
    subscriptionInfo: { flex: 1 },
    subscriptionName: { fontSize: 14, fontWeight: '600', color: '#1E293B' },
    subscriptionUsage: { fontSize: 11, color: '#64748B', marginTop: 2 },
    subscriptionAmount: { fontSize: 14, fontWeight: '700', color: '#1E293B' },
    subscriptionUnused: { color: '#EF4444' },

    // Opportunities
    opportunityCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F0F7F0',
        borderRadius: 14,
        padding: 14,
        marginBottom: 8,
    },
    opportunityIcon: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    opportunityContent: { flex: 1 },
    opportunityText: { fontSize: 13, fontWeight: '500', color: '#1E293B', lineHeight: 18 },
    savingsBadge: {
        backgroundColor: '#D1FAE5',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 10,
    },
    savingsText: { fontSize: 12, fontWeight: '700', color: '#059669' },

    // Insights
    insightCard: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 10,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.03,
        shadowRadius: 4,
    },
    insightIcon: {
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 14,
    },
    insightContent: { flex: 1 },
    insightTitle: { fontSize: 14, fontWeight: '700', color: '#1E293B', marginBottom: 4 },
    insightDesc: { fontSize: 12, color: '#64748B', lineHeight: 18 },
});
