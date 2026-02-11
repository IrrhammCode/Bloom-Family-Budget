import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import Animated, { FadeInUp, FadeInDown } from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { GradientButton } from "@/components/ui/gradient-button";
import { FloatingChatButton } from "@/components/floating-chat-button";

// Goal data with strategies
const GOAL_DATA: Record<string, {
    label: string;
    image: any;
    strategy: string;
    strategyDesc: string;
    riskLevel: string;
    riskColor: string;
    tips: string[];
    apps: { name: string; desc: string; icon: string; color: string }[];
    steps: string[];
}> = {
    emergency: {
        label: "Rainy Day Fund",
        image: require("@/assets/images/goals/rainy_day.png"),
        strategy: "High-Interest Savings + ETFs",
        strategyDesc: "Keep 3-6 months expenses in a high-yield savings account, invest the rest in low-risk ETFs for steady growth.",
        riskLevel: "Low Risk",
        riskColor: "#22C55E",
        tips: [
            "Start with $1,000 as your first milestone",
            "Automate transfers on payday",
            "Don't touch it unless it's a real emergency!"
        ],
        apps: [
            { name: "Raiz", desc: "Round-ups to ETFs", icon: "leaf-outline", color: "#22C55E" },
            { name: "ING Savings", desc: "High-yield savings", icon: "cash-outline", color: "#FF6200" },
        ],
        steps: [
            "Open a high-yield savings account (ING, Ubank)",
            "Set up auto-transfer of $" + "X" + " on payday",
            "Download Raiz for spare change investing",
            "Aim for $1,000 first, then 3 months expenses"
        ]
    },
    education: {
        label: "Kids' Uni Fund",
        image: require("@/assets/images/goals/uni_fund.png"),
        strategy: "Balanced Growth Portfolio",
        strategyDesc: "Mix of index funds and bonds. Start aggressive, shift to conservative as uni gets closer.",
        riskLevel: "Medium Risk",
        riskColor: "#F59E0B",
        tips: [
            "Use a dedicated education account for tax benefits",
            "Review and rebalance yearly",
            "Consider dollar-cost averaging"
        ],
        apps: [
            { name: "Spaceship", desc: "Growth portfolios", icon: "rocket-outline", color: "#6366F1" },
            { name: "CommSec Pocket", desc: "ETF investing", icon: "trending-up-outline", color: "#FFB800" },
        ],
        steps: [
            "Open a Spaceship or CommSec Pocket account",
            "Choose a 'Growth' or 'Balanced' portfolio",
            "Set up weekly/monthly auto-invest",
            "Review allocation yearly as child grows"
        ]
    },
    holiday: {
        label: "Dream Holiday",
        image: require("@/assets/images/goals/holiday.png"),
        strategy: "Short-Term Growth",
        strategyDesc: "High-yield savings for trips within 2 years. For longer horizons, consider conservative ETFs.",
        riskLevel: "Low-Medium Risk",
        riskColor: "#3B82F6",
        tips: [
            "Set a specific destination and budget",
            "Book flights early for best deals",
            "Use travel rewards credit cards wisely"
        ],
        apps: [
            { name: "Up Bank", desc: "Goal-based savings", icon: "wallet-outline", color: "#FF7A64" },
            { name: "Raiz", desc: "Conservative ETFs", icon: "leaf-outline", color: "#22C55E" },
        ],
        steps: [
            "Create a 'Holiday' saver in Up Bank",
            "Set target amount and date",
            "Auto-deposit weekly based on budget",
            "Track progress with visual savings goals"
        ]
    },
    house: {
        label: "House Deposit",
        image: require("@/assets/images/goals/house.png"),
        strategy: "Aggressive Savings + Moderate Investment",
        strategyDesc: "Maximize savings rate. Invest in a mix of index funds if your timeline is 5+ years.",
        riskLevel: "Medium Risk",
        riskColor: "#F59E0B",
        tips: [
            "Aim for 20% deposit to avoid LMI",
            "Research First Home Buyer grants",
            "Factor in stamp duty and legal fees"
        ],
        apps: [
            { name: "CommSec Pocket", desc: "ETF investing", icon: "trending-up-outline", color: "#FFB800" },
            { name: "ING Savings", desc: "High-yield savings", icon: "cash-outline", color: "#FF6200" },
        ],
        steps: [
            "Calculate your target deposit (20% of home price)",
            "Open a dedicated high-yield savings account",
            "If 5+ years out, invest portion in ETFs",
            "Research First Home Super Saver Scheme"
        ]
    },
    wealth: {
        label: "Grow Wealth",
        image: require("@/assets/images/goals/rocket.png"),
        strategy: "Long-Term Index Investing",
        strategyDesc: "Invest in diversified index funds (ASX 200, S&P 500). Stay the course through market ups and downs.",
        riskLevel: "Medium-High Risk",
        riskColor: "#EF4444",
        tips: [
            "Time in market beats timing the market",
            "Reinvest dividends for compound growth",
            "Review fees - they eat into returns!"
        ],
        apps: [
            { name: "Spaceship", desc: "Global index funds", icon: "rocket-outline", color: "#6366F1" },
            { name: "Vanguard", desc: "Low-fee ETFs", icon: "shield-checkmark-outline", color: "#C41230" },
            { name: "Pearler", desc: "Automated investing", icon: "repeat-outline", color: "#10B981" },
        ],
        steps: [
            "Choose a platform: Spaceship, Pearler, or Vanguard",
            "Select diversified index fund (e.g. VDHG, IOZ)",
            "Set up recurring auto-invest",
            "Ignore market noise - stay consistent!"
        ]
    }
};

