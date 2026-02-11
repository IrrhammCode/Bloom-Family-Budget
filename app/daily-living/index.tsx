import { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, TextInput, KeyboardAvoidingView, Platform, Keyboard, Image } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { PremiumBackground } from "@/components/ui/premium-background";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInUp } from "react-native-reanimated";
import { PressableScale } from "@/components/ui/pressable-scale";
import { BudgetRing } from "@/components/ui/budget-ring";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import { useFinancial } from "@/lib/financial-context";

export default function DailyLivingScreen() {
    const router = useRouter();
    const colors = useColors();
    const { state, deductFunds, setDailyLimit } = useFinancial(); // Hook
    const dailyBudget = state.profile.dailySpendingLimit || 50;

    // Typing for Expense
    interface Expense {
        id: number;
        title: string;
        amount: number;
        icon: string;
        time: string;
    }

    // State for Expenses
    const [expenses, setExpenses] = useState<Expense[]>([]);

    // Derived State
    const spent = expenses.reduce((acc, curr) => acc + curr.amount, 0);
    const remaining = dailyBudget - spent;
    const percentUsed = (spent / dailyBudget) * 100;
    const projectedSavings = remaining * 365;
    const investmentValue = projectedSavings * 1.6;

    // Add Expense Modal State
    const [isModalVisible, setModalVisible] = useState(false);
    const [newTitle, setNewTitle] = useState("");
    const [newAmount, setNewAmount] = useState("");

    // Edit Limit Modal State
    const [isLimitModalVisible, setLimitModalVisible] = useState(false);
    const [newLimit, setNewLimit] = useState(dailyBudget.toString());

    const { deductFunds: _ } = useFinancial(); // Already pulled above
    // Remove duplicate hook, keep line for clarity

    const handleAddExpense = () => {
        if (!newTitle || !newAmount) return;

        const amount = parseFloat(newAmount);
        if (isNaN(amount) || amount <= 0) return;

        const newExpense = {
            id: Date.now(),
            title: newTitle,
            amount: amount,
            icon: "cart", // Default icon
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setExpenses([newExpense, ...expenses]);
        deductFunds(amount, 'daily', newTitle); // Deduct from wallet

        setNewTitle("");
        setNewAmount("");
        setModalVisible(false);
        Keyboard.dismiss();
    };

    return (
        <PremiumBackground variant="daily">
            <ScreenContainer edges={["bottom", "left", "right"]} style={styles.transparent}>

                <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

                    {/* Hero Section - Now inside ScrollView */}
                    <Animated.View entering={FadeInUp.duration(600)} style={styles.heroSection}>
                        <Image
                            source={require("../../assets/images/daily/hero-banner.png")}
                            style={styles.heroBanner}
                            resizeMode="cover"
                        />
                        <LinearGradient
                            colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.1)', 'rgba(0,0,0,0.4)', 'rgba(0,0,0,0.7)']}
                            style={styles.heroOverlay}
                        >
                            {/* Header with Back Button */}
                            <View style={styles.header}>
                                <TouchableOpacity onPress={() => router.back()} style={[styles.backButton, { backgroundColor: "rgba(255,255,255,0.2)" }]}>
                                    <Ionicons name="arrow-back" size={22} color="#fff" />
                                </TouchableOpacity>
                            </View>

                            <View style={styles.heroContent}>
                                <Text style={styles.heroTitle}>Daily Balance ⚖️</Text>
                                <Text style={styles.heroSubtitle}>
                                    Keep costs low, grow your wealth.
                                </Text>
                            </View>
                        </LinearGradient>
                    </Animated.View>

                    {/* Content Wrapper */}
                    <View style={{ paddingHorizontal: 20 }}>

                        {/* Mission Control - Budget Ring */}
                        <Animated.View entering={FadeInUp.duration(600)} style={styles.ringSection}>
                            <View style={[styles.ringCard, { backgroundColor: colors.surface }]}>
                                <View style={styles.ringHeader}>
                                    <Text style={styles.ringTitle}>Today's Target</Text>
                                    <View style={[styles.badge, { backgroundColor: remaining > 0 ? '#DCFCE7' : '#FEE2E2' }]}>
                                        <Text style={[styles.badgeText, { color: remaining > 0 ? '#166534' : '#991B1B' }]}>
                                            {remaining > 0 ? "ON TRACK" : "OVER BUDGET"}
                                        </Text>
                                    </View>
                                </View>

                                <View style={styles.ringContainer}>
                                    <BudgetRing
                                        percentage={Math.min(100, percentUsed)}
                                        size={180}
                                        remainingAmount={remaining}
                                        label={remaining >= 0 ? "Left Today" : "Over Spent"}
                                        colors={remaining >= 0 ? ['#6B8E78', '#4E6B54'] : ['#EF4444', '#B91C1C']}
                                    />
                                </View>

                                <TouchableOpacity onPress={() => { setNewLimit(dailyBudget.toString()); setLimitModalVisible(true); }}>
                                    <Text style={styles.ringSubtitle}>
                                        spending limit: ${dailyBudget.toFixed(0)} ✏️
                                    </Text>
                                </TouchableOpacity>
                            </View>
                        </Animated.View>

                        {/* Impact Card - The Innovation */}
                        {remaining > 0 && (
                            <Animated.View entering={FadeInUp.duration(600).delay(100)}>
                                <LinearGradient
                                    colors={['#4E6B54', '#3A4F3F']}
                                    style={styles.impactCard}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                >
                                    <View style={styles.impactContent}>
                                        <View style={styles.impactIcon}>
                                            <Ionicons name="rocket" size={24} color="#FFF" />
                                        </View>
                                        <View style={{ flex: 1 }}>
                                            <Text style={styles.impactTitle}>Keep it up!</Text>
                                            <Text style={styles.impactDesc}>
                                                Save <Text style={{ fontWeight: '700' }}>${remaining.toFixed(0)}</Text> today = <Text style={{ fontWeight: '700' }}>${investmentValue.toLocaleString()}</Text> in your portfolio over 10 years.
                                            </Text>
                                        </View>
                                    </View>
                                </LinearGradient>
                            </Animated.View>
                        )}

                        {/* AI Strategy Button */}
                        <Animated.View entering={FadeInUp.duration(600).delay(150)} style={{ marginBottom: 20 }}>
                            <PressableScale
                                onPress={() => router.push("/daily-living/daily-plan")}
                                style={[styles.actionBtn, { padding: 0, width: '100%', flex: 0, overflow: 'hidden', backgroundColor: 'transparent', borderBottomWidth: 0 }]}
                            >
                                <LinearGradient
                                    colors={['#8B5CF6', '#6D28D9']} // AI Purple Gradient
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    style={{
                                        flexDirection: 'row',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        paddingVertical: 16,
                                        width: '100%',
                                        gap: 8
                                    }}
                                >
                                    <Ionicons name="sparkles" size={20} color="#FFF" />
                                    <Text style={[styles.actionLabel, { color: '#FFF' }]}>Get AI Daily Strategy</Text>
                                </LinearGradient>
                            </PressableScale>
                        </Animated.View>

                        {/* Quick Actions */}
                        <Animated.View entering={FadeInUp.duration(600).delay(200)} style={styles.actionGrid}>
                            <PressableScale style={[styles.actionBtn, { backgroundColor: colors.surface }]}>
                                <Ionicons name="scan-outline" size={24} color={colors.primary} />
                                <Text style={[styles.actionLabel, { color: colors.foreground }]}>Scan Receipt</Text>
                            </PressableScale>
                            <PressableScale
                                onPress={() => setModalVisible(true)}
                                style={[styles.actionBtn, { backgroundColor: colors.primary }]}
                            >
                                <Ionicons name="add" size={24} color="#FFF" />
                                <Text style={[styles.actionLabel, { color: '#FFF' }]}>Add Expense</Text>
                            </PressableScale>
                        </Animated.View>

                        {/* Recent List */}
                        <Animated.View entering={FadeInUp.duration(600).delay(300)} style={styles.historySection}>
                            <View style={styles.sectionHeader}>
                                <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Today's Spending</Text>
                                <Text style={[styles.sectionLink, { color: colors.primary }]}>View All</Text>
                            </View>

                            {expenses.length === 0 ? (
                                <Text style={{ color: colors.muted }}>(No expenses yet - Good job!)</Text>
                            ) : (
                                expenses.map((expense) => (
                                    <View
                                        key={expense.id}
                                        style={[styles.expenseItem, { backgroundColor: colors.surface, borderColor: colors.border }]}
                                    >
                                        <View style={[styles.expenseIcon, { backgroundColor: colors.background }]}>
                                            <Ionicons name={expense.icon as any} size={20} color={colors.muted} />
                                        </View>
                                        <View style={{ flex: 1 }}>
                                            <Text style={[styles.expenseTitle, { color: colors.foreground }]}>{expense.title}</Text>
                                            <Text style={[styles.expenseTime, { color: colors.muted }]}>{expense.time}</Text>
                                        </View>
                                        <Text style={styles.expenseAmount}>-${expense.amount.toFixed(2)}</Text>
                                    </View>
                                ))
                            )}
                        </Animated.View>
                    </View>

                </ScrollView>

                {/* Simple Add Modal */}
                <Modal
                    visible={isModalVisible}
                    transparent
                    animationType="fade"
                    onRequestClose={() => setModalVisible(false)}
                >
                    <KeyboardAvoidingView
                        behavior={Platform.OS === "ios" ? "padding" : "height"}
                        style={styles.modalOverlay}
                    >
                        <TouchableOpacity
                            style={StyleSheet.absoluteFill}
                            activeOpacity={1}
                            onPress={() => setModalVisible(false)}
                        >
                            <BlurView intensity={20} style={StyleSheet.absoluteFill} />
                        </TouchableOpacity>

                        <View style={styles.modalContent}>
                            <View style={styles.modalHeader}>
                                <Text style={styles.modalTitle}>New Expense</Text>
                                <TouchableOpacity onPress={() => setModalVisible(false)}>
                                    <Ionicons name="close" size={24} color="#666" />
                                </TouchableOpacity>
                            </View>

                            <View style={styles.inputGroup}>
                                <Text style={styles.inputLabel}>What was it?</Text>
                                <TextInput
                                    placeholder="e.g. Smoothie"
                                    style={styles.input}
                                    value={newTitle}
                                    onChangeText={setNewTitle}
                                    autoFocus
                                />
                            </View>

                            <View style={styles.inputGroup}>
                                <Text style={styles.inputLabel}>Amount</Text>
                                <TextInput
                                    placeholder="$0.00"
                                    style={styles.input}
                                    value={newAmount}
                                    onChangeText={setNewAmount}
                                    keyboardType="decimal-pad"
                                />
                            </View>

                            <TouchableOpacity
                                style={[styles.saveButton, { backgroundColor: colors.primary }]}
                                onPress={handleAddExpense}
                            >
                                <Text style={styles.saveButtonText}>Add & Track</Text>
                            </TouchableOpacity>
                        </View>
                    </KeyboardAvoidingView>
                </Modal>

                {/* Edit Limit Modal */}
                <Modal
                    visible={isLimitModalVisible}
                    transparent
                    animationType="fade"
                    onRequestClose={() => setLimitModalVisible(false)}
                >
                    <KeyboardAvoidingView
                        behavior={Platform.OS === "ios" ? "padding" : "height"}
                        style={styles.modalOverlay}
                    >
                        <TouchableOpacity
                            style={StyleSheet.absoluteFill}
                            activeOpacity={1}
                            onPress={() => setLimitModalVisible(false)}
                        >
                            <BlurView intensity={20} style={StyleSheet.absoluteFill} />
                        </TouchableOpacity>

                        <View style={styles.modalContent}>
                            <View style={styles.modalHeader}>
                                <Text style={styles.modalTitle}>Set Daily Limit</Text>
                                <TouchableOpacity onPress={() => setLimitModalVisible(false)}>
                                    <Ionicons name="close" size={24} color="#666" />
                                </TouchableOpacity>
                            </View>

                            <View style={styles.inputGroup}>
                                <Text style={styles.inputLabel}>Max spending per day</Text>
                                <TextInput
                                    placeholder="50"
                                    style={styles.input}
                                    value={newLimit}
                                    onChangeText={setNewLimit}
                                    keyboardType="decimal-pad"
                                    autoFocus
                                />
                            </View>

                            <TouchableOpacity
                                style={[styles.saveButton, { backgroundColor: colors.primary }]}
                                onPress={() => {
                                    const limit = parseFloat(newLimit);
                                    if (!isNaN(limit) && limit > 0) {
                                        setDailyLimit(limit);
                                    }
                                    setLimitModalVisible(false);
                                    Keyboard.dismiss();
                                }}
                            >
                                <Text style={styles.saveButtonText}>Save Limit</Text>
                            </TouchableOpacity>
                        </View>
                    </KeyboardAvoidingView>
                </Modal>

            </ScreenContainer>
        </PremiumBackground>
    );
}

