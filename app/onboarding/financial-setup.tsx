import { useState } from "react";
import { View, StyleSheet, ScrollView, Text, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeInUp, FadeInDown, FadeIn } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { GradientButton } from "@/components/ui/gradient-button";
import { useFinancial, BUDGET_CATEGORIES, BILL_CATEGORIES, BillCategory } from "@/lib/financial-context";
import { BudgetRing } from "@/components/ui/budget-ring";

// ============================================
// STEP 1: INCOME
// ============================================

function IncomeStep({ onNext }: { onNext: () => void }) {
    const insets = useSafeAreaInsets();
    const { state, setIncome } = useFinancial();
    const [localIncome, setLocalIncome] = useState(state.profile.monthlyIncome.toString() || "");

    const handleNext = () => {
        const income = parseInt(localIncome.replace(/[^0-9]/g, '')) || 0;
        setIncome(income);
        onNext();
    };

    const presets = [3000, 5000, 7500, 10000];

    return (
        <View style={styles.stepContainer}>
            <View style={[styles.heroSection, { paddingTop: insets.top + 20 }]}>
                <LinearGradient
                    colors={['#6B8E67', '#557A52']}
                    style={StyleSheet.absoluteFillObject}
                />
                <View style={styles.heroContent}>
                    <View style={styles.stepIndicator}>
                        <Text style={styles.stepText}>Step 1 of 3</Text>
                    </View>
                    <View style={styles.iconContainer}>
                        <Ionicons name="wallet-outline" size={40} color="#fff" />
                    </View>
                    <Text style={styles.heroTitle}>What's your monthly income?</Text>
                    <Text style={styles.heroSubtitle}>Don't worry, this stays private</Text>
                </View>
            </View>

            <Animated.View entering={FadeInUp.duration(400).delay(300)} style={styles.content}>
                <View style={styles.inputCard}>
                    <Text style={styles.inputLabel}>Monthly household income</Text>
                    <View style={styles.currencyInput}>
                        <Text style={styles.currencySymbol}>$</Text>
                        <TextInput
                            style={styles.incomeInput}
                            value={localIncome}
                            onChangeText={setLocalIncome}
                            keyboardType="numeric"
                            placeholder="0"
                            placeholderTextColor="#94A3B8"
                        />
                    </View>
                </View>

                <Text style={styles.presetsLabel}>Quick select</Text>
                <View style={styles.presetsRow}>
                    {presets.map((amount, index) => (
                        <TouchableOpacity
                            key={`${amount}-${index}`}
                            style={[
                                styles.presetButton,
                                localIncome === amount.toString() && styles.presetButtonActive
                            ]}
                            onPress={() => setLocalIncome(amount.toString())}
                        >
                            <Text style={[
                                styles.presetText,
                                localIncome === amount.toString() && styles.presetTextActive
                            ]}>
                                ${amount.toLocaleString()}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </Animated.View>

            <Animated.View entering={FadeInDown.duration(400).delay(500)} style={styles.ctaSection}>
                <GradientButton
                    label="Continue"
                    onPress={handleNext}
                    disabled={!localIncome || parseInt(localIncome) === 0}
                />
            </Animated.View>
        </View>
    );
}

// ============================================
// STEP 2: BUDGET ALLOCATION
// ============================================

function BudgetStep({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
    const insets = useSafeAreaInsets();
    const { state, setAllBudgets, getRemainingBudget, getBudgetUsagePercent, getTotalBudgeted } = useFinancial();
    const [localBudgets, setLocalBudgets] = useState(state.profile.budgetCategories);

    const updateBudget = (key: keyof typeof localBudgets, value: string) => {
        const numValue = parseInt(value.replace(/[^0-9]/g, '')) || 0;
        setLocalBudgets(prev => ({ ...prev, [key]: numValue }));
    };

    const handleNext = () => {
        setAllBudgets(localBudgets);
        onNext();
    };

    const totalAllocated = Object.values(localBudgets).reduce((sum, val) => sum + val, 0);
    const remaining = state.profile.monthlyIncome - totalAllocated;
    const usagePercent = state.profile.monthlyIncome > 0
        ? Math.round((totalAllocated / state.profile.monthlyIncome) * 100)
        : 0;

    return (
        <View style={styles.stepContainer}>
            <View style={[styles.heroSectionSmall, { paddingTop: insets.top + 16 }]}>
                <LinearGradient
                    colors={['#6B8E67', '#557A52']}
                    style={StyleSheet.absoluteFillObject}
                />
                <TouchableOpacity onPress={onBack} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
                <View style={styles.heroContentSmall}>
                    <Text style={styles.stepTextSmall}>Step 2 of 3</Text>
                    <Text style={styles.heroTitleSmall}>Allocate Your Budget</Text>
                </View>
            </View>

            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                {/* Budget Ring */}
                <Animated.View entering={FadeIn.duration(400)} style={styles.ringContainer}>
                    <BudgetRing
                        percentage={usagePercent}
                        remainingAmount={remaining > 0 ? remaining : 0}
                        label="Allocated"
                    />
                    {remaining < 0 && (
                        <Text style={styles.overBudgetWarning}>
                            Over budget by ${Math.abs(remaining).toLocaleString()}
                        </Text>
                    )}
                </Animated.View>

                {/* Budget Categories */}
                <View style={styles.budgetList}>
                    {BUDGET_CATEGORIES.map((cat, index) => (
                        <Animated.View
                            key={cat.key}
                            entering={FadeInUp.duration(300).delay(100 + index * 50)}
                            style={styles.budgetRow}
                        >
                            <View style={[styles.budgetIcon, { backgroundColor: cat.color + '15' }]}>
                                <Ionicons name={cat.icon as any} size={20} color={cat.color} />
                            </View>
                            <Text style={styles.budgetLabel}>{cat.label}</Text>
                            <View style={styles.budgetInputContainer}>
                                <Text style={styles.budgetCurrency}>$</Text>
                                <TextInput
                                    style={styles.budgetInput}
                                    value={localBudgets[cat.key].toString()}
                                    onChangeText={(val) => updateBudget(cat.key, val)}
                                    keyboardType="numeric"
                                    placeholder="0"
                                    placeholderTextColor="#94A3B8"
                                />
                            </View>
                        </Animated.View>
                    ))}
                </View>

                <View style={{ height: 120 }} />
            </ScrollView>

            <Animated.View entering={FadeInDown.duration(400)} style={styles.ctaSection}>
                <GradientButton
                    label="Continue"
                    onPress={handleNext}
                    disabled={totalAllocated === 0}
                />
            </Animated.View>
        </View>
    );
}

// ============================================
// STEP 3: RECURRING BILLS
// ============================================

function BillsStep({ onComplete, onBack }: { onComplete: () => void; onBack: () => void }) {
    const insets = useSafeAreaInsets();
    const { state, addBill, removeBill } = useFinancial();
    const [showAddModal, setShowAddModal] = useState(false);
    const [newBill, setNewBill] = useState({
        name: "",
        amount: "",
        dueDay: "1",
        category: "utilities" as BillCategory,
        isAutoPay: false,
    });

    const handleAddBill = () => {
        if (!newBill.name || !newBill.amount) return;

        addBill({
            name: newBill.name,
            amount: parseInt(newBill.amount) || 0,
            dueDay: parseInt(newBill.dueDay) || 1,
            category: newBill.category,
            isAutoPay: newBill.isAutoPay,
        });

        setNewBill({ name: "", amount: "", dueDay: "1", category: "utilities", isAutoPay: false });
        setShowAddModal(false);
    };

    const commonBills = [
        { name: "Electricity", category: "utilities" as BillCategory },
        { name: "Gas", category: "utilities" as BillCategory },
        { name: "Internet", category: "utilities" as BillCategory },
        { name: "Phone", category: "utilities" as BillCategory },
        { name: "Netflix", category: "subscriptions" as BillCategory },
        { name: "Spotify", category: "subscriptions" as BillCategory },
        { name: "Car Insurance", category: "insurance" as BillCategory },
        { name: "Health Insurance", category: "insurance" as BillCategory },
    ];

    return (
        <View style={styles.stepContainer}>
            <View style={[styles.heroSectionSmall, { paddingTop: insets.top + 16 }]}>
                <LinearGradient
                    colors={['#6B8E67', '#557A52']}
                    style={StyleSheet.absoluteFillObject}
                />
                <TouchableOpacity onPress={onBack} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
                <View style={styles.heroContentSmall}>
                    <Text style={styles.stepTextSmall}>Step 3 of 3</Text>
                    <Text style={styles.heroTitleSmall}>Add Your Bills</Text>
                </View>
            </View>

            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                {/* Quick Add Suggestions */}
                {state.profile.recurringBills.length === 0 && (
                    <Animated.View entering={FadeInUp.duration(400)} style={styles.section}>
                        <Text style={styles.sectionTitle}>Quick Add</Text>
                        <View style={styles.quickAddGrid}>
                            {commonBills.map((bill, index) => (
                                <TouchableOpacity
                                    key={bill.name}
                                    style={styles.quickAddButton}
                                    onPress={() => addBill({
                                        ...bill,
                                        amount: 0,
                                        dueDay: 15,
                                        isAutoPay: false
                                    })}
                                >
                                    <Ionicons
                                        name={BILL_CATEGORIES.find(c => c.id === bill.category)?.icon as any}
                                        size={18}
                                        color="#64748B"
                                    />
                                    <Text style={styles.quickAddText}>{bill.name}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </Animated.View>
                )}

                {/* Added Bills */}
                {state.profile.recurringBills.length > 0 && (
                    <Animated.View entering={FadeInUp.duration(400)} style={styles.section}>
                        <Text style={styles.sectionTitle}>Your Bills</Text>
                        {state.profile.recurringBills.map((bill, index) => {
                            const catInfo = BILL_CATEGORIES.find(c => c.id === bill.category);
                            return (
                                <View key={bill.id} style={styles.billCard}>
                                    <View style={[styles.billIcon, { backgroundColor: (catInfo?.color || '#64748B') + '15' }]}>
                                        <Ionicons name={catInfo?.icon as any} size={20} color={catInfo?.color} />
                                    </View>
                                    <View style={styles.billInfo}>
                                        <Text style={styles.billName}>{bill.name}</Text>
                                        <Text style={styles.billDue}>Due on {bill.dueDay}th</Text>
                                    </View>
                                    <Text style={styles.billAmount}>${bill.amount}</Text>
                                    <TouchableOpacity onPress={() => removeBill(bill.id)}>
                                        <Ionicons name="close-circle" size={22} color="#EF4444" />
                                    </TouchableOpacity>
                                </View>
                            );
                        })}
                    </Animated.View>
                )}

                {/* Add Bill Button */}
                <TouchableOpacity
                    style={styles.addBillButton}
                    onPress={() => setShowAddModal(true)}
                >
                    <Ionicons name="add-circle-outline" size={24} color="#6B8E67" />
                    <Text style={styles.addBillText}>Add Custom Bill</Text>
                </TouchableOpacity>

                <View style={{ height: 120 }} />
            </ScrollView>

            {/* Add Bill Modal */}
            {showAddModal && (
                <View style={styles.modalOverlay}>
                    <Animated.View entering={FadeInUp.duration(300)} style={styles.modal}>
                        <Text style={styles.modalTitle}>Add Bill</Text>

                        <TextInput
                            style={styles.modalInput}
                            value={newBill.name}
                            onChangeText={(val) => setNewBill(prev => ({ ...prev, name: val }))}
                            placeholder="Bill name (e.g. Electricity)"
                            placeholderTextColor="#94A3B8"
                        />

                        <View style={styles.modalRow}>
                            <View style={styles.modalInputHalf}>
                                <Text style={styles.modalLabel}>Amount</Text>
                                <View style={styles.currencyInputSmall}>
                                    <Text style={styles.currencySymbolSmall}>$</Text>
                                    <TextInput
                                        style={styles.modalInputValue}
                                        value={newBill.amount}
                                        onChangeText={(val) => setNewBill(prev => ({ ...prev, amount: val }))}
                                        keyboardType="numeric"
                                        placeholder="0"
                                    />
                                </View>
                            </View>
                            <View style={styles.modalInputHalf}>
                                <Text style={styles.modalLabel}>Due Day</Text>
                                <TextInput
                                    style={styles.modalInputSmall}
                                    value={newBill.dueDay}
                                    onChangeText={(val) => setNewBill(prev => ({ ...prev, dueDay: val }))}
                                    keyboardType="numeric"
                                    placeholder="15"
                                />
                            </View>
                        </View>

                        <View style={styles.modalButtons}>
                            <TouchableOpacity
                                style={styles.modalButtonCancel}
                                onPress={() => setShowAddModal(false)}
                            >
                                <Text style={styles.modalButtonCancelText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.modalButtonConfirm}
                                onPress={handleAddBill}
                            >
                                <Text style={styles.modalButtonConfirmText}>Add Bill</Text>
                            </TouchableOpacity>
                        </View>
                    </Animated.View>
                </View>
            )}

            <Animated.View entering={FadeInDown.duration(400)} style={styles.ctaSection}>
                <GradientButton
                    label="Complete Setup"
                    onPress={onComplete}
                />
                <Text style={styles.skipText}>You can always add more bills later</Text>
            </Animated.View>
        </View>
    );
}

// ============================================
// MAIN COMPONENT
// ============================================

export default function FinancialSetupScreen() {
    const router = useRouter();
    const { completeFinancialSetup, state } = useFinancial();

    // Skip Step 1 if income is already set (from previous onboarding)
    const initialStep = state.profile.monthlyIncome > 0 ? 2 : 1;
    const [step, setStep] = useState(initialStep);

    const handleComplete = () => {
        completeFinancialSetup();
        router.replace("/home" as any);
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            {step === 1 && <IncomeStep onNext={() => setStep(2)} />}
            {step === 2 && <BudgetStep onNext={() => setStep(3)} onBack={() => setStep(1)} />}
            {step === 3 && <BillsStep onComplete={handleComplete} onBack={() => setStep(2)} />}
        </KeyboardAvoidingView>
    );
}

// ============================================
// STYLES
// ============================================

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#FDFCF8' },
    stepContainer: { flex: 1 },

    // Hero
    heroSection: {
        paddingBottom: 32,
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
        overflow: 'hidden',
    },
    heroSectionSmall: {
        paddingBottom: 20,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
        overflow: 'hidden',
    },
    heroContent: { alignItems: 'center', paddingHorizontal: 24 },
    heroContentSmall: { alignItems: 'center', paddingHorizontal: 24, marginTop: 8 },
    backButton: {
        position: 'absolute',
        top: 60,
        left: 20,
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
    },
    stepIndicator: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        marginBottom: 16,
    },
    stepText: { color: '#fff', fontSize: 12, fontWeight: '600' },
    stepTextSmall: { color: 'rgba(255,255,255,0.8)', fontSize: 12, fontWeight: '600', marginBottom: 4 },
    iconContainer: {
        width: 72,
        height: 72,
        borderRadius: 36,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    heroTitle: { fontSize: 24, fontWeight: '800', color: '#fff', textAlign: 'center', marginBottom: 8 },
    heroTitleSmall: { fontSize: 20, fontWeight: '700', color: '#fff', textAlign: 'center' },
    heroSubtitle: { fontSize: 14, color: 'rgba(255,255,255,0.8)', textAlign: 'center' },

    // Content
    content: { padding: 24 },
    scrollView: { flex: 1 },
    section: { paddingHorizontal: 24, marginBottom: 24 },
    sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1E293B', marginBottom: 12 },

    // Input styles
    inputCard: {
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        marginBottom: 24,
    },
    inputLabel: { fontSize: 13, color: '#64748B', marginBottom: 8 },
    currencyInput: { flexDirection: 'row', alignItems: 'center' },
    currencySymbol: { fontSize: 36, fontWeight: '700', color: '#64748B', marginRight: 4 },
    incomeInput: { fontSize: 42, fontWeight: '800', color: '#1E293B', flex: 1 },

    // Presets
    presetsLabel: { fontSize: 13, color: '#64748B', marginBottom: 12 },
    presetsRow: { flexDirection: 'row', gap: 10 },
    presetButton: {
        flex: 1,
        backgroundColor: '#F1F5F9',
        paddingVertical: 12,
        borderRadius: 12,
        alignItems: 'center',
    },
    presetButtonActive: { backgroundColor: '#6B8E67' },
    presetText: { fontSize: 14, fontWeight: '600', color: '#64748B' },
    presetTextActive: { color: '#fff' },

    // Budget Ring
    ringContainer: { alignItems: 'center', paddingVertical: 24 },
    overBudgetWarning: { color: '#EF4444', fontWeight: '600', marginTop: 8 },

    // Budget List
    budgetList: { paddingHorizontal: 24 },
    budgetRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 12,
        marginBottom: 8,
    },
    budgetIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    budgetLabel: { flex: 1, fontSize: 14, fontWeight: '600', color: '#334155' },
    budgetInputContainer: { flexDirection: 'row', alignItems: 'center' },
    budgetCurrency: { fontSize: 16, fontWeight: '600', color: '#64748B', marginRight: 2 },
    budgetInput: { fontSize: 16, fontWeight: '700', color: '#1E293B', minWidth: 60, textAlign: 'right' },

    // Bills
    quickAddGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    quickAddButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F1F5F9',
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 20,
        gap: 6,
    },
    quickAddText: { fontSize: 13, fontWeight: '500', color: '#334155' },
    billCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 12,
        padding: 14,
        marginBottom: 8,
    },
    billIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    billInfo: { flex: 1 },
    billName: { fontSize: 14, fontWeight: '600', color: '#1E293B' },
    billDue: { fontSize: 12, color: '#64748B', marginTop: 2 },
    billAmount: { fontSize: 16, fontWeight: '700', color: '#1E293B', marginRight: 12 },
    addBillButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        gap: 8,
        marginHorizontal: 24,
    },
    addBillText: { fontSize: 14, fontWeight: '600', color: '#6B8E67' },

    // Modal
    modalOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
    },
    modal: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 24,
        width: '100%',
    },
    modalTitle: { fontSize: 18, fontWeight: '700', color: '#1E293B', marginBottom: 16 },
    modalInput: {
        backgroundColor: '#F1F5F9',
        borderRadius: 12,
        padding: 14,
        fontSize: 15,
        marginBottom: 12,
    },
    modalRow: { flexDirection: 'row', gap: 12 },
    modalInputHalf: { flex: 1 },
    modalLabel: { fontSize: 12, color: '#64748B', marginBottom: 6 },
    currencyInputSmall: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F1F5F9', borderRadius: 12, padding: 12 },
    currencySymbolSmall: { fontSize: 16, fontWeight: '600', color: '#64748B' },
    modalInputValue: { fontSize: 16, fontWeight: '600', flex: 1 },
    modalInputSmall: { backgroundColor: '#F1F5F9', borderRadius: 12, padding: 14, fontSize: 15 },
    modalButtons: { flexDirection: 'row', gap: 12, marginTop: 20 },
    modalButtonCancel: { flex: 1, padding: 14, alignItems: 'center', borderRadius: 12, backgroundColor: '#F1F5F9' },
    modalButtonCancelText: { fontSize: 14, fontWeight: '600', color: '#64748B' },
    modalButtonConfirm: { flex: 1, padding: 14, alignItems: 'center', borderRadius: 12, backgroundColor: '#6B8E67' },
    modalButtonConfirmText: { fontSize: 14, fontWeight: '700', color: '#fff' },

    // CTA
    ctaSection: {
        paddingHorizontal: 24,
        paddingBottom: 34,
        backgroundColor: '#FDFCF8',
    },
    skipText: { textAlign: 'center', fontSize: 12, color: '#64748B', marginTop: 12 },
});
