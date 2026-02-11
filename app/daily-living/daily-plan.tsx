
import { useState, useEffect } from "react";
import { Text, View, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";
import Animated, { FadeInUp, FadeIn } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useFinancial } from "@/lib/financial-context";
import { ScreenContainer } from "@/components/screen-container";
import { PremiumBackground } from "@/components/ui/premium-background";
import { GradientButton } from "@/components/ui/gradient-button";
import { BlurView } from "expo-blur";
import { FloatingChatButton } from "@/components/floating-chat-button";
import { BackButton } from "@/components/ui/back-button";

// Mock AI Plan for Daily Budget
const MOCK_DAILY_PLAN = {
    title: "Smart Daily Saver",
    strategy: "The 'No-Spend' Challenge",
    summary: "A focused plan to keep your daily spending under $50 by preparing meals and avoiding impulse buys.",
    breakdown: [
        { category: "Food", amount: 15, tip: "Pack leftovers for lunch" },
        { category: "Transport", amount: 10, tip: "Travel off-peak if possible" },
        { category: "Treats", amount: 5, tip: "One coffee only!" },
        { category: "Buffer", amount: 20, tip: "Emergency cash" }
    ],
    total_budget: 50,
    pro_tip: "Leave your credit card at home and use only your allocated cash/digital wallet balance."
};

export default function DailyPlanScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { addPlan, state } = useFinancial();

    const [isGenerating, setIsGenerating] = useState(false);
    const [plan, setPlan] = useState<typeof MOCK_DAILY_PLAN | null>(null);
    const [isSaved, setIsSaved] = useState(false);

    const handleGenerate = () => {
        setIsGenerating(true);
        // Simulate AI delay
        setTimeout(() => {
            setPlan(MOCK_DAILY_PLAN);
            setIsGenerating(false);
        }, 2000);
    };

    const handleSaveToPlan = () => {
        if (!plan) return;
        addPlan({
            category: 'daily',
            title: plan.title,
            summary: plan.summary,
            data: plan,
        });
        setIsSaved(true);
    };

    return (
        <PremiumBackground variant="daily">
            <ScreenContainer style={styles.transparent}>
                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 60 }]}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Header */}
                    <View style={[styles.header, { top: insets.top + 10 }]}>
                        <BackButton onPress={() => router.back()} />
                        <Text style={styles.headerTitle}>Daily Strategy</Text>
                        <View style={{ width: 40 }} />
                    </View>

                    {!plan ? (
                        <Animated.View entering={FadeInUp.duration(600)} style={styles.introContainer}>
                            <View style={styles.heroIcon}>
                                <Ionicons name="sunny" size={64} color="#F59E0B" />
                            </View>
                            <Text style={styles.heroTitle}>Optimize Your Day</Text>
                            <Text style={styles.heroDesc}>
                                Get a personalized daily spending strategy based on your current budget and habits.
                            </Text>

                            <View style={styles.benefitsList}>
                                {[
                                    { icon: "trending-down", text: "Reduce impulse buying" },
                                    { icon: "wallet", text: "Stay within budget" },
                                    { icon: "rocket", text: "Reach savings goals faster" }
                                ].map((benefit, i) => (
                                    <View key={i} style={styles.benefitItem}>
                                        <View style={styles.benefitIcon}>
                                            <Ionicons name={benefit.icon as any} size={20} color="#F59E0B" />
                                        </View>
                                        <Text style={styles.benefitText}>{benefit.text}</Text>
                                    </View>
                                ))}
                            </View>

                            <View style={styles.generateSection}>
                                <GradientButton
                                    label={isGenerating ? "Analyzing..." : "Generate Daily Plan ✨"}
                                    onPress={handleGenerate}
                                    variant="daily"
                                    disabled={isGenerating}
                                />
                                {isGenerating && <ActivityIndicator style={{ marginTop: 20 }} color="#F59E0B" />}
                            </View>
                        </Animated.View>
                    ) : (
                        <Animated.View entering={FadeInUp.duration(600)} style={styles.resultContainer}>
                            <View style={styles.planHeader}>
                                <Text style={styles.planTitle}>{plan.title}</Text>
                                <Text style={styles.planStrategy}>{plan.strategy}</Text>
                            </View>

                            <View style={styles.summaryCard}>
                                <Text style={styles.summaryText}>{plan.summary}</Text>
                            </View>

                            <Text style={styles.sectionTitle}>Budget Breakdown</Text>
                            <View style={styles.breakdownList}>
                                {plan.breakdown.map((item, i) => (
                                    <View key={i} style={styles.breakdownItem}>
                                        <View style={styles.breakdownLeft}>
                                            <Text style={styles.breakdownCategory}>{item.category}</Text>
                                            <Text style={styles.breakdownTip}>{item.tip}</Text>
                                        </View>
                                        <Text style={styles.breakdownAmount}>${item.amount}</Text>
                                    </View>
                                ))}
                            </View>

                            <View style={styles.tipCard}>
                                <Ionicons name="bulb" size={24} color="#F59E0B" />
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.tipTitle}>Pro Tip</Text>
                                    <Text style={styles.tipText}>{plan.pro_tip}</Text>
                                </View>
                            </View>

                            {/* Save Button */}
                            {!isSaved ? (
                                <TouchableOpacity style={styles.saveButton} onPress={handleSaveToPlan}>
                                    <Ionicons name="bookmark-outline" size={20} color="#fff" />
                                    <Text style={styles.saveButtonText}>Save to My Plans</Text>
                                </TouchableOpacity>
                            ) : (
                                <View style={styles.savedBadge}>
                                    <Ionicons name="checkmark-circle" size={20} color="#059669" />
                                    <Text style={styles.savedBadgeText}>Saved to Plans</Text>
                                </View>
                            )}



                        </Animated.View>
                    )}
                </ScrollView>
                <FloatingChatButton context="daily" planContext={plan || undefined} />
            </ScreenContainer>
        </PremiumBackground>
    );
}

