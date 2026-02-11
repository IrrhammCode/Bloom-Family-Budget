import { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeInUp } from "react-native-reanimated";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useMission } from "@/lib/mission-context";
import { Ionicons } from "@expo/vector-icons";
import { useColors } from "@/hooks/use-colors";
import { LinearGradient } from "expo-linear-gradient";
import { GradientButton } from "@/components/ui/gradient-button";
import { BackButton } from "@/components/ui/back-button";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const RENO_ITEMS = [
    { id: "paint", label: "Paint", image: require("../../assets/images/reno-items/paint.png") },
    { id: "taps", label: "Taps & Fix.", image: require("../../assets/images/reno-items/taps.png") },
    { id: "lighting", label: "Lighting", image: require("../../assets/images/reno-items/lighting.png") },
    { id: "flooring", label: "Flooring", image: require("../../assets/images/reno-items/flooring.png") },
    { id: "tools", label: "Tools", image: require("../../assets/images/reno-items/tools.png") },
    { id: "garden", label: "Garden", image: require("../../assets/images/reno-items/garden.png") },
];

const BUDGETS = [
    { id: "low", label: "Under $100", range: "Quick fix", value: 100 },
    { id: "medium", label: "$100 - $500", range: "Solid upgrade", value: 300 },
    { id: "high", label: "$500 - $2,000", range: "Bigger project", value: 1000 },
    { id: "ultra", label: "$2,000+", range: "Full Reno", value: 3000 },
];

const QUALITIES = [
    { id: "standard", label: "Standard", icon: "construct-outline", desc: "Good value, does the job" },
    { id: "premium", label: "Premium", icon: "diamond-outline", desc: "High-end finish & durability" },
];

