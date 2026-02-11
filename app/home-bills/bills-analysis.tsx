import { useState, useEffect, useRef } from "react";
import { Text, View, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Dimensions } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import Animated, { FadeInUp, FadeInDown, useSharedValue, withTiming } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { GradientButton } from "@/components/ui/gradient-button";
import { useMission } from "@/lib/mission-context"; // Keep for legacy if needed, or remove
import { useFinancial } from "@/lib/financial-context";
import { ConfettiCelebration, ConfettiRef } from "@/components/confetti-celebration";
import { FloatingChatButton } from "@/components/floating-chat-button";
import { useApp } from "@/lib/app-context";
import { useSubscription } from "@/lib/subscription-provider";
import { API } from "@/lib/api"; // Standalone API
import { BackButton } from "@/components/ui/back-button";

// Savings tips data based on categories
const SAVINGS_TIPS: Record<string, { tip: string; savings: string; icon: string }[]> = {
    electricity: [
        { tip: "Switch to LED bulbs throughout your home", savings: "$80/yr", icon: "bulb-outline" },
        { tip: "Unplug devices when not in use (vampire power)", savings: "$50/yr", icon: "power-outline" },
        { tip: "Compare providers on Energy Made Easy", savings: "$200/yr", icon: "swap-horizontal-outline" },
    ],
    gas: [
        { tip: "Lower water heater to 60°C", savings: "$40/yr", icon: "thermometer-outline" },
        { tip: "Use cold water for laundry", savings: "$30/yr", icon: "water-outline" },
        { tip: "Seal drafty windows and doors", savings: "$60/yr", icon: "home-outline" },
    ],
    internet: [
        { tip: "Negotiate with your current provider", savings: "$120/yr", icon: "call-outline" },
        { tip: "Bundle with mobile for discounts", savings: "$100/yr", icon: "cellular-outline" },
        { tip: "Check if you need your current speed", savings: "$150/yr", icon: "speedometer-outline" },
    ],
    phone: [
        { tip: "Switch to a prepaid plan", savings: "$180/yr", icon: "phone-portrait-outline" },
        { tip: "Use WiFi calling to save data", savings: "$50/yr", icon: "wifi-outline" },
        { tip: "Remove unnecessary add-ons", savings: "$60/yr", icon: "trash-outline" },
    ],
    insurance: [
        { tip: "Bundle home & contents insurance", savings: "$150/yr", icon: "documents-outline" },
        { tip: "Increase excess to lower premiums", savings: "$100/yr", icon: "trending-down-outline" },
        { tip: "Compare quotes annually", savings: "$200/yr", icon: "swap-horizontal-outline" },
    ],
    streaming: [
        { tip: "Share subscriptions with family", savings: "$100/yr", icon: "people-outline" },
        { tip: "Rotate services monthly", savings: "$150/yr", icon: "refresh-outline" },
        { tip: "Cancel unused subscriptions", savings: "$200/yr", icon: "close-circle-outline" },
    ],
};

// Payment platforms
const PAYMENT_PLATFORMS = [
    {
        name: "BPAY",
        desc: "Pay bills directly from your bank",
        icon: "card-outline",
        color: "#1E40AF",
        action: "Most banks support BPAY"
    },
    {
        name: "Afterpay",
        desc: "Split bills into 4 payments",
        icon: "calendar-outline",
        color: "#8B6B8E",
        action: "Interest-free installments"
    },
    {
        name: "Doxo",
        desc: "All bills in one app",
        icon: "apps-outline",
        color: "#8B5CF6",
        action: "Set reminders & autopay"
    },
];

