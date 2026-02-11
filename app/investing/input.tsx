import { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeInUp } from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/use-colors";
import { Image } from "expo-image";
import { GradientButton } from "@/components/ui/gradient-button";
import { useMission } from "@/lib/mission-context";

const GOALS = [
    { id: "emergency", label: "Rainy Day Fund", image: require("@/assets/images/goals/rainy_day.png"), desc: "For life's surprises" },
    { id: "education", label: "Kids' Uni Fund", image: require("@/assets/images/goals/uni_fund.png"), desc: "Setting them up for success" },
    { id: "holiday", label: "Dream Holiday", image: require("@/assets/images/goals/holiday.png"), desc: "Memories > Things" },
    { id: "house", label: "House Deposit", image: require("@/assets/images/goals/house.png"), desc: "A place to call home" },
    { id: "wealth", label: "Grow Wealth", image: require("@/assets/images/goals/rocket.png"), desc: "Just building the pot" },
];

export default function InvestingInputScreen() {
    const router = useRouter();
    const colors = useColors();
    const { startMission, updateMissionData } = useMission();
    const insets = useSafeAreaInsets();

    const [selectedGoal, setSelectedGoal] = useState<string | null>(null);
    const [monthlyAmount, setMonthlyAmount] = useState(50);
    const [years, setYears] = useState(5);

    const isValid = !!selectedGoal;
    const coffeeCount = Math.round(monthlyAmount / 4 / 5.5); // Monthly / 4 weeks / $5.5 coffee

    const handleContinue = () => {
        startMission("investing");
        updateMissionData({ goal: selectedGoal, monthlyAmount, timeline: years });
        router.push({
            pathname: "/investing/plan",
            params: { goal: selectedGoal, monthlyAmount: String(monthlyAmount), timeline: String(years) }
        });
    };

    const PresetButton = ({ label, value, current, setter }: { label: string, value: number, current: number, setter: (v: number) => void }) => (
        <TouchableOpacity
            onPress={() => setter(value)}
            style={[
                styles.presetBtn,
                {
                    backgroundColor: current === value ? colors.primary : colors.surface,
                    borderColor: current === value ? colors.primary : colors.border
                }
            ]}
        >
            <Text style={[
                styles.presetBtnText,
                { color: current === value ? "#FFF" : colors.muted }
            ]}>{label}</Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[colors.background, '#fff']}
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
                        colors={[colors.secondary, '#A69090']} // Dusty Rose Gradient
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
                            <Text style={styles.heroTitle}>Let's Get Started!</Text>
                            <Text style={styles.heroSubtitle}>Tell us what you're dreaming of...</Text>
                        </Animated.View>
                    </View>
                </View>

                {/* Goal Selection */}
                <Animated.View entering={FadeInUp.duration(400).delay(300)} style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.foreground }]}>My main goal is...</Text>
                    <View style={styles.goalGrid}>
                        {GOALS.map((goal) => {
                            const isSelected = selectedGoal === goal.id;
                            return (
                                <TouchableOpacity
                                    key={goal.id}
                                    activeOpacity={0.8}
                                    onPress={() => setSelectedGoal(goal.id)}
                                    style={[
                                        styles.goalCard,
                                        isSelected && [styles.goalCardSelected, { borderColor: colors.primary, backgroundColor: colors.primary + '10' }]
                                    ]}
                                >
                                    <View style={[styles.goalIcon, { borderRadius: 28, overflow: 'hidden', backgroundColor: '#F8FAFC' }]}>
                                        <Image
                                            source={goal.image}
                                            style={{ width: 56, height: 56, transform: [{ scale: 1.15 }] }}
                                            contentFit="cover"
                                        />
                                    </View>
                                    <View style={styles.goalContent}>
                                        <Text style={[styles.goalLabel, isSelected && { color: colors.primary }]}>{goal.label}</Text>
                                        <Text style={[styles.goalDesc, isSelected && { color: colors.secondary }]}>{goal.desc}</Text>
                                    </View>
                                    {isSelected && (
                                        <View style={[styles.checkCircle, { backgroundColor: colors.primary + '20' }]}>
                                            <Ionicons name="checkmark" size={16} color={colors.primary} />
                                        </View>
                                    )}
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </Animated.View>

                {/* Amount Input */}
                <Animated.View entering={FadeInUp.duration(400).delay(400)} style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.foreground }]}>I can put aside...</Text>
                    <View style={styles.controlsCard}>
                        {/* Monthly Input */}
                        <View style={styles.inputGroup}>
                            <View style={styles.labelRow}>
                                <Text style={[styles.controlLabel, { color: colors.foreground }]}>Monthly Amount</Text>
                                <View style={[styles.coffeeBadge, { backgroundColor: colors.warning + '20', borderColor: colors.warning }]}>
                                    <Text style={[styles.coffeeText, { color: '#B45309' }]}>≈ {coffeeCount} coffees/wk ☕</Text>
                                </View>
                            </View>
                            <View style={styles.presetRow}>
                                {[50, 100, 200, 500].map(val => (
                                    <PresetButton key={val} label={`$${val}`} value={val} current={monthlyAmount} setter={setMonthlyAmount} />
                                ))}
                            </View>
                        </View>

                        {/* Timeline */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.controlLabel}>For how long?</Text>
                            <View style={styles.presetRow}>
                                {[3, 5, 10, 20].map(val => (
                                    <PresetButton key={val} label={`${val}y`} value={val} current={years} setter={setYears} />
                                ))}
                            </View>
                        </View>
                    </View>
                </Animated.View>

                {/* CTA */}
                <Animated.View entering={FadeInUp.duration(400).delay(500)} style={styles.ctaSection}>
                    <GradientButton
                        label={isValid ? "See My Plan" : "Select a Goal first"}
                        onPress={handleContinue}
                        disabled={!isValid}
                    />
                </Animated.View>

                <View style={{ height: 40 }} />
            </ScrollView>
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

    section: { paddingHorizontal: 24, marginBottom: 24 },
    sectionTitle: { fontSize: 18, fontWeight: '700', color: '#334155', marginBottom: 16 },

    // Goal Cards
    goalGrid: { gap: 12 },
    goalCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#F1F5F9',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 1,
    },
    goalCardSelected: {
        borderColor: '#4A8290',
        backgroundColor: '#F0FDFA',
        shadowColor: "#4A8290",
        shadowOpacity: 0.1,
    },
    goalIcon: {
        width: 60,
        height: 60,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    // Removed goalIconSelected since we don't need background change anymore
    goalContent: { flex: 1 },
    goalLabel: { fontSize: 16, fontWeight: '700', color: '#334155', marginBottom: 2 },
    goalDesc: { fontSize: 13, color: '#64748B' },
    textSelected: { color: '#0F766E' },
    textSelectedMuted: { color: '#4A8290' },
    checkCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#CCFBF1',
        alignItems: 'center',
        justifyContent: 'center',
    },

    // Controls
    controlsCard: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    inputGroup: { marginBottom: 20 },
    controlLabel: { fontSize: 15, fontWeight: '600', color: '#334155' },
    labelRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
    coffeeBadge: {
        backgroundColor: '#FFF7ED',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#FFEDD5',
    },
    coffeeText: { fontSize: 12, fontWeight: '600', color: '#C2410C' },
    presetRow: { flexDirection: "row", gap: 8, marginTop: 12 },
    presetBtn: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 10,
        borderWidth: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    presetBtnText: { fontSize: 14, fontWeight: "600" },

    ctaSection: { paddingHorizontal: 24, marginTop: 8 },
});
