import { useState } from "react";
import { View, StyleSheet, ScrollView, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeInUp, FadeInDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { GradientButton } from "@/components/ui/gradient-button";
import { useMission } from "@/lib/mission-context";
import { BackButton } from "@/components/ui/back-button";

const BILL_CATEGORIES = [
    { id: "electricity", label: "Electricity", icon: "flash-outline", color: "#F59E0B" },
    { id: "gas", label: "Gas", icon: "flame-outline", color: "#EF4444" },
    { id: "internet", label: "Internet", icon: "wifi-outline", color: "#3B82F6" },
    { id: "phone", label: "Phone", icon: "phone-portrait-outline", color: "#8B5CF6" },
    { id: "insurance", label: "Insurance", icon: "shield-checkmark-outline", color: "#10B981" },
    { id: "streaming", label: "Streaming", icon: "tv-outline", color: "#EC4899" },
];

const HOME_TYPES = [
    { id: "apartment", label: "Apartment", icon: "business-outline" },
    { id: "house", label: "House", icon: "home-outline" },
    { id: "townhouse", label: "Townhouse", icon: "grid-outline" },
];

export default function BillsInputScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { startMission, updateMissionData } = useMission();

    const [monthlyBills, setMonthlyBills] = useState(400);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [homeType, setHomeType] = useState<string | null>(null);

    const isValid = selectedCategories.length > 0 && homeType;

    const toggleCategory = (id: string) => {
        setSelectedCategories((prev) =>
            prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
        );
    };

    const handleContinue = () => {
        startMission("bills");
        updateMissionData({ monthlyBills, categories: selectedCategories, homeType });
        router.push("/home-bills/bills-analysis");
    };

    const adjustBills = (delta: number) => {
        setMonthlyBills(prev => Math.max(50, Math.min(2000, prev + delta)));
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#F5F0F5', '#fff']}
                style={StyleSheet.absoluteFillObject}
            />

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Premium Hero */}
                <View style={styles.heroContainer}>
                    <LinearGradient
                        colors={['#A68BA8', '#8B6B8E']}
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
                                <Ionicons name="bulb-outline" size={40} color="#fff" />
                            </View>
                            <Text style={styles.heroTitle}>Cut Your Bills</Text>
                            <Text style={styles.heroSubtitle}>Find savings in your monthly expenses</Text>
                        </Animated.View>
                    </View>
                </View>

                {/* Monthly Bills Stepper */}
                <Animated.View entering={FadeInUp.duration(400).delay(300)} style={styles.section}>
                    <Text style={styles.sectionTitle}>Current Monthly Bills</Text>
                    <Text style={styles.sectionHint}>Approximate total</Text>

                    <View style={styles.stepperCard}>
                        <TouchableOpacity
                            style={styles.stepperButton}
                            onPress={() => adjustBills(-50)}
                            activeOpacity={0.7}
                        >
                            <Ionicons name="remove" size={28} color="#A68BA8" />
                        </TouchableOpacity>

                        <View style={styles.stepperValueContainer}>
                            <Text style={styles.stepperValue}>${monthlyBills}</Text>
                            <Text style={styles.stepperUnit}>/month</Text>
                        </View>

                        <TouchableOpacity
                            style={styles.stepperButton}
                            onPress={() => adjustBills(50)}
                            activeOpacity={0.7}
                        >
                            <Ionicons name="add" size={28} color="#A68BA8" />
                        </TouchableOpacity>
                    </View>
                </Animated.View>

                {/* Bill Categories */}
                <Animated.View entering={FadeInUp.duration(400).delay(400)} style={styles.section}>
                    <Text style={styles.sectionTitle}>Which bills do you have?</Text>
                    <Text style={styles.sectionHint}>Select all that apply</Text>

                    <View style={styles.categoriesGrid}>
                        {BILL_CATEGORIES.map((cat, index) => {
                            const isSelected = selectedCategories.includes(cat.id);
                            return (
                                <TouchableOpacity
                                    key={cat.id}
                                    style={[
                                        styles.categoryCard,
                                        isSelected && styles.categoryCardSelected
                                    ]}
                                    onPress={() => toggleCategory(cat.id)}
                                    activeOpacity={0.8}
                                >
                                    <View style={[styles.categoryIcon, { backgroundColor: cat.color + '15' }]}>
                                        <Ionicons name={cat.icon as any} size={24} color={cat.color} />
                                    </View>
                                    <Text style={[styles.categoryLabel, isSelected && styles.categoryLabelSelected]}>
                                        {cat.label}
                                    </Text>
                                    {isSelected && (
                                        <View style={styles.checkBadge}>
                                            <Ionicons name="checkmark" size={12} color="#fff" />
                                        </View>
                                    )}
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </Animated.View>

                {/* Home Type */}
                <Animated.View entering={FadeInUp.duration(400).delay(500)} style={styles.section}>
                    <Text style={styles.sectionTitle}>Home Type</Text>

                    <View style={styles.homeTypeRow}>
                        {HOME_TYPES.map((type) => {
                            const isSelected = homeType === type.id;
                            return (
                                <TouchableOpacity
                                    key={type.id}
                                    onPress={() => setHomeType(type.id)}
                                    activeOpacity={0.75}
                                    style={[
                                        styles.homeTypeCard,
                                        isSelected && styles.homeTypeCardSelected
                                    ]}
                                >
                                    <Ionicons
                                        name={type.icon as any}
                                        size={28}
                                        color={isSelected ? '#A68BA8' : '#64748B'}
                                    />
                                    <Text style={[
                                        styles.homeTypeLabel,
                                        isSelected && styles.homeTypeLabelSelected
                                    ]}>
                                        {type.label}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </Animated.View>

                {/* Summary Preview */}
                {selectedCategories.length > 0 && (
                    <Animated.View entering={FadeInUp.duration(300)} style={styles.section}>
                        <View style={styles.summaryCard}>
                            <View style={styles.summaryRow}>
                                <Text style={styles.summaryLabel}>Selected bills</Text>
                                <Text style={styles.summaryValue}>{selectedCategories.length} categories</Text>
                            </View>
                            <View style={styles.summaryRow}>
                                <Text style={styles.summaryLabel}>Estimated savings</Text>
                                <Text style={styles.summaryHighlight}>Up to ${Math.round(monthlyBills * 0.15)}/mo</Text>
                            </View>
                        </View>
                    </Animated.View>
                )}

                {/* CTA */}
                <Animated.View entering={FadeInDown.duration(400).delay(600)} style={styles.ctaSection}>
                    <GradientButton
                        label="Analyze My Bills"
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

    section: { paddingHorizontal: 24, marginBottom: 24 },
    sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1E293B', marginBottom: 4 },
    sectionHint: { fontSize: 13, color: '#64748B', marginBottom: 16 },

    // Stepper
    stepperCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    stepperButton: {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
    },
    stepperValueContainer: {
        flex: 1,
        alignItems: 'center',
    },
    stepperValue: {
        fontSize: 42,
        fontWeight: '800',
        color: '#1E293B',
        letterSpacing: -1,
    },
    stepperUnit: {
        fontSize: 13,
        color: '#64748B',
        marginTop: -4,
    },

    // Categories
    categoriesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    categoryCard: {
        width: '48%',
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#E2E8F0',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 4,
        elevation: 1,
    },
    categoryCardSelected: {
        borderColor: '#A68BA8',
        backgroundColor: '#F5F0F5',
    },
    categoryIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    categoryLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#334155',
    },
    categoryLabelSelected: {
        color: '#A68BA8',
        fontWeight: '700',
    },
    checkBadge: {
        position: 'absolute',
        top: 10,
        right: 10,
        backgroundColor: '#A68BA8',
        borderRadius: 10,
        width: 20,
        height: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },

    // Home Type
    homeTypeRow: {
        flexDirection: 'row',
        gap: 12,
    },
    homeTypeCard: {
        flex: 1,
        backgroundColor: '#fff',
        borderWidth: 2,
        borderColor: '#E2E8F0',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
    },
    homeTypeCardSelected: {
        backgroundColor: '#F5F0F5',
        borderColor: '#A68BA8',
    },
    homeTypeLabel: {
        fontSize: 13,
        fontWeight: '600',
        color: '#64748B',
        marginTop: 8,
    },
    homeTypeLabelSelected: {
        color: '#4A8290',
        fontWeight: '700',
    },

    // Summary
    summaryCard: {
        backgroundColor: '#EEF6FF',
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: '#DBEAFE',
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 6,
    },
    summaryLabel: {
        fontSize: 14,
        color: '#64748B',
    },
    summaryValue: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1E293B',
    },
    summaryHighlight: {
        fontSize: 14,
        fontWeight: '700',
        color: '#22C55E',
    },

    ctaSection: { paddingHorizontal: 24, marginTop: 8 },
});