export default function BillsAnalysisScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const params = useLocalSearchParams();
    const { addPlan } = useFinancial();
    const { state: appState, incrementUsage } = useApp();
    const { isPremium } = useSubscription();

    const [isLoading, setIsLoading] = useState(true);
    const [analysis, setAnalysis] = useState<any>(null);
    const [isSaved, setIsSaved] = useState(false);

    // Fix: Define confettiRef
    const confettiRef = useRef<ConfettiRef>(null);

    // Fix: Define categories helper
    const categories = analysis?.category_breakdowns || [];

    // Animation values
    const progress = useSharedValue(0);

    // Extract plan from params or generate
    useEffect(() => {
        if (params.plan) {
            try {
                const parsed = typeof params.plan === 'string' ? JSON.parse(params.plan) : params.plan;
                setAnalysis(parsed);
                setIsLoading(false);
                progress.value = withTiming(1, { duration: 1000 });
                return;
            } catch (e) {
                console.error("Error parsing plan:", e);
            }
        }

        // Generate analysis using API
        const runAnalysis = async () => {
            if (!isPremium) incrementUsage();

            try {
                // Simulate "scanning" bills by passing some mock input or empty
                // In a real app, we'd pass the bills from a context or previous screen
                const result = await API.bills.analyze({
                    monthlyBills: 390,
                    categories: ["energy", "internet", "insurance"],
                    homeType: "house"
                });

                setAnalysis(result);
                progress.value = withTiming(1, { duration: 1000 });
            } catch (error) {
                console.error("Analysis failed:", error);
                // Fallback handled by API or here if needed
            } finally {
                setIsLoading(false);
            }
        };

        runAnalysis();
    }, []);

    const handleSaveToPlan = () => {
        if (!analysis) return;
        addPlan({
            category: 'bills',
            title: `Bills Optimization Plan`,
            summary: `Potential savings of $${analysis.totalSavings}/yr found`,
            data: analysis,
        });
        setIsSaved(true);
    };

    const getCategoryLabel = (cat: string) => {
        const labels: Record<string, string> = {
            electricity: "Electricity",
            gas: "Gas",
            internet: "Internet",
            phone: "Phone",
            insurance: "Insurance",
            streaming: "Streaming",
        };
        return labels[cat] || cat;
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#F0F6F7', '#fff']}
                style={StyleSheet.absoluteFillObject}
            />
            <ConfettiCelebration ref={confettiRef} />

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Hero */}
                <View style={styles.heroContainer}>
                    <LinearGradient
                        colors={isLoading ? ['#64748B', '#475569'] : ['#A68BA8', '#8B6B8E']}
                        style={StyleSheet.absoluteFillObject}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    />
                    <View style={[styles.heroContent, { paddingTop: insets.top + 16 }]}>
                        <View style={styles.headerNav}>
                            <BackButton onPress={() => router.back()} />
                        </View>

                        <Animated.View entering={FadeInUp.duration(600).delay(200)} style={styles.heroCenter}>
                            <View style={styles.heroIconContainer}>
                                <Ionicons name={isLoading ? "hourglass-outline" : "checkmark-circle"} size={40} color="#fff" />
                            </View>
                            <Text style={styles.heroTitle}>
                                {isLoading ? "Analyzing..." : "Savings Found!"}
                            </Text>
                            <Text style={styles.heroSubtitle}>
                                {isLoading ? "Crunching the numbers..." : "Here's how to reduce your bills"}
                            </Text>
                        </Animated.View>
                    </View>
                </View>

                {isLoading ? (
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size="large" color="#A68BA8" />
                        <Text style={styles.loadingText}>Finding hidden savings in your bills</Text>
                    </View>
                ) : (
                    <>
                        {/* Summary Card */}
                        <Animated.View entering={FadeInUp.duration(400).delay(300)} style={styles.section}>
                            <View style={styles.summaryCard}>
                                <Text style={styles.summaryLabel}>Potential Yearly Savings</Text>
                                <Text style={styles.summaryAmount}>~${analysis?.totalSavings || 0}</Text>
                                <Text style={styles.summaryHint}>
                                    Based on {categories.length} bill categories
                                </Text>
                            </View>

                            {/* Save to Plans Button */}
                            {!isSaved ? (
                                <TouchableOpacity style={styles.saveButton} onPress={handleSaveToPlan}>
                                    <Ionicons name="bookmark-outline" size={20} color="#fff" />
                                    <Text style={styles.saveButtonText}>Save Plan to Dashboard</Text>
                                </TouchableOpacity>
                            ) : (
                                <View style={styles.savedBadge}>
                                    <Ionicons name="checkmark-circle" size={20} color="#059669" />
                                    <Text style={styles.savedBadgeText}>Plan Saved!</Text>
                                </View>
                            )}
                        </Animated.View>

                        {/* Market Comparison */}
                        <Animated.View entering={FadeInUp.duration(400).delay(400)} style={styles.section}>
                            <Text style={styles.sectionTitle}>Smart Market Comparison</Text>
                            <Text style={styles.sectionHint}>We found these better deals for you</Text>

                            {(analysis?.category_breakdowns || []).map((item: any, index: number) => (
                                <View key={index} style={styles.comparisonCard}>
                                    <View style={styles.cardHeader}>
                                        <Text style={styles.categoryTitle}>{getCategoryLabel(item.category)}</Text>
                                        <View style={styles.savingsTag}>
                                            <Text style={styles.savingsTagText}>Save ${item.savings_per_year}/yr</Text>
                                        </View>
                                    </View>

                                    <View style={styles.comparisonRow}>
                                        <View style={styles.compareItem}>
                                            <Text style={styles.compareLabel}>Current</Text>
                                            <Text style={styles.compareValue}>${item.current_estimated_cost}/mo</Text>
                                        </View>
                                        <Ionicons name="arrow-forward" size={16} color="#94A3B8" />
                                        <View style={styles.compareItem}>
                                            <Text style={[styles.compareLabel, { color: '#059669' }]}>
                                                {item.potential_provider}
                                            </Text>
                                            <Text style={[styles.compareValue, { color: '#059669' }]}>
                                                ${item.market_offer_cost}/mo
                                            </Text>
                                        </View>
                                    </View>

                                    <View style={styles.tipSection}>
                                        <Ionicons name="bulb-outline" size={16} color="#A68BA8" />
                                        <Text style={styles.tipText}>{item.tip}</Text>
                                    </View>

                                    {item.action_link && (
                                        <TouchableOpacity style={styles.switchButton}>
                                            <Text style={styles.switchButtonText}>View Deal</Text>
                                            <Ionicons name="open-outline" size={14} color="#FFF" />
                                        </TouchableOpacity>
                                    )}
                                </View>
                            ))}
                        </Animated.View>

                        {/* Payment Platforms */}
                        <Animated.View entering={FadeInUp.duration(400).delay(500)} style={styles.section}>
                            <Text style={styles.sectionTitle}>Where to Pay Your Bills</Text>
                            <Text style={styles.sectionHint}>Recommended platforms for bill payments</Text>

                            <View style={styles.platformsGrid}>
                                {PAYMENT_PLATFORMS.map((platform, index) => (
                                    <View key={index} style={styles.platformCard}>
                                        <View style={[styles.platformIcon, { backgroundColor: platform.color + '15' }]}>
                                            <Ionicons name={platform.icon as any} size={24} color={platform.color} />
                                        </View>
                                        <Text style={styles.platformName}>{platform.name}</Text>
                                        <Text style={styles.platformDesc}>{platform.desc}</Text>
                                        <View style={styles.platformAction}>
                                            <Text style={styles.platformActionText}>{platform.action}</Text>
                                        </View>
                                    </View>
                                ))}
                            </View>
                        </Animated.View>

                        {/* Quick Actions */}
                        <Animated.View entering={FadeInUp.duration(400).delay(600)} style={styles.section}>
                            <Text style={styles.sectionTitle}>Next Steps</Text>

                            <TouchableOpacity style={styles.actionCard}>
                                <View style={styles.actionIcon}>
                                    <Ionicons name="swap-horizontal-outline" size={24} color="#3B82F6" />
                                </View>
                                <View style={styles.actionContent}>
                                    <Text style={styles.actionTitle}>Compare Providers</Text>
                                    <Text style={styles.actionDesc}>Visit Energy Made Easy to compare electricity rates</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
                            </TouchableOpacity>

                            <TouchableOpacity style={styles.actionCard}>
                                <View style={styles.actionIcon}>
                                    <Ionicons name="calendar-outline" size={24} color="#A68BA8" />
                                </View>
                                <View style={styles.actionContent}>
                                    <Text style={styles.actionTitle}>Set Payment Reminders</Text>
                                    <Text style={styles.actionDesc}>Never miss a due date and avoid late fees</Text>
                                </View>
                                <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
                            </TouchableOpacity>
                        </Animated.View>

                        {/* CTA */}
                        <Animated.View entering={FadeInDown.duration(400).delay(700)} style={styles.ctaSection}>
                            <GradientButton
                                label="Back to Home"
                                onPress={() => router.push("/home")}
                            />
                        </Animated.View>
                    </>
                )}

                <View style={{ height: 40 }} />
            </ScrollView>
            {analysis && (
                <FloatingChatButton context="bills" planContext={analysis} />
            )}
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
        paddingBottom: 32,
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
        overflow: 'hidden',
    },
    heroContent: { paddingHorizontal: 20 },
    headerNav: { marginBottom: 20 },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    heroCenter: { alignItems: 'center' },
    heroIconContainer: {
        width: 72,
        height: 72,
        borderRadius: 36,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    heroTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: '#fff',
        marginBottom: 4,
        letterSpacing: -0.5,
    },
    heroSubtitle: {
        fontSize: 15,
        color: 'rgba(255,255,255,0.9)',
        fontWeight: '500',
    },

    loadingContainer: {
        padding: 40,
        alignItems: 'center',
        justifyContent: 'center',
    },
    loadingText: {
        marginTop: 16,
        fontSize: 15,
        color: '#64748B',
        textAlign: 'center',
    },

    section: { paddingHorizontal: 24, marginBottom: 24 },
    sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1E293B', marginBottom: 4 },
    sectionHint: { fontSize: 13, color: '#64748B', marginBottom: 16 },

    // Summary
    summaryCard: {
        backgroundColor: '#FAF5FA',
        borderRadius: 20,
        padding: 28,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E8D8E8',
    },
    summaryLabel: {
        fontSize: 13,
        color: '#64748B',
        marginBottom: 8,
    },
    summaryAmount: {
        fontSize: 48,
        fontWeight: '800',
        color: '#A68BA8',
        marginBottom: 4,
    },
    summaryHint: {
        fontSize: 13,
        color: '#64748B',
        textAlign: 'center',
    },

    // Category Tips
    categorySection: {
        marginBottom: 16,
    },
    categoryTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#A68BA8',
        marginBottom: 8,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    tipCard: {
        backgroundColor: '#fff',
        borderRadius: 14,
        padding: 14,
        marginBottom: 8,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 4,
        elevation: 1,
    },
    tipIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#F5F0F5',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    tipContent: { flex: 1, paddingRight: 8 },
    tipText: {
        fontSize: 14,
        fontWeight: '500',
        color: '#334155',
        lineHeight: 20,
    },
    savingsBadge: {
        backgroundColor: '#FAF5FA',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 12,
    },
    savingsText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#8B6B8E',
    },

    // Platforms
    platformsGrid: {
        flexDirection: 'row',
        gap: 12,
    },
    platformCard: {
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
    platformIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    platformName: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1E293B',
        marginBottom: 2,
    },
    platformDesc: {
        fontSize: 11,
        color: '#64748B',
        textAlign: 'center',
        marginBottom: 8,
    },
    platformAction: {
        backgroundColor: '#F1F5F9',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    platformActionText: {
        fontSize: 10,
        fontWeight: '600',
        color: '#64748B',
    },

    // Action Cards
    actionCard: {
        backgroundColor: '#fff',
        borderRadius: 14,
        padding: 16,
        marginBottom: 10,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 4,
        elevation: 1,
    },
    actionIcon: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#EEF6FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    actionContent: { flex: 1 },
    actionTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#1E293B',
        marginBottom: 2,
    },
    actionDesc: {
        fontSize: 12,
        color: '#64748B',
    },

    ctaSection: { paddingHorizontal: 24, marginTop: 8 },

    saveButton: {
        backgroundColor: '#8B6B8E',
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
        paddingVertical: 14, borderRadius: 16, gap: 8,
        marginTop: 16,
    },
    saveButtonText: { color: '#fff', fontSize: 14, fontWeight: '700' },

    savedBadge: {
        backgroundColor: '#F3E8FF',
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
        paddingVertical: 14, borderRadius: 16, gap: 8,
        marginTop: 16,
    },
    savedBadgeText: { color: '#7A5A7F', fontSize: 14, fontWeight: '700' },

    // Comparison Card
    comparisonCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    savingsTag: {
        backgroundColor: '#ECFDF5',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    savingsTagText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#059669',
    },
    comparisonRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#F8FAFC',
        padding: 12,
        borderRadius: 12,
        marginBottom: 12,
    },
    compareItem: {
        alignItems: 'center',
        flex: 1,
    },
    compareLabel: {
        fontSize: 12,
        color: '#64748B',
        marginBottom: 4,
        fontWeight: '600',
    },
    compareValue: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1E293B',
    },
    tipSection: {
        flexDirection: 'row',
        gap: 8,
        marginBottom: 12,
        paddingHorizontal: 4,
    },
    switchButton: {
        backgroundColor: '#A68BA8',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 10,
        borderRadius: 10,
        gap: 6,
    },
    switchButtonText: {
        fontSize: 13,
        fontWeight: '700',
        color: '#FFF',
    },
});