export default function RenoInputScreen() {
    const router = useRouter();
    const colors = useColors();
    const insets = useSafeAreaInsets();
    const { startMission } = useMission();

    const [selectedItem, setSelectedItem] = useState<string | null>(null);
    const [selectedBudget, setSelectedBudget] = useState<string | null>(null);
    const [selectedQuality, setSelectedQuality] = useState<string | null>(null);

    const isValid = selectedItem && selectedBudget && selectedQuality;
    const selectedBudgetData = BUDGETS.find(b => b.id === selectedBudget);
    const selectedItemData = RENO_ITEMS.find(i => i.id === selectedItem);

    const handleContinue = () => {
        if (!selectedItemData) return;

        startMission("reno", {
            room: "general", // Deprecated but kept for schema compatibility
            itemCategory: selectedItemData.label, // New field
            budget: selectedBudgetData?.value || 300,
            skillLevel: "intermediate",
            goal: selectedQuality === 'premium' ? "Premium Upgrade" : "Standard Refresh",
            propertyType: "home"
        });
        router.push("/home-bills/reno-plan");
    };

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <LinearGradient
                colors={['#F8FAFC', '#F1F5F9', '#E2E8F0']}
                style={StyleSheet.absoluteFillObject}
            />

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + 12 }]}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <View style={styles.header}>
                    <BackButton onPress={() => router.back()} />
                    <View style={styles.headerCenter}>
                        <Text style={[styles.headerTitle, { color: "#1E293B" }]}>Shop Materials</Text>
                    </View>
                    <View style={{ width: 44 }} />
                </View>

                {/* Item Selection (2 Columns) */}
                <Animated.View entering={FadeInUp.duration(400).delay(100)} style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: "#334155" }]}>What do you need?</Text>
                    <View style={styles.gridContainer}>
                        {RENO_ITEMS.map((item, idx) => {
                            const isSelected = selectedItem === item.id;
                            return (
                                <Animated.View key={item.id} entering={FadeInUp.duration(300).delay(150 + idx * 50)} style={styles.gridItem}>
                                    <TouchableOpacity
                                        style={[
                                            styles.cardBase,
                                            { height: 160 },
                                            isSelected && styles.cardSelected
                                        ]}
                                        onPress={() => setSelectedItem(item.id)}
                                        activeOpacity={0.8}
                                    >
                                        <View style={styles.imageContainer}>
                                            <Image
                                                source={item.image}
                                                style={styles.itemImage}
                                                contentFit="contain"
                                                transition={200}
                                            />
                                        </View>
                                        <Text style={styles.cardLabel}>{item.label}</Text>

                                        {isSelected && (
                                            <View style={styles.checkBadge}>
                                                <Ionicons name="checkmark" size={12} color="#fff" />
                                            </View>
                                        )}
                                    </TouchableOpacity>
                                </Animated.View>
                            );
                        })}
                    </View>
                </Animated.View>

                {/* Quality Selection (2 Columns) */}
                <Animated.View entering={FadeInUp.duration(400).delay(200)} style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: "#334155" }]}>Desired Quality</Text>
                    <View style={styles.gridContainer}>
                        {QUALITIES.map((q) => {
                            const isSelected = selectedQuality === q.id;
                            return (
                                <TouchableOpacity
                                    key={q.id}
                                    style={[
                                        styles.cardBase,
                                        styles.gridItem,
                                        { padding: 16, alignItems: 'flex-start', justifyContent: 'flex-start' },
                                        isSelected && styles.cardSelected
                                    ]}
                                    onPress={() => setSelectedQuality(q.id)}
                                    activeOpacity={0.8}
                                >
                                    <View style={[styles.iconCircle, isSelected && { backgroundColor: '#4A8290' }]}>
                                        <Ionicons
                                            name={q.icon as any}
                                            size={20}
                                            color={isSelected ? "#FFF" : "#64748B"}
                                        />
                                    </View>
                                    <Text style={[
                                        styles.cardTitle,
                                        { marginTop: 12 },
                                        isSelected && { color: "#0F172A" }
                                    ]}>
                                        {q.label}
                                    </Text>
                                    <Text style={styles.cardDesc}>{q.desc}</Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </Animated.View>

                {/* Budget Selection (2 Columns) */}
                <Animated.View entering={FadeInUp.duration(400).delay(300)} style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: "#334155" }]}>Target Price</Text>
                    <View style={styles.gridContainer}>
                        {BUDGETS.map((budget) => {
                            const isSelected = selectedBudget === budget.id;
                            return (
                                <TouchableOpacity
                                    key={budget.id}
                                    style={[
                                        styles.cardBase,
                                        styles.gridItem,
                                        { padding: 16, alignItems: 'flex-start', justifyContent: 'center' },
                                        isSelected && styles.cardSelected
                                    ]}
                                    onPress={() => setSelectedBudget(budget.id)}
                                    activeOpacity={0.8}
                                >
                                    <Text style={[
                                        styles.cardTitle,
                                        isSelected && { color: "#4A8290" }
                                    ]}>
                                        {budget.label}
                                    </Text>
                                    <Text style={[styles.cardDesc, { marginTop: 4 }]}>
                                        {budget.range}
                                    </Text>
                                    {isSelected && (
                                        <View style={styles.budgetCheck}>
                                            <Ionicons name="checkmark-circle" size={20} color="#4A8290" />
                                        </View>
                                    )}
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </Animated.View>

                {/* CTA */}
                <Animated.View entering={FadeInUp.duration(400).delay(400)} style={styles.ctaSection}>
                    <GradientButton
                        label="Find Best Prices"
                        onPress={handleContinue}
                        disabled={!isValid}
                        variant="reno"
                    />
                    <Text style={[styles.ctaHint, { color: "#94A3B8" }]}>
                        We'll search for the best market deals for you
                    </Text>
                </Animated.View>

            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollView: { flex: 1 },
    scrollContent: { paddingBottom: 40 },

    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        marginBottom: 16,
    },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    headerCenter: { alignItems: "center" },
    headerTitle: {
        fontSize: 18,
        fontWeight: "700",
        fontFamily: "PlusJakartaSans_700Bold",
    },

    section: {
        paddingHorizontal: 20,
        marginBottom: 32,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: "700",
        marginBottom: 16,
        marginLeft: 4,
        fontFamily: "PlusJakartaSans_700Bold",
    },

    // Grid System
    gridContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 12,
    },
    gridItem: {
        width: (SCREEN_WIDTH - 52) / 2, // Consistent 2-column width
    },

    // Shared Card Styles
    cardBase: {
        backgroundColor: "#FFFFFF",
        borderRadius: 20,
        padding: 10,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: "transparent",
        shadowColor: "#64748B",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.04,
        shadowRadius: 10,
        elevation: 2,
    },
    cardSelected: {
        borderColor: "#4A8290",
        backgroundColor: "#F0FDFA",
        shadowOpacity: 0.08,
        borderWidth: 2,
    },

    // Type Specifics
    imageContainer: {
        width: 90,
        height: 90,
        marginBottom: 12,
    },
    itemImage: {
        flex: 1,
        width: '100%',
        height: '100%',
    },
    cardLabel: {
        fontSize: 14,
        fontWeight: "600",
        textAlign: "center",
        color: "#334155",
        fontFamily: "PlusJakartaSans_600SemiBold",
    },
    cardTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: "#334155",
        fontFamily: "PlusJakartaSans_700Bold",
    },
    cardDesc: {
        fontSize: 13,
        color: '#64748B',
        lineHeight: 18,
        fontFamily: "PlusJakartaSans_500Medium",
    },

    // Accessories
    checkBadge: {
        position: "absolute",
        top: 10,
        right: 10,
        backgroundColor: "#4A8290",
        width: 20,
        height: 20,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
    },
    budgetCheck: {
        position: "absolute",
        top: 12,
        right: 12,
    },
    iconCircle: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: "#F1F5F9",
        alignItems: "center",
        justifyContent: "center",
    },

    ctaSection: {
        paddingHorizontal: 20,
        marginTop: 12,
        marginBottom: 40,
    },
    ctaHint: {
        fontSize: 13,
        textAlign: "center",
        marginTop: 12,
        fontFamily: "PlusJakartaSans_500Medium",
    },
});
