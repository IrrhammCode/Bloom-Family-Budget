import { Text, View, StyleSheet, ScrollView, TouchableOpacity, TextInput } from "react-native";
import React, { useState, useEffect } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import Animated, { FadeInUp } from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ScreenContainer } from "@/components/screen-container";
// Removed PremiumBackground, ScreenHero to use custom Teal implementation
import { GradientButton } from "@/components/ui/gradient-button";
import { useMission } from "@/lib/mission-context";
import { FloatingChatButton } from "@/components/floating-chat-button";

export default function InvestingProjectionScreen() {
    const router = useRouter();
    const { state: missionState } = useMission();
    const insets = useSafeAreaInsets();
    const params = useLocalSearchParams();
    const data = missionState.activeMission?.data || {};

    // Default to mission data or reasonable defaults
    const [weeklySavings, setWeeklySavings] = useState(data.monthlyAmount ? Math.round(data.monthlyAmount / 4) : 50);
    const [years, setYears] = useState(data.timeline || 5);
    // Use params.rate if available, else default to 7
    const [returnRate, setReturnRate] = useState(params.rate ? Number(params.rate) : 7);

    // Results State
    const [futureValue, setFutureValue] = useState(0);
    const [totalContributed, setTotalContributed] = useState(0);
    const [interestEarned, setInterestEarned] = useState(0);

    // Dream Mapping Helper
    const getDream = (value: number) => {
        if (value < 5000) return { label: "Luxury Spa Weekend", icon: "sparkles-outline" };
        if (value < 15000) return { label: "Family Holiday", icon: "airplane-outline" };
        if (value < 35000) return { label: "Kitchen Reno", icon: "home-outline" };
        if (value < 60000) return { label: "New Car", icon: "car-outline" };
        if (value < 100000) return { label: "Uni Fund", icon: "school-outline" };
        return { label: "House Deposit", icon: "business-outline" };
    };

    const calculate = () => {
        const r = returnRate / 100;
        const n = 52; // Weekly
        const t = years;
        const PMT = weeklySavings;

        const fv = PMT * ((Math.pow(1 + r / n, n * t) - 1) / (r / n));
        const totalContr = PMT * n * t;

        setFutureValue(fv);
        setTotalContributed(totalContr);
        setInterestEarned(fv - totalContr);
    };

    useEffect(() => {
        calculate();
    }, [weeklySavings, years, returnRate]);

    const dream = getDream(futureValue);
    const displayLabel = params.label ? params.label : dream.label;
    const coffeeCount = Math.round(weeklySavings / 5.5);

    // Calc percents for bar
    const principalPercent = totalContributed > 0 ? (totalContributed / futureValue) * 100 : 0;
    const interestPercent = 100 - principalPercent;

    const PresetButton = ({ label, value, current, setter }: { label: string, value: number, current: number, setter: (v: number) => void }) => (
        <TouchableOpacity
            onPress={() => setter(value)}
            style={[
                styles.presetBtn,
                {
                    backgroundColor: current === value ? '#4A8290' : '#F1F5F9',
                    borderColor: current === value ? '#4A8290' : '#E2E8F0'
                }
            ]}
        >
            <Text style={[
                styles.presetBtnText,
                { color: current === value ? "#FFF" : "#64748B" }
            ]}>{label}</Text>
        </TouchableOpacity>
    );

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
                {/* Premium Hero Banner */}
                <View style={styles.heroContainer}>
                    <LinearGradient
                        colors={['#4A8290', '#2A5A68']}
                        style={StyleSheet.absoluteFillObject}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    />
                    <View style={[styles.heroContent, { paddingTop: insets.top + 16 }]}>
                        {/* Header Navigation */}
                        <View style={styles.headerNav}>
                            <TouchableOpacity onPress={() => router.back()} style={styles.backButtonWhite}>
                                <Ionicons name="arrow-back" size={24} color="#fff" />
                            </TouchableOpacity>
                        </View>

                        <Animated.View entering={FadeInUp.duration(600).delay(200)}>
                            <Text style={styles.heroTitle}>Your Value</Text>
                            <Text style={styles.heroSubtitle}>
                                {displayLabel} • {years} years
                            </Text>
                        </Animated.View>
                    </View>
                </View>

                {/* Main Projection Card (Dream Builder Style) */}
                <Animated.View entering={FadeInUp.duration(600).delay(300)} style={styles.section}>

                    {/* Input Controls */}
                    <View style={styles.controlsCard}>
                        {/* Weekly Savings Input */}
                        <View style={styles.inputGroup}>
                            <View style={styles.labelRow}>
                                <Text style={styles.controlLabel}>I can save weekly</Text>
                                <View style={styles.coffeeBadge}>
                                    <Text style={styles.coffeeText}>≈ {coffeeCount} coffees ☕</Text>
                                </View>
                            </View>
                            <View style={styles.presetRow}>
                                {[20, 50, 100, 200].map(val => (
                                    <PresetButton key={val} label={`$${val}`} value={val} current={weeklySavings} setter={setWeeklySavings} />
                                ))}
                            </View>
                        </View>

                        {/* Years Input */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.controlLabel}>To achieve it in</Text>
                            <View style={styles.presetRow}>
                                {[3, 5, 10, 15].map(val => (
                                    <PresetButton key={val} label={`${val}y`} value={val} current={years} setter={setYears} />
                                ))}
                            </View>
                        </View>
                    </View>

                    {/* Result Card */}
                    <View style={styles.projectionCard}>

                        {/* Dream Header */}
                        <View style={styles.dreamHeader}>
                            <Text style={styles.cardHeaderLabel}>YOU COULD AFFORD</Text>
                            <View style={styles.dreamTag}>
                                <Ionicons name={dream.icon as any} size={16} color="#fff" style={{ marginRight: 4 }} />
                                <Text style={styles.dreamTagText}>{dream.label}</Text>
                            </View>
                        </View>

                        <Text style={styles.totalValue}>
                            ${Math.round(futureValue).toLocaleString()}
                        </Text>

                        {/* Visual Bar */}
                        <View style={styles.visualBarContainer}>
                            <View style={[styles.barSegment, { flex: principalPercent, backgroundColor: '#A5C8D1' }]} />
                            <View style={[styles.barSegment, { flex: interestPercent, backgroundColor: '#4A8290' }]} />
                        </View>
                        <View style={styles.barLegend}>
                            <View style={styles.legendItem}>
                                <View style={[styles.legendDot, { backgroundColor: '#A5C8D1' }]} />
                                <Text style={styles.legendText}>Your Cash</Text>
                            </View>
                            <View style={styles.legendItem}>
                                <View style={[styles.legendDot, { backgroundColor: '#4A8290' }]} />
                                <Text style={styles.legendText}>Free Growth</Text>
                            </View>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.projectionRow}>
                            <Text style={styles.projectionLabel}>Total invested</Text>
                            <Text style={styles.projectionValue}>
                                ${Math.round(totalContributed).toLocaleString()}
                            </Text>
                        </View>
                        <View style={styles.projectionRow}>
                            <Text style={styles.projectionLabel}>Potential earnings</Text>
                            <Text style={[styles.projectionValue, styles.earningsValue]}>
                                +${Math.round(interestEarned).toLocaleString()}
                            </Text>
                        </View>
                    </View>
                </Animated.View>


                {/* CTA */}
                <Animated.View entering={FadeInUp.duration(600).delay(600)} style={styles.ctaSection}>
                    <GradientButton
                        label="Back to Home"
                        onPress={() => router.push("/home")}
                    // Removed variant="investing" to use default teal
                    />
                </Animated.View>

                <Animated.View entering={FadeInUp.duration(600).delay(700)} style={styles.disclaimerSection}>
                    <Text style={styles.disclaimer}>
                        *Estimate only. Returns vary. Not financial advice.
                    </Text>
                </Animated.View>
            </ScrollView>
            <FloatingChatButton
                context="investing"
                planContext={{
                    weeklySavings,
                    years,
                    futureValue: Math.round(futureValue),
                    totalContributed: Math.round(totalContributed),
                    interestEarned: Math.round(interestEarned),
                    dream: dream.label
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
        paddingBottom: 32,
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
    backButtonWhite: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    heroTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: '#fff',
        marginBottom: 8,
        letterSpacing: -0.5,
    },
    heroSubtitle: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.9)',
        fontWeight: '500',
    },

    section: { paddingHorizontal: 24, marginBottom: 20 },

    // Projection Card
    projectionCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 24,
        padding: 24,
        shadowColor: "#4A8290",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.15,
        shadowRadius: 16,
        elevation: 6,
        alignItems: 'center',
    },
    cardHeaderLabel: {
        fontSize: 12,
        fontWeight: '700',
        color: '#64748B',
        marginBottom: 8,
        letterSpacing: 1,
        textAlign: 'center',
    },
    dreamHeader: {
        alignItems: 'center',
        marginBottom: 16,
    },
    dreamTag: {
        backgroundColor: '#F0FDFA',
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#CCFBF1',
        marginTop: 8,
    },
    dreamTagText: {
        color: '#0F766E',
        fontWeight: '700',
        fontSize: 15,
    },
    // Controls
    controlsCard: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 20,
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    controlLabel: {
        fontSize: 15,
        fontWeight: '600',
        color: '#334155',
        marginBottom: 12,
    },
    labelRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    coffeeBadge: {
        backgroundColor: '#FFF7ED',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#FFEDD5',
    },
    coffeeText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#C2410C',
    },
    presetRow: {
        flexDirection: "row",
        gap: 8,
    },
    presetBtn: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 10,
        borderWidth: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    presetBtnText: {
        fontSize: 14,
        fontWeight: "600",
    },
    inputGroup: {
        marginBottom: 20,
    },
    totalValue: {
        fontSize: 42,
        fontWeight: '800',
        color: "#2A5A68",
        marginBottom: 24,
        letterSpacing: -1,
    },
    visualBarContainer: {
        flexDirection: 'row',
        height: 12,
        width: '100%',
        borderRadius: 6,
        overflow: 'hidden',
        marginBottom: 12,
    },
    barSegment: {
        height: '100%',
    },
    barLegend: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 24,
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    legendDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    legendText: {
        fontSize: 12,
        color: '#64748B',
        fontWeight: '500',
    },
    divider: {
        height: 1,
        width: '100%',
        backgroundColor: "#F1F5F9",
        marginBottom: 16,
    },
    projectionRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: '100%',
        marginBottom: 12,
    },
    projectionLabel: {
        fontSize: 15,
        color: "#64748B",
        fontWeight: '500',
    },
    projectionValue: {
        fontSize: 16,
        fontWeight: '600',
        color: "#334155",
    },
    earningsValue: {
        color: "#10B981",
        fontWeight: '700',
    },

    // Info Card
    infoCard: {
        backgroundColor: "#F0FDFA",
        borderRadius: 20,
        padding: 16,
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 12,
        borderWidth: 1,
        borderColor: "#CCFBF1",
    },
    infoIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#FEF3C7',
        alignItems: 'center',
        justifyContent: 'center',
    },
    infoText: {
        flex: 1,
        fontSize: 14,
        color: "#334155",
        lineHeight: 20,
    },

    // Breakdown
    breakdownCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 20,
        padding: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    breakdownTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: "#1E293B",
        marginBottom: 16,
    },
    breakdownRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: 'center',
        marginBottom: 12,
    },
    iconLabelRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    breakdownLabel: {
        fontSize: 15,
        color: "#64748B",
    },
    breakdownValue: {
        fontSize: 16,
        fontWeight: '600',
        color: "#334155",
    },

    ctaSection: { paddingHorizontal: 24, marginTop: 8 },
    disclaimerSection: { paddingHorizontal: 32, marginTop: 16, marginBottom: 20 },
    disclaimer: {
        fontSize: 12,
        color: "#94A3B8",
        textAlign: "center",
        lineHeight: 16,
    },
});
