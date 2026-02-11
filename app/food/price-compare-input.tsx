import { useState } from "react";
import { Text, View, StyleSheet, ScrollView, TextInput, Alert, ActivityIndicator, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeInUp, FadeIn } from "react-native-reanimated";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";
import { PremiumBackground } from "@/components/ui/premium-background";
import { useSubscription } from "@/lib/subscription-provider";
import { PaywallModal } from "@/components/paywall-modal";
import { API } from "@/lib/api"; // Standalone API
import { PressableScale } from "@/components/ui/pressable-scale";
import { Image } from "expo-image";
import { BackButton } from "@/components/ui/back-button";

const EXAMPLE_LIST = `Chicken breast 1kg
Milk 2L
Eggs 12 pack
Bread loaf
Bananas 1kg
Tomatoes 500g
Cheese block
Rice 2kg`;

export default function PriceCompareInputScreen() {
    const router = useRouter();
    const colors = useColors();
    const { isPremium } = useSubscription();
    const [showPaywall, setShowPaywall] = useState(false);
    const [groceryList, setGroceryList] = useState("");
    const [currentBudget, setCurrentBudget] = useState("");
    const [isPending, setIsPending] = useState(false);

    const handleFillExample = () => {
        setGroceryList(EXAMPLE_LIST);
        setCurrentBudget("85");
    };

    const handleAnalyze = () => {
        if (!groceryList.trim()) {
            Alert.alert("Empty List", "Please enter your grocery items.");
            return;
        }

        doAnalyze();
    };

    const doAnalyze = async () => {
        setIsPending(true);
        try {
            const data = await API.food.findCheaperAlternatives({
                items: groceryList,
            });

            router.push({
                pathname: "/food/price-compare-result",
                params: { result: JSON.stringify(data) }
            } as any);
        } catch (error: any) {
            Alert.alert("Error", error.message || "Failed to analyze prices");
        } finally {
            setIsPending(false);
        }
    };

    return (
        <PremiumBackground variant="food">
            <ScreenContainer edges={["top", "left", "right"]} style={{ backgroundColor: 'transparent' }}>
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                    {/* Header Card */}
                    {/* Header Card */}
                    <View style={styles.header}>
                        <BackButton onPress={() => router.back()} />

                        <Animated.View entering={FadeIn.duration(500)} style={styles.heroSection}>
                            <View style={styles.heroIconContainer}>
                                <Ionicons name="pricetags" size={32} color="#92400E" />
                            </View>
                            <View style={styles.heroText}>
                                <Text style={[styles.heroTitle, { color: colors.foreground }]}>Find Savings</Text>
                                <Text style={[styles.heroSubtitle, { color: colors.muted }]}>
                                    Compare supermarket prices.
                                </Text>
                            </View>
                        </Animated.View>
                    </View>

                    {/* Content */}
                    <View style={styles.contentSection}>

                        {/* Note Input Card */}
                        <Animated.View entering={FadeInUp.duration(500).delay(100)} style={styles.paperCard}>
                            <View style={styles.paperHeader}>
                                <Text style={styles.paperTitle}>MY GROCERY LIST</Text>
                                <TouchableOpacity onPress={handleFillExample}>
                                    <Text style={styles.fillExampleText}>Fill Example</Text>
                                </TouchableOpacity>
                            </View>

                            <TextInput
                                style={[styles.textArea, { color: colors.foreground }]}
                                placeholder="e.g. 2kg Apples&#10;1L Milk&#10;Whole Chicken"
                                placeholderTextColor="#A1A1AA"
                                value={groceryList}
                                onChangeText={setGroceryList}
                                multiline
                                numberOfLines={10}
                                textAlignVertical="top"
                            />

                            {/* Decorative Lines for 'Paper' feel */}
                            <View style={styles.paperLines}>
                                {[...Array(6)].map((_, i) => (
                                    <View key={i} style={styles.line} />
                                ))}
                            </View>
                        </Animated.View>

                        {/* Tip Banner */}
                        <Animated.View entering={FadeInUp.duration(500).delay(200)}>
                            <View style={styles.tipBox}>
                                <Ionicons name="bulb-outline" size={18} color="#D97706" />
                                <Text style={styles.tipText}>
                                    Pro Tip: Include brands or sizes (e.g., "Cadbury 200g") for better results.
                                </Text>
                            </View>
                        </Animated.View>

                        {/* Budget Section */}
                        <Animated.View entering={FadeInUp.duration(500).delay(300)} style={[styles.card, { backgroundColor: '#FFF' }]}>
                            <View style={styles.cardHeader}>
                                <View style={[styles.iconBox, { backgroundColor: "#DCFCE7" }]}>
                                    <Ionicons name="wallet-outline" size={20} color="#166534" />
                                </View>
                                <Text style={styles.cardTitle}>Current Spend (Optional)</Text>
                            </View>

                            <View style={styles.budgetInputContainer}>
                                <Text style={styles.currencyPrefix}>$</Text>
                                <TextInput
                                    style={[styles.budgetInput, { color: colors.foreground }]}
                                    placeholder="0"
                                    placeholderTextColor="#D1D5DB"
                                    value={currentBudget}
                                    onChangeText={setCurrentBudget}
                                    keyboardType="numeric"
                                />
                            </View>
                        </Animated.View>

                        {/* Action Button */}
                        <Animated.View entering={FadeInUp.duration(500).delay(400)} style={styles.actionContainer}>
                            <PressableScale
                                onPress={handleAnalyze}
                                disabled={isPending || !groceryList.trim()}
                                style={[
                                    styles.analyzeButton,
                                    { backgroundColor: !groceryList.trim() ? colors.muted : '#C49872' }
                                ]}
                            >
                                {isPending ? (
                                    <ActivityIndicator color="#FFF" />
                                ) : (
                                    <>
                                        <Text style={styles.buttonText}>Find Cheaper Options</Text>
                                        <Ionicons name="arrow-forward" size={20} color="#FFF" />
                                    </>
                                )}
                            </PressableScale>
                        </Animated.View>

                    </View>

                </ScrollView>

                <PaywallModal
                    visible={showPaywall}
                    onClose={() => setShowPaywall(false)}
                    featureToUnlock="Price Comparison"
                    onProceed={() => doAnalyze()}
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
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#FFF',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    heroSection: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    heroIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 16,
        backgroundColor: '#FFF',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    heroText: {
        flex: 1,
    },
    heroTitle: {
        fontSize: 20,
        fontWeight: "800",
        letterSpacing: -0.5,
    },
    heroSubtitle: {
        fontSize: 13,
    },
    contentSection: {
        paddingHorizontal: 24,
        gap: 20,
    },

    // Paper Card Style
    paperCard: {
        backgroundColor: '#FFFCF5',
        borderRadius: 20,
        padding: 24,
        minHeight: 240,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 3,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.02)',
        position: 'relative',
        overflow: 'hidden',
    },
    paperHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
        zIndex: 10,
    },
    paperTitle: {
        fontSize: 12,
        fontWeight: "700",
        color: '#9CA3AF',
        letterSpacing: 1,
    },
    fillExampleText: {
        fontSize: 12,
        fontWeight: "600",
        color: '#D97706',
    },
    textArea: {
        fontSize: 16,
        lineHeight: 28, // Taller line height for 'lined paper' feel
        fontFamily: "System",
        minHeight: 180,
        zIndex: 10,
    },
    paperLines: {
        position: 'absolute',
        top: 60, // Start after header
        left: 0,
        right: 0,
        bottom: 24,
        justifyContent: 'flex-start',
        gap: 28, // Matches lineHeight
        zIndex: 0,
        paddingHorizontal: 24,
    },
    line: {
        height: 1,
        backgroundColor: '#E5E7EB',
        width: '100%',
    },

    // Tip
    tipBox: {
        flexDirection: 'row',
        gap: 12,
        backgroundColor: 'rgba(255,255,255,0.6)',
        padding: 12,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(217, 119, 6, 0.1)',
        alignItems: 'center',
    },
    tipText: {
        flex: 1,
        fontSize: 13,
        color: '#78350F',
        lineHeight: 18,
    },

    // Budget Card
    card: {
        padding: 20,
        borderRadius: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
        gap: 12,
    },
    iconBox: {
        width: 32,
        height: 32,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: "700",
        color: '#1F2937',
    },
    budgetInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F9FAFB',
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    currencyPrefix: {
        fontSize: 20,
        fontWeight: "600",
        color: '#9CA3AF',
        marginRight: 8,
    },
    budgetInput: {
        flex: 1,
        fontSize: 20,
        fontWeight: "700",
    },

    actionContainer: {
        marginTop: 8,
    },
    analyzeButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        borderRadius: 20,
        gap: 12,
        shadowColor: "#C49872",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.25,
        shadowRadius: 16,
        elevation: 6,
    },
    buttonText: {
        fontSize: 18,
        fontWeight: "700",
        color: '#FFF',
    },
});