import { useFinancial } from "@/lib/financial-context";

export default function PlanDetailScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const params = useLocalSearchParams<{ goal: string; monthlyAmount: string; timeline: string; isSaved?: string }>();
    const { addPlan } = useFinancial();

    const goal = params.goal || "wealth";
    const monthlyAmount = Number(params.monthlyAmount) || 100;
    const timeline = Number(params.timeline) || 5;

    const goalInfo = GOAL_DATA[goal] || GOAL_DATA.wealth;

    // Simple projection calculation
    const totalContributions = monthlyAmount * 12 * timeline;
    const estimatedReturn = totalContributions * 1.07 ** timeline; // ~7% annual return
    const potentialGrowth = estimatedReturn - totalContributions;

    const handleContinue = () => {
        router.push({
            pathname: "/investing/projection",
            params: { label: goalInfo.label }
        });
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#F0F6F7', '#fff']}
                style={StyleSheet.absoluteFillObject}
            />

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Hero */}
                <View style={styles.heroContainer}>
                    <LinearGradient
                        colors={['#4A8290', '#2A5A68']}
                        style={StyleSheet.absoluteFillObject}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    />
                    <View style={[styles.heroContent, { paddingTop: insets.top + 16 }]}>
                        <View style={styles.headerNav}>
                            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                                <Ionicons name="arrow-back" size={24} color="#fff" />
                            </TouchableOpacity>
                        </View>

                        <Animated.View entering={FadeInUp.duration(600).delay(200)} style={styles.heroCenter}>
                            <View style={styles.heroIconContainer}>
                                <Image
                                    source={goalInfo.image}
                                    style={{ width: 80, height: 80 }}
                                    contentFit="contain"
                                />
                            </View>
                            <Text style={styles.heroTitle}>Your Investment Plan</Text>
                            <Text style={styles.heroSubtitle}>{goalInfo.label}</Text>
                        </Animated.View>
                    </View>
                </View>

                {/* Summary Card */}
                <Animated.View entering={FadeInUp.duration(400).delay(300)} style={styles.section}>
                    <View style={styles.summaryCard}>
                        <View style={styles.summaryRow}>
                            <View style={styles.summaryItem}>
                                <Ionicons name="wallet-outline" size={24} color="#4A8290" />
                                <Text style={styles.summaryLabel}>Monthly</Text>
                                <Text style={styles.summaryValue}>${monthlyAmount}</Text>
                            </View>
                            <View style={styles.summaryDivider} />
                            <View style={styles.summaryItem}>
                                <Ionicons name="calendar-outline" size={24} color="#4A8290" />
                                <Text style={styles.summaryLabel}>Timeline</Text>
                                <Text style={styles.summaryValue}>{timeline} years</Text>
                            </View>
                            <View style={styles.summaryDivider} />
                            <View style={styles.summaryItem}>
                                <Ionicons name="trending-up-outline" size={24} color="#4A8290" />
                                <Text style={styles.summaryLabel}>Potential</Text>
                                <Text style={styles.summaryValue}>${Math.round(estimatedReturn).toLocaleString()}</Text>
                            </View>
                        </View>
                    </View>
                </Animated.View>

                {/* Strategy Section */}
                <Animated.View entering={FadeInUp.duration(400).delay(400)} style={styles.section}>
                    <Text style={styles.sectionTitle}>Recommended Strategy</Text>
                    <View style={styles.strategyCard}>
                        <View style={styles.strategyHeader}>
                            <Text style={styles.strategyName}>{goalInfo.strategy}</Text>
                            <View style={[styles.riskBadge, { backgroundColor: goalInfo.riskColor + '20' }]}>
                                <Text style={[styles.riskText, { color: goalInfo.riskColor }]}>{goalInfo.riskLevel}</Text>
                            </View>
                        </View>
                        <Text style={styles.strategyDesc}>{goalInfo.strategyDesc}</Text>
                    </View>
                </Animated.View>

                {/* Projection Preview */}
                <Animated.View entering={FadeInUp.duration(400).delay(500)} style={styles.section}>
                    <Text style={styles.sectionTitle}>At a Glance</Text>
                    <View style={styles.projectionCard}>
                        <View style={styles.projectionRow}>
                            <Text style={styles.projectionLabel}>You'll contribute</Text>
                            <Text style={styles.projectionValue}>${totalContributions.toLocaleString()}</Text>
                        </View>
                        <View style={styles.projectionRow}>
                            <Text style={styles.projectionLabel}>Potential growth</Text>
                            <Text style={[styles.projectionValue, { color: '#22C55E' }]}>+${Math.round(potentialGrowth).toLocaleString()}</Text>
                        </View>
                        <View style={[styles.projectionRow, styles.projectionTotal]}>
                            <Text style={styles.projectionTotalLabel}>Estimated total</Text>
                            <Text style={styles.projectionTotalValue}>${Math.round(estimatedReturn).toLocaleString()}</Text>
                        </View>
                    </View>
                </Animated.View>

                {/* Mom Tips */}
                <Animated.View entering={FadeInUp.duration(400).delay(600)} style={styles.section}>
                    <Text style={styles.sectionTitle}>Mom Tips</Text>
                    <View style={styles.tipsCard}>
                        {goalInfo.tips.map((tip, index) => (
                            <View key={index} style={styles.tipRow}>
                                <View style={styles.tipBullet}>
                                    <Ionicons name="checkmark" size={14} color="#fff" />
                                </View>
                                <Text style={styles.tipText}>{tip}</Text>
                            </View>
                        ))}
                    </View>
                </Animated.View>

                {/* Recommended Apps */}
                <Animated.View entering={FadeInUp.duration(400).delay(650)} style={styles.section}>
                    <Text style={styles.sectionTitle}>Recommended Apps</Text>
                    <View style={styles.appsRow}>
                        {goalInfo.apps.map((app, index) => (
                            <View key={index} style={styles.appCard}>
                                <View style={[styles.appIcon, { backgroundColor: app.color + '20' }]}>
                                    <Ionicons name={app.icon as any} size={24} color={app.color} />
                                </View>
                                <Text style={styles.appName}>{app.name}</Text>
                                <Text style={styles.appDesc}>{app.desc}</Text>
                            </View>
                        ))}
                    </View>
                </Animated.View>

                {/* How to Start */}
                <Animated.View entering={FadeInUp.duration(400).delay(700)} style={styles.section}>
                    <Text style={styles.sectionTitle}>How to Start</Text>
                    <View style={styles.stepsCard}>
                        {goalInfo.steps.map((step, index) => (
                            <View key={index} style={styles.stepRow}>
                                <View style={styles.stepNumber}>
                                    <Text style={styles.stepNumberText}>{index + 1}</Text>
                                </View>
                                <Text style={styles.stepText}>{step}</Text>
                            </View>
                        ))}
                    </View>
                </Animated.View>

                {/* CTA */}
                <Animated.View entering={FadeInDown.duration(400).delay(750)} style={styles.ctaSection}>
                    {!params.isSaved ? (
                        <GradientButton
                            label="Save to My Plans"
                            icon="sparkles-outline"
                            onPress={() => {
                                addPlan({
                                    category: 'investing',
                                    title: `${goalInfo.label} Strategy`,
                                    summary: `Investment plan for ${goalInfo.label} saving $${monthlyAmount}/mo for ${timeline} years.`,
                                    data: {
                                        goal,
                                        monthlyAmount,
                                        timeline,
                                        strategy: goalInfo.strategy,
                                        estimatedReturn
                                    }
                                });
                                router.push("/(tabs)/plans" as any);
                            }}
                        />
                    ) : (
                        <GradientButton
                            label="Plan Saved ✅"
                            onPress={() => router.push("/(tabs)/plans" as any)}
                        />
                    )}
                </Animated.View>

                <View style={{ height: 40 }} />
            </ScrollView>
            <FloatingChatButton
                context="investing"
                planContext={{
                    goal: goalInfo.label,
                    strategy: goalInfo.strategy,
                    monthlyAmount,
                    timeline,
                    estimatedReturn
                }}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollView: { flex: 1 },
    scrollContent: { paddingBottom: 60 },

    // Hero
    heroContainer: {
        marginBottom: 24,
        paddingBottom: 40,
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
        overflow: 'hidden',
    },
    heroContent: {
        paddingHorizontal: 20,
    },
    headerNav: {
        marginBottom: 20,
    },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    heroCenter: {
        alignItems: 'center',
    },
    heroIconContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    heroTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: '#fff',
        marginBottom: 4,
        letterSpacing: -0.5,
    },
    heroSubtitle: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.9)',
        fontWeight: '500',
    },

    section: { paddingHorizontal: 24, marginBottom: 20 },
    sectionTitle: { fontSize: 18, fontWeight: '700', color: '#334155', marginBottom: 12 },

    // Summary Card
    summaryCard: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    summaryRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    summaryItem: {
        flex: 1,
        alignItems: 'center',
    },
    summaryLabel: {
        fontSize: 12,
        color: '#64748B',
        marginTop: 6,
    },
    summaryValue: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1E293B',
        marginTop: 2,
    },
    summaryDivider: {
        width: 1,
        height: 40,
        backgroundColor: '#E2E8F0',
    },

    // Strategy
    strategyCard: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    strategyHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    strategyName: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1E293B',
        flex: 1,
    },
    riskBadge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    riskText: {
        fontSize: 12,
        fontWeight: '600',
    },
    strategyDesc: {
        fontSize: 14,
        color: '#64748B',
        lineHeight: 20,
    },

    // Projection
    projectionCard: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    projectionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 8,
    },
    projectionLabel: {
        fontSize: 14,
        color: '#64748B',
    },
    projectionValue: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1E293B',
    },
    projectionTotal: {
        borderTopWidth: 1,
        borderTopColor: '#E2E8F0',
        marginTop: 8,
        paddingTop: 12,
    },
    projectionTotalLabel: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1E293B',
    },
    projectionTotalValue: {
        fontSize: 20,
        fontWeight: '800',
        color: '#4A8290',
    },

    // Tips
    tipsCard: {
        backgroundColor: '#FFF7ED',
        borderRadius: 20,
        padding: 20,
        borderWidth: 1,
        borderColor: '#FFEDD5',
    },
    tipRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    tipBullet: {
        width: 22,
        height: 22,
        borderRadius: 11,
        backgroundColor: '#F59E0B',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
        marginTop: 2,
    },
    tipText: {
        fontSize: 14,
        color: '#92400E',
        flex: 1,
        lineHeight: 20,
    },

    ctaSection: { paddingHorizontal: 24, marginTop: 8 },

    // Apps
    appsRow: {
        flexDirection: 'row',
        gap: 12,
    },
    appCard: {
        flex: 1,
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    appIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    appName: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1E293B',
        marginBottom: 2,
    },
    appDesc: {
        fontSize: 11,
        color: '#64748B',
        textAlign: 'center',
    },

    // Steps
    stepsCard: {
        backgroundColor: '#EEF6FF',
        borderRadius: 20,
        padding: 20,
        borderWidth: 1,
        borderColor: '#DBEAFE',
    },
    stepRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 14,
    },
    stepNumber: {
        width: 26,
        height: 26,
        borderRadius: 13,
        backgroundColor: '#3B82F6',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    stepNumberText: {
        fontSize: 13,
        fontWeight: '700',
        color: '#fff',
    },
    stepText: {
        fontSize: 14,
        color: '#1E40AF',
        flex: 1,
        lineHeight: 20,
    },
});
