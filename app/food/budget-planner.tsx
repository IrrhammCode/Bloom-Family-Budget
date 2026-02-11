import { useState, useEffect } from "react";
import { Text, View, StyleSheet, ScrollView, Alert, ActivityIndicator } from "react-native";
import { PressableScale } from "@/components/ui/pressable-scale";
import { useRouter } from "expo-router";
import Animated, { FadeInUp, FadeIn } from "react-native-reanimated";
import { Image } from "expo-image";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { API } from "@/lib/api"; // Standalone API
import { useSubscription } from "@/lib/subscription-provider";
import { useApp } from "@/lib/app-context";
import { PaywallModal } from "@/components/paywall-modal";
import { Stepper } from "@/components/ui/stepper";
import { PremiumBackground } from "@/components/ui/premium-background";
import { BackButton } from "@/components/ui/back-button";
import { Ionicons } from "@expo/vector-icons";

const DIETARY_OPTIONS = [
    { id: "vegetarian", label: "Vegetarian", icon: "leaf-outline" as const },
    { id: "vegan", label: "Vegan", icon: "nutrition-outline" as const },
    { id: "gluten_free", label: "Gluten-Free", icon: "close-circle-outline" as const },
    { id: "dairy_free", label: "Dairy-Free", icon: "water-outline" as const },
    { id: "halal", label: "Halal", icon: "moon-outline" as const }
];

const MEAL_STYLES = [
    { id: "batch", label: "Batch Cook", icon: "flame-outline" as const },
    { id: "quick", label: "15-Min Meals", icon: "timer-outline" as const },
    { id: "kids", label: "Kid Friendly", icon: "happy-outline" as const },
    { id: "healthy", label: "Healthy", icon: "heart-outline" as const }
];