const styles = StyleSheet.create({
    transparent: { backgroundColor: 'transparent' },
    content: { paddingBottom: 100 },

    // Hero Section
    heroSection: {
        marginBottom: 24,
        height: 280,
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
        overflow: 'hidden',
        backgroundColor: '#000',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
    },
    heroBanner: {
        width: '100%',
        height: '100%',
    },
    heroOverlay: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        position: 'absolute',
        top: 60, // Safe area approximation or use insets
        left: 20,
        zIndex: 10,
    },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
    },
    heroContent: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 20,
    },
    heroIconContainer: {
        display: 'none', // Deprecated
    },
    heroTitle: {
        fontSize: 36,
        fontWeight: '800',
        color: '#fff',
        marginBottom: 8,
        letterSpacing: -0.5,
        textAlign: 'center',
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowOffset: { width: 0, height: 2 },
        textShadowRadius: 4,
    },
    heroSubtitle: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.95)',
        fontWeight: '600',
        textAlign: 'center',
        textShadowColor: 'rgba(0,0,0,0.3)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
    },

    // Ring Section
    ringSection: { marginBottom: 20 },
    ringCard: {
        padding: 24,
        borderRadius: 24,
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    ringHeader: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    ringTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#4B5563',
    },
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 8,
    },
    badgeText: {
        fontSize: 11,
        fontWeight: '800',
        letterSpacing: 0.5,
    },
    ringContainer: {
        marginVertical: 10,
    },
    ringSubtitle: {
        marginTop: 16,
        fontSize: 13,
        color: '#9CA3AF',
        fontWeight: '500',
    },

    // Impact Card
    impactCard: {
        borderRadius: 20,
        padding: 16,
        marginBottom: 24,
        shadowColor: "#4E6B54",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    impactContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    impactIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    impactTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FFF',
        marginBottom: 4,
    },
    impactDesc: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.9)',
        lineHeight: 20,
    },

    // Actions
    actionGrid: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 32,
    },
    actionBtn: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        borderRadius: 16,
        gap: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    actionLabel: {
        fontSize: 15,
        fontWeight: '700',
    },

    // History
    historySection: { gap: 12 },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 4,
    },
    sectionTitle: { fontSize: 18, fontWeight: '700' },
    sectionLink: { fontSize: 14, fontWeight: '600' },
    expenseItem: {
        flexDirection: 'row', alignItems: 'center', gap: 12,
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
    },
    expenseIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
    expenseTitle: { fontSize: 15, fontWeight: '600' },
    expenseTime: { fontSize: 12, marginTop: 2 },
    expenseAmount: { fontSize: 15, fontWeight: '700', color: '#EF4444' },

    // Modal
    modalOverlay: {
        flex: 1,
        justifyContent: 'flex-end',
        backgroundColor: 'rgba(0,0,0,0.3)',
    },
    modalContent: {
        backgroundColor: '#FFF',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        paddingBottom: 40,
        boxShadow: "0px -4px 10px rgba(0,0,0,0.1)",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 10,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1E293B',
    },
    inputGroup: {
        marginBottom: 20,
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#64748B',
        marginBottom: 8,
    },
    input: {
        backgroundColor: '#F1F5F9',
        borderRadius: 12,
        padding: 16,
        fontSize: 16,
        color: '#0F172A',
    },
    saveButton: {
        marginTop: 8,
        padding: 18,
        borderRadius: 16,
        alignItems: 'center',
    },
    saveButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '700',
    },
});