const styles = StyleSheet.create({
    transparent: { backgroundColor: "transparent" },
    scrollView: { flex: 1 },
    scrollContent: { paddingBottom: 40 },

    header: {
        position: 'absolute',
        left: 0, right: 0,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        height: 50,
        zIndex: 10,
    },
    backButton: {
        width: 40, height: 40, borderRadius: 20,
        backgroundColor: '#fff',
        alignItems: 'center', justifyContent: 'center',
        shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 4, elevation: 2,
    },
    headerTitle: { fontSize: 18, fontWeight: '700', color: '#1E293B' },

    // Intro
    introContainer: { paddingHorizontal: 24, alignItems: 'center' },
    heroIcon: {
        width: 100, height: 100, borderRadius: 50,
        backgroundColor: '#FFFBEB',
        alignItems: 'center', justifyContent: 'center',
        marginBottom: 24,
    },
    heroTitle: { fontSize: 28, fontWeight: '800', color: '#1E293B', textAlign: 'center', marginBottom: 12 },
    heroDesc: { fontSize: 16, color: '#64748B', textAlign: 'center', lineHeight: 24, marginBottom: 32 },

    benefitsList: { width: '100%', gap: 16, marginBottom: 40 },
    benefitItem: {
        flexDirection: 'row', alignItems: 'center',
        backgroundColor: '#fff', padding: 16, borderRadius: 16,
        gap: 16,
        shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 8, elevation: 1,
    },
    benefitIcon: {
        width: 40, height: 40, borderRadius: 20,
        backgroundColor: '#FFFBEB',
        alignItems: 'center', justifyContent: 'center',
    },
    benefitText: { fontSize: 15, fontWeight: '600', color: '#334155' },

    generateSection: { width: '100%' },

    // Result
    resultContainer: { paddingHorizontal: 24 },
    planHeader: { alignItems: 'center', marginBottom: 24 },
    planTitle: { fontSize: 24, fontWeight: '800', color: '#1E293B', marginBottom: 4 },
    planStrategy: { fontSize: 16, fontWeight: '600', color: '#F59E0B' },

    summaryCard: {
        backgroundColor: '#fff', padding: 20, borderRadius: 20, marginBottom: 24,
        shadowColor: "#000", shadowOpacity: 0.05, shadowRadius: 8, elevation: 1,
    },
    summaryText: { fontSize: 15, color: '#334155', lineHeight: 22, textAlign: 'center' },

    sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1E293B', marginBottom: 16 },
    breakdownList: { gap: 12, marginBottom: 24 },
    breakdownItem: {
        backgroundColor: '#fff', padding: 16, borderRadius: 16,
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    },
    breakdownLeft: { flex: 1 },
    breakdownCategory: { fontSize: 15, fontWeight: '700', color: '#1E293B' },
    breakdownTip: { fontSize: 12, color: '#64748B', marginTop: 2 },
    breakdownAmount: { fontSize: 16, fontWeight: '700', color: '#1E293B' },

    tipCard: {
        backgroundColor: '#FFFBEB', padding: 16, borderRadius: 16,
        flexDirection: 'row', gap: 12, marginBottom: 24,
    },
    tipTitle: { fontSize: 14, fontWeight: '700', color: '#B45309', marginBottom: 4 },
    tipText: { fontSize: 13, color: '#92400E', lineHeight: 18 },

    saveButton: {
        backgroundColor: '#F59E0B',
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
        paddingVertical: 16, borderRadius: 16, gap: 8,
        marginBottom: 16,
    },
    saveButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },

    savedBadge: {
        backgroundColor: '#D1FAE5',
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
        paddingVertical: 16, borderRadius: 16, gap: 8,
        marginBottom: 16,
    },
    savedBadgeText: { color: '#059669', fontSize: 16, fontWeight: '700' },

    closeButton: { alignItems: 'center', padding: 16 },
    closeButtonText: { color: '#64748B', fontWeight: '600' },
});