export default function BudgetPlannerScreen() {
    const router = useRouter();
    const colors = useColors();
    const { isPremium } = useSubscription();
    const { state, incrementUsage } = useApp();
    const [showPaywall, setShowPaywall] = useState(false);
    const [loadingStep, setLoadingStep] = useState(0);

    const [isPending, setIsPending] = useState(false); // Manual loading state

    const loadingMessages = [
        "Analyzing your budget...",
        "Scanning Coles & Woolies prices...",
        "Finding batch-cooking recipes...",
        "Optimizing for leftovers...",
        "Finalizing your plan..."
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setLoadingStep((prev) => (prev + 1) % loadingMessages.length);
        }, 1500);
        return () => clearInterval(interval);
    }, []);

    const [budget, setBudget] = useState("150");
    const [familySize, setFamilySize] = useState(4);
    const [dietaryTags, setDietaryTags] = useState<string[]>([]);
    const [mealStyles, setMealStyles] = useState<string[]>([]);

    const toggleDietary = (id: string) => {
        setDietaryTags(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    };

    const toggleMealStyle = (id: string) => {
        setMealStyles(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    };

    const handleGenerate = () => {
        // Check free limit (1 free generation)
        const FREE_LIMIT = 1;
        if (!isPremium && state.usageCount >= FREE_LIMIT) {
            setShowPaywall(true);
            return;
        }

        const budgetNum = parseInt(budget);
        if (isNaN(budgetNum) || budgetNum < 10 || budgetNum > 1000) {
            Alert.alert("Invalid Budget", "Please enter a budget between $10 and $1000.");
            return;
        }

        doGenerate(budgetNum);
    };

    const doGenerate = async (budgetNum?: number) => {
        const finalBudget = budgetNum ?? parseInt(budget);

        setIsPending(true);
        try {
            const data = await API.food.generateBudgetPlan({
                budget: finalBudget,
                familySize,
                dietaryRestrictions: [...dietaryTags, ...mealStyles].join(", "),
            });

            console.log("[BudgetPlanner] Success! Data received:", JSON.stringify(data).slice(0, 200));
            if (!isPremium) {
                incrementUsage(); // Deduct free usage on success
            }
            // Inject budget into the response data for savings calculation
            const dataWithBudget = {
                ...data,
                budget: finalBudget
            };

            router.push({
                pathname: "/food/meal-plan-result",
                params: { plan: JSON.stringify(dataWithBudget) }
            } as any);
        } catch (error: any) {
            console.error("[BudgetPlanner] API Error:", error);
            Alert.alert("Error", error.message || "Failed to generate plan");
        } finally {
            setIsPending(false);
        }
    };

    return (
        <PremiumBackground variant="food">
            <ScreenContainer edges={["top", "left", "right"]} style={{ backgroundColor: 'transparent' }}>
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                    {/* Header Card */}
                    <View style={styles.header}>
                        <BackButton onPress={() => router.back()} style={{ marginBottom: 16 }} />

                        <Animated.View entering={FadeIn.duration(500)} style={styles.heroSection}>
                            <Image
                                source={require("@/assets/images/illustrations/icon-food.png")}
                                style={styles.heroIcon}
                                contentFit="contain"
                            />
                            <View style={styles.heroText}>
                                <Text style={[styles.heroTitle, { color: colors.foreground }]}>Budget Meal Planner</Text>
                                <Text style={[styles.heroSubtitle, { color: colors.muted }]}>
                                    Tell us your budget, we'll plan the week.
                                </Text>
                            </View>
                        </Animated.View>
                    </View>

                    {/* Form Cards */}
                    <View style={styles.formSection}>

                        {/* Section 1: The Basics (Grouped) */}
                        <Animated.View entering={FadeInUp.duration(500).delay(100)} style={[styles.card, { backgroundColor: '#FFF' }]}>
                            <View style={styles.cardHeader}>
                                <View style={[styles.iconBox, { backgroundColor: "#DCFCE7" }]}>
                                    <Ionicons name="wallet-outline" size={20} color="#166534" />
                                </View>
                                <Text style={styles.cardTitle}>The Basics</Text>
                            </View>

                            <View style={styles.inputRow}>
                                <View style={styles.inputWrapper}>
                                    <Text style={styles.inputLabel}>Weekly Budget</Text>
                                    <Stepper
                                        value={parseInt(budget)}
                                        min={50}
                                        max={1000}
                                        step={25}
                                        prefix="$"
                                        onChange={(v) => setBudget(v.toString())}
                                        size="default"
                                    />
                                </View>
                            </View>

                            <View style={styles.divider} />

                            <View style={styles.inputRow}>
                                <View style={styles.inputWrapper}>
                                    <Text style={styles.inputLabel}>Family Size</Text>
                                    <Stepper
                                        value={familySize}
                                        min={1}
                                        max={12}
                                        step={1}
                                        prefix="People: "
                                        onChange={setFamilySize}
                                        size="default"
                                    />
                                </View>
                            </View>
                        </Animated.View>

                        {/* Section 2: Dietary Preferences */}
                        <Animated.View entering={FadeInUp.duration(500).delay(200)} style={[styles.card, { backgroundColor: '#FFF' }]}>
                            <View style={styles.cardHeader}>
                                <View style={[styles.iconBox, { backgroundColor: "#FEF9C3" }]}>
                                    <Ionicons name="nutrition-outline" size={20} color="#854D0E" />
                                </View>
                                <Text style={styles.cardTitle}>Dietary Preferences</Text>
                            </View>

                            <View style={styles.chipGrid}>
                                {DIETARY_OPTIONS.map((opt) => {
                                    const isSelected = dietaryTags.includes(opt.id);
                                    return (
                                        <PressableScale
                                            key={opt.id}
                                            style={[
                                                styles.chip,
                                                isSelected ? styles.chipActive : styles.chipInactive,
                                            ]}
                                            onPress={() => toggleDietary(opt.id)}
                                        >
                                            <Ionicons name={opt.icon} size={16} color={isSelected ? '#166534' : '#6B7280'} />
                                            <Text style={[
                                                styles.chipLabel,
                                                isSelected ? styles.chipLabelActive : styles.chipLabelInactive
                                            ]}>
                                                {opt.label}
                                            </Text>
                                        </PressableScale>
                                    );
                                })}
                            </View>
                        </Animated.View>

                        {/* Section 3: Cooking Style */}
                        <Animated.View entering={FadeInUp.duration(500).delay(300)} style={[styles.card, { backgroundColor: '#FFF' }]}>
                            <View style={styles.cardHeader}>
                                <View style={[styles.iconBox, { backgroundColor: "#DBEAFE" }]}>
                                    <Ionicons name="restaurant-outline" size={20} color="#1E40AF" />
                                </View>
                                <Text style={styles.cardTitle}>Cooking Style</Text>
                            </View>

                            <View style={styles.chipGrid}>
                                {MEAL_STYLES.map((style) => {
                                    const isSelected = mealStyles.includes(style.id);
                                    return (
                                        <PressableScale
                                            key={style.id}
                                            style={[
                                                styles.chip,
                                                isSelected ? styles.chipActive : styles.chipInactive,
                                            ]}
                                            onPress={() => toggleMealStyle(style.id)}
                                        >
                                            <Ionicons name={style.icon} size={16} color={isSelected ? '#166534' : '#6B7280'} />
                                            <Text style={[
                                                styles.chipLabel,
                                                isSelected ? styles.chipLabelActive : styles.chipLabelInactive
                                            ]}>
                                                {style.label}
                                            </Text>
                                        </PressableScale>
                                    );
                                })}
                            </View>
                        </Animated.View>

                        {/* Generate Button */}
                        <Animated.View entering={FadeInUp.duration(500).delay(400)} style={styles.buttonContainer}>
                            <PressableScale
                                onPress={handleGenerate}
                                disabled={isPending}
                                style={[
                                    styles.generateButton,
                                    { backgroundColor: isPending ? colors.muted : '#166534' }
                                ]}
                            >
                                {isPending ? (
                                    <View style={styles.loadingContent}>
                                        <ActivityIndicator color="#fff" style={{ marginRight: 10 }} />
                                        <Animated.Text
                                            key={loadingStep}
                                            entering={FadeInUp.duration(300)}
                                            style={{ color: '#FFF', fontWeight: "600", fontSize: 16 }}
                                        >
                                            {loadingMessages[loadingStep]}
                                        </Animated.Text>
                                    </View>
                                ) : (
                                    <View style={styles.btnContent}>
                                        <Text style={styles.buttonText}>Generate Plan</Text>
                                        <Ionicons name="sparkles" size={18} color="#fff" />
                                        {!isPremium && (
                                            (state.usageCount || 0) < 1 ?
                                                <Text style={{ fontSize: 13, color: 'rgba(255,255,255,0.9)', fontWeight: '600', marginLeft: 4 }}>
                                                    ({1 - (state.usageCount || 0)} left)
                                                </Text>
                                                :
                                                <Ionicons name="lock-closed" size={16} color="rgba(255,255,255,0.8)" style={{ marginLeft: 4 }} />
                                        )}
                                    </View>
                                )}
                            </PressableScale>
                        </Animated.View>
                    </View>

                </ScrollView>

                <PaywallModal
                    visible={showPaywall}
                    onClose={() => setShowPaywall(false)}
                    featureToUnlock="AI Budget Meal Planner"
                    onProceed={() => doGenerate()}
                />
            </ScreenContainer>
        </PremiumBackground>
    );
}

const styles = StyleSheet.create({
    scrollContent: {
        paddingBottom: 40,
    },
    header: {
        paddingHorizontal: 24,
        paddingTop: 16,
        marginBottom: 20,
    },
    backButton: {
        marginBottom: 16,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFF',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    heroSection: {
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
    },
    heroIcon: {
        width: 56,
        height: 56,
    },
    heroText: {
        flex: 1,
    },
    heroTitle: {
        fontSize: 26,
        fontWeight: "800",
        marginBottom: 4,
        letterSpacing: -0.5,
    },
    heroSubtitle: {
        fontSize: 15,
        lineHeight: 22,
    },
    formSection: {
        paddingHorizontal: 24,
        gap: 20,
    },

    // Card Styles
    card: {
        borderRadius: 24,
        padding: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        gap: 12,
    },
    iconBox: {
        width: 36,
        height: 36,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: '#1F2937',
    },
    inputRow: {
        marginBottom: 4,
    },
    inputWrapper: {
        width: '100%',
        alignItems: 'center',
        gap: 12,
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: "600",
        color: '#6B7280',
        marginBottom: 4,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    divider: {
        height: 1,
        backgroundColor: '#F3F4F6',
        marginVertical: 16,
    },

    // Chip Styles
    chipGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    chip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 14,
        borderRadius: 16,
        borderWidth: 1,
        gap: 8,
    },
    chipActive: {
        backgroundColor: '#DCFCE7', // Soft green bg
        borderColor: '#166534',
    },
    chipInactive: {
        backgroundColor: '#F9FAFB',
        borderColor: '#E5E7EB',
    },
    chipIcon: {
        fontSize: 16,
    },
    chipLabel: {
        fontSize: 14,
        fontWeight: "600",
    },
    chipLabelActive: {
        color: '#166534',
    },
    chipLabelInactive: {
        color: '#4B5563',
    },

    buttonContainer: {
        marginTop: 12,
    },
    generateButton: {
        width: '100%',
        paddingVertical: 18,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: "#166534",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
        elevation: 6,
    },
    btnContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: "700",
        letterSpacing: 0.5,
    },
    lockIcon: {
        fontSize: 16,
    },
    loadingContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
});
