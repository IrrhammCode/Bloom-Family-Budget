import { useState, useMemo } from "react";
import { View, StyleSheet, ScrollView, Text, TouchableOpacity, Dimensions, Alert } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeInUp, FadeIn } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useFinancial, BILL_CATEGORIES, RecurringBill, GeneratedPlan } from "@/lib/financial-context";
import { BudgetRing } from "@/components/ui/budget-ring";
import * as Haptics from 'expo-haptics';

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const DAYS_OF_WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// Category Icons and Colors
const PLAN_CATEGORY_META: Record<GeneratedPlan['category'], { icon: string; color: string; label: string }> = {
    food: { icon: 'restaurant-outline', color: '#22C55E', label: 'Meal Plan' },
    reno: { icon: 'hammer-outline', color: '#4A8290', label: 'Reno Plan' },
    daily: { icon: 'sunny-outline', color: '#F59E0B', label: 'Daily Plan' },
    bills: { icon: 'receipt-outline', color: '#A68BA8', label: 'Bills Plan' },
    investing: { icon: 'trending-up-outline', color: '#3B82F6', label: 'Investing Plan' },
};

// Mock provider recommendations
const PROVIDER_RECOMMENDATIONS: Record<string, { name: string; price: number; savings: number }[]> = {
    "Electricity": [
        { name: "AGL Energy", price: 156, savings: 24 },
        { name: "Energy Australia", price: 162, savings: 18 },
        { name: "Origin Energy", price: 168, savings: 12 },
    ],
    "Gas": [
        { name: "AGL", price: 85, savings: 15 },
        { name: "Simply Energy", price: 88, savings: 12 },
    ],
    "Internet": [
        { name: "Aussie Broadband", price: 79, savings: 20 },
        { name: "Superloop", price: 75, savings: 24 },
        { name: "TPG", price: 69, savings: 30 },
    ],
    "Phone": [
        { name: "Boost Mobile", price: 30, savings: 20 },
        { name: "Amaysim", price: 25, savings: 25 },
        { name: "Felix", price: 20, savings: 30 },
    ],
};

export default function PlansScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { state, getUpcomingBills, getBudgetUsagePercent, getRemainingBudget, markBillPaid, deductFunds, removePlan, executePlan } = useFinancial();

    const [activeTab, setActiveTab] = useState<'calendar' | 'plans'>('calendar');
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<number | null>(null);
    const [selectedBill, setSelectedBill] = useState<RecurringBill | null>(null);

    // Calendar calculations
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDayOfMonth = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();
    const isCurrentMonth = today.getMonth() === month && today.getFullYear() === year;

    // Get bills for the current month
    const billsByDay = useMemo(() => {
        const map: Record<number, RecurringBill[]> = {};
        state.profile.recurringBills.forEach(bill => {
            const day = bill.dueDay;
            if (!map[day]) map[day] = [];
            map[day].push(bill);
        });
        return map;
    }, [state.profile.recurringBills]);

    const navigateMonth = (direction: number) => {
        setCurrentDate(new Date(year, month + direction, 1));
        setSelectedDate(null);
    };

    const getDayBills = (day: number) => billsByDay[day] || [];

    const upcomingBills = getUpcomingBills(7);
    const hasFinancialSetup = state.profile.hasCompletedFinancialSetup;

    // Generate calendar grid
    const calendarDays = [];
    for (let i = 0; i < firstDayOfMonth; i++) {
        calendarDays.push(null);
    }
    for (let day = 1; day <= daysInMonth; day++) {
        calendarDays.push(day);
    }

    const handleTogglePaid = (bill: RecurringBill) => {
        if (!bill.isPaid) {
            // Confirm payment
            Alert.alert(
                "Clear this bill? ✨",
                `Mark ${bill.name} as paid? I'll update your wallet for you!`,
                [
                    { text: "Not yet", style: "cancel" },
                    {
                        text: "Yes, paid! ✅",
                        onPress: () => {
                            markBillPaid(bill.id, true);
                            deductFunds(bill.amount, 'bill', `Paid bill: ${bill.name}`);
                            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                        }
                    }
                ]
            );
        } else {
            markBillPaid(bill.id, false);
        }
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#F5F0F5', '#FDFCF8']}
                style={StyleSheet.absoluteFillObject}
            />

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
                    <Text style={styles.headerTitle}>Your Plans</Text>
                    <Text style={styles.headerSubtitle}>
                        {activeTab === 'calendar' ? 'Keep your finances flowing smoothly 🌊' : 'Your personal master plans'}
                    </Text>
                </View>

                {/* Tab Switcher */}
                <View style={styles.tabContainer}>
                    <TouchableOpacity
                        style={[styles.tabButton, activeTab === 'calendar' && styles.tabButtonActive]}
                        onPress={() => setActiveTab('calendar')}
                    >
                        <Ionicons name="calendar-outline" size={18} color={activeTab === 'calendar' ? '#fff' : '#64748B'} />
                        <Text style={[styles.tabText, activeTab === 'calendar' && styles.tabTextActive]}>Calendar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.tabButton, activeTab === 'plans' && styles.tabButtonActive]}
                        onPress={() => setActiveTab('plans')}
                    >
                        <Ionicons name="sparkles-outline" size={18} color={activeTab === 'plans' ? '#fff' : '#64748B'} />
                        <Text style={[styles.tabText, activeTab === 'plans' && styles.tabTextActive]}>My Plans</Text>
                        {state.profile.generatedPlans.length > 0 && (
                            <View style={styles.tabBadge}>
                                <Text style={styles.tabBadgeText}>{state.profile.generatedPlans.length}</Text>
                            </View>
                        )}
                    </TouchableOpacity>
                </View>

                {activeTab === 'calendar' && (
                    !hasFinancialSetup ? (
                        // Setup prompt
                        <Animated.View entering={FadeInUp.duration(400)} style={styles.setupPrompt}>
                            <View style={styles.setupIcon}>
                                <Ionicons name="wallet-outline" size={40} color="#6B8E67" />
                            </View>
                            <Text style={styles.setupTitle}>Let's Get Organized 💫</Text>
                            <Text style={styles.setupDesc}>
                                Take a moment to set things up so I can help take the load off your mind
                            </Text>
                            <TouchableOpacity
                                style={styles.setupButton}
                                onPress={() => router.push("/onboarding/financial-setup" as any)}
                            >
                                <Text style={styles.setupButtonText}>Let's Do It</Text>
                                <Ionicons name="arrow-forward" size={18} color="#fff" />
                            </TouchableOpacity>
                        </Animated.View>
                    ) : (
                        <>
                            {/* Budget Summary */}
                            <Animated.View entering={FadeIn.duration(400)} style={styles.summaryCard}>
                                <View style={styles.summaryLeft}>
                                    <BudgetRing
                                        percentage={state.profile.monthlyIncome > 0
                                            ? Math.round(((state.profile.monthlyIncome - state.profile.walletBalance) / state.profile.monthlyIncome) * 100)
                                            : 0}
                                        size={100}
                                        strokeWidth={10}
                                        label="Used"
                                    />
                                </View>
                                <View style={styles.summaryRight}>
                                    <Text style={styles.summaryLabel}>Total Budget</Text>
                                    <Text style={styles.summaryAmount}>${state.profile.monthlyIncome.toLocaleString()}</Text>
                                    <View style={styles.summaryRow}>
                                        <Ionicons name="arrow-down-circle" size={16} color="#22C55E" />
                                        <Text style={styles.summaryRemaining}>
                                            ${state.profile.walletBalance.toLocaleString()} left
                                        </Text>
                                    </View>
                                </View>
                            </Animated.View>

                            {/* Upcoming Bills Alert */}
                            {upcomingBills.length > 0 && (
                                <Animated.View entering={FadeInUp.duration(400).delay(200)} style={styles.alertCard}>
                                    <View style={styles.alertIcon}>
                                        <Ionicons name="notifications-outline" size={20} color="#F59E0B" />
                                    </View>
                                    <View style={styles.alertContent}>
                                        <Text style={styles.alertTitle}>
                                            {upcomingBills.length} bill{upcomingBills.length > 1 ? 's' : ''} due soon
                                        </Text>
                                        <Text style={styles.alertDesc}>
                                            Next: {upcomingBills[0].name} (${upcomingBills[0].amount}) on {upcomingBills[0].dueDay}th
                                        </Text>
                                    </View>
                                </Animated.View>
                            )}

                            {/* Calendar */}
                            <Animated.View entering={FadeInUp.duration(400).delay(300)} style={styles.calendarCard}>
                                {/* Month Navigation */}
                                <View style={styles.monthNav}>
                                    <TouchableOpacity onPress={() => navigateMonth(-1)} style={styles.navButton}>
                                        <Ionicons name="chevron-back" size={22} color="#64748B" />
                                    </TouchableOpacity>
                                    <Text style={styles.monthTitle}>
                                        {MONTHS[month]} {year}
                                    </Text>
                                    <TouchableOpacity onPress={() => navigateMonth(1)} style={styles.navButton}>
                                        <Ionicons name="chevron-forward" size={22} color="#64748B" />
                                    </TouchableOpacity>
                                </View>

                                {/* Day Headers */}
                                <View style={styles.dayHeaders}>
                                    {DAYS_OF_WEEK.map(day => (
                                        <Text key={day} style={styles.dayHeader}>{day}</Text>
                                    ))}
                                </View>

                                {/* Calendar Grid */}
                                <View style={styles.calendarGrid}>
                                    {calendarDays.map((day, index) => {
                                        const bills = day ? getDayBills(day) : [];
                                        const isToday = isCurrentMonth && day === today.getDate();
                                        const isSelected = day === selectedDate;
                                        const hasBills = bills.length > 0;

                                        return (
                                            <TouchableOpacity
                                                key={index}
                                                style={[
                                                    styles.dayCell,
                                                    isToday && styles.dayCellToday,
                                                    isSelected && styles.dayCellSelected,
                                                ]}
                                                onPress={() => day && setSelectedDate(day === selectedDate ? null : day)}
                                                disabled={!day}
                                            >
                                                {day && (
                                                    <>
                                                        <Text style={[
                                                            styles.dayNumber,
                                                            isToday && styles.dayNumberToday,
                                                            isSelected && styles.dayNumberSelected,
                                                        ]}>
                                                            {day}
                                                        </Text>
                                                        {hasBills && (
                                                            <View style={styles.billDot}>
                                                                <View style={[styles.dot, { backgroundColor: '#A68BA8' }]} />
                                                            </View>
                                                        )}
                                                    </>
                                                )}
                                            </TouchableOpacity>
                                        );
                                    })}
                                </View>
                            </Animated.View>

                            {/* Selected Day Bills */}
                            {selectedDate && getDayBills(selectedDate).length > 0 && (
                                <Animated.View entering={FadeInUp.duration(300)} style={styles.section}>
                                    <Text style={styles.sectionTitle}>Bills on {selectedDate}th</Text>
                                    {getDayBills(selectedDate).map((bill, index) => {
                                        const catInfo = BILL_CATEGORIES.find(c => c.id === bill.category);
                                        const recommendations = PROVIDER_RECOMMENDATIONS[bill.name];

                                        return (
                                            <TouchableOpacity
                                                key={`${bill.id}-${index}`}
                                                style={styles.billCard}
                                                onPress={() => setSelectedBill(selectedBill?.id === bill.id ? null : bill)}
                                            >
                                                <View style={[styles.billIcon, { backgroundColor: (catInfo?.color || '#64748B') + '15' }]}>
                                                    <Ionicons name={catInfo?.icon as any} size={22} color={catInfo?.color} />
                                                </View>
                                                <View style={styles.billInfo}>
                                                    <Text style={styles.billName}>{bill.name}</Text>
                                                    <Text style={styles.billProvider}>{bill.provider || 'No provider set'}</Text>
                                                </View>
                                                <Text style={styles.billAmount}>${bill.amount}</Text>
                                                <TouchableOpacity
                                                    style={[styles.paidButton, bill.isPaid && styles.paidButtonDone]}
                                                    onPress={() => handleTogglePaid(bill)}
                                                >
                                                    <Ionicons
                                                        name={bill.isPaid ? "checkmark-circle" : "ellipse-outline"}
                                                        size={24}
                                                        color={bill.isPaid ? "#22C55E" : "#94A3B8"}
                                                    />
                                                </TouchableOpacity>
                                            </TouchableOpacity>
                                        );
                                    })}
                                </Animated.View>
                            )}

                            {/* Provider Recommendations */}
                            {selectedBill && PROVIDER_RECOMMENDATIONS[selectedBill.name] && (
                                <Animated.View entering={FadeInUp.duration(300)} style={styles.section}>
                                    <Text style={styles.sectionTitle}>Switch & Save on {selectedBill.name}</Text>
                                    <Text style={styles.sectionHint}>Current: ${selectedBill.amount}/month</Text>

                                    {PROVIDER_RECOMMENDATIONS[selectedBill.name].map((rec, index) => (
                                        <View key={index} style={styles.recCard}>
                                            <View style={styles.recInfo}>
                                                <Text style={styles.recName}>{rec.name}</Text>
                                                <Text style={styles.recPrice}>${rec.price}/month</Text>
                                            </View>
                                            <View style={styles.savingsBadge}>
                                                <Text style={styles.savingsText}>Save ${rec.savings}/mo</Text>
                                            </View>
                                        </View>
                                    ))}
                                </Animated.View>
                            )}

                            {/* All Bills List */}
                            <Animated.View entering={FadeInUp.duration(400).delay(400)} style={styles.section}>
                                <View style={styles.sectionHeader}>
                                    <Text style={styles.sectionTitle}>All Recurring Bills</Text>
                                    <TouchableOpacity onPress={() => router.push("/onboarding/financial-setup" as any)}>
                                        <Ionicons name="add-circle-outline" size={24} color="#6B8E67" />
                                    </TouchableOpacity>
                                </View>

                                {state.profile.recurringBills.length === 0 ? (
                                    <View style={styles.emptyState}>
                                        <Ionicons name="receipt-outline" size={40} color="#CBD5E1" />
                                        <Text style={styles.emptyText}>No bills added yet</Text>
                                    </View>
                                ) : (
                                    state.profile.recurringBills.map((bill, index) => {
                                        const catInfo = BILL_CATEGORIES.find(c => c.id === bill.category);
                                        return (
                                            <View key={`${bill.id}-${index}`} style={styles.billRow}>
                                                <View style={[styles.billIconSmall, { backgroundColor: (catInfo?.color || '#64748B') + '15' }]}>
                                                    <Ionicons name={catInfo?.icon as any} size={18} color={catInfo?.color} />
                                                </View>
                                                <View style={styles.billRowInfo}>
                                                    <Text style={styles.billRowName}>{bill.name}</Text>
                                                    <Text style={styles.billRowDue}>Due on {bill.dueDay}th</Text>
                                                </View>
                                                <Text style={styles.billRowAmount}>${bill.amount}</Text>
                                            </View>
                                        );
                                    })
                                )}
                            </Animated.View>
                        </>
                    )
                )}

                {/* My Plans Tab Content */}
                {activeTab === 'plans' && (
                    <Animated.View entering={FadeInUp.duration(400)} style={styles.section}>
                        {state.profile.generatedPlans.length === 0 ? (
                            <View style={styles.emptyPlansState}>
                                <View style={styles.emptyPlansIcon}>
                                    <Ionicons name="sparkles-outline" size={48} color="#CBD5E1" />
                                </View>
                                <Text style={styles.emptyPlansTitle}>No Plans Yet</Text>
                                <Text style={styles.emptyPlansDesc}>
                                    Generate meal plans, reno plans, or budget plans and they'll appear here
                                </Text>
                            </View>
                        ) : (
                            state.profile.generatedPlans.map((plan, index) => {
                                const meta = PLAN_CATEGORY_META[plan.category];
                                const createdDate = new Date(plan.createdAt);
                                return (
                                    <Animated.View
                                        key={plan.id}
                                        entering={FadeInUp.duration(300).delay(index * 50)}
                                        style={styles.planCard}
                                    >
                                        <TouchableOpacity
                                            style={{ flex: 1, flexDirection: 'row', alignItems: 'flex-start' }}
                                            onPress={() => {
                                                // Navigate logic
                                                if (plan.category === 'food') {
                                                    router.push({
                                                        pathname: "/food/meal-plan-result",
                                                        params: { plan: JSON.stringify(plan.data) }
                                                    });
                                                } else if (plan.category === 'reno') {
                                                    router.push({
                                                        pathname: "/home-bills/reno-plan",
                                                        params: { plan: JSON.stringify(plan.data) }
                                                    });
                                                } else if (plan.category === 'daily') {
                                                    router.push({
                                                        pathname: "/daily-living/daily-plan",
                                                        params: { plan: JSON.stringify(plan.data) }
                                                    });
                                                } else if (plan.category === 'bills') {
                                                    router.push({
                                                        pathname: "/home-bills/bills-analysis",
                                                        params: { plan: JSON.stringify(plan.data) }
                                                    });
                                                } else if (plan.category === 'investing') {
                                                    router.push({
                                                        pathname: "/investing/plan",
                                                        params: {
                                                            goal: plan.data.goal,
                                                            monthlyAmount: plan.data.monthlyAmount,
                                                            timeline: plan.data.timeline,
                                                            isSaved: "true"
                                                        }
                                                    });
                                                }
                                            }}
                                        >
                                            <View style={[styles.planIcon, { backgroundColor: meta.color + '15' }]}>
                                                <Ionicons name={meta.icon as any} size={24} color={meta.color} />
                                            </View>
                                            <View style={styles.planInfo}>
                                                <View style={styles.planHeader}>
                                                    <Text style={styles.planTitle}>{plan.title}</Text>
                                                    <View style={[styles.planCategoryBadge, { backgroundColor: meta.color + '20' }]}>
                                                        <Text style={[styles.planCategoryText, { color: meta.color }]}>{meta.label}</Text>
                                                    </View>
                                                </View>
                                                <Text style={styles.planSummary} numberOfLines={2}>{plan.summary}</Text>
                                                <Text style={styles.planDate}>
                                                    {createdDate.toLocaleDateString('en-AU', { day: 'numeric', month: 'short' })}
                                                </Text>

                                                {/* Execution Status/Action */}
                                                <View style={{ marginTop: 8, flexDirection: 'row', alignItems: 'center' }}>
                                                    {plan.isExecuted ? (
                                                        <View style={styles.executedBadge}>
                                                            <Ionicons name="checkmark-circle" size={14} color="#10B981" />
                                                            <Text style={styles.executedText}>Executed</Text>
                                                        </View>
                                                    ) : (
                                                        <TouchableOpacity
                                                            style={styles.executeButton}
                                                            onPress={() => {
                                                                // Calculate Cost
                                                                let cost = 0;
                                                                if (plan.category === 'food') cost = plan.data.total_estimated_cost || 0;
                                                                if (plan.category === 'reno') cost = plan.data.total_cost || 0;
                                                                if (plan.category === 'daily') cost = plan.data.total_budget || 0;

                                                                if (cost > 0) {
                                                                    Alert.alert(
                                                                        "Execute Plan?",
                                                                        `This will deduct $${cost} from your wallet balance.`,
                                                                        [
                                                                            { text: "Cancel", style: "cancel" },
                                                                            {
                                                                                text: "Confirm",
                                                                                onPress: () => {
                                                                                    executePlan(plan.id, cost);
                                                                                    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                                                                                }
                                                                            }
                                                                        ]
                                                                    );
                                                                } else {
                                                                    executePlan(plan.id, 0); // Mark done
                                                                }
                                                            }}
                                                        >
                                                            <Text style={styles.executeButtonText}>Execute Plan</Text>
                                                            <Ionicons name="play-circle-outline" size={16} color="#4F46E5" />
                                                        </TouchableOpacity>
                                                    )}
                                                </View>
                                            </View>
                                        </TouchableOpacity>
                                        <TouchableOpacity
                                            style={styles.planDeleteBtn}
                                            onPress={() => {
                                                Alert.alert('Delete Plan?', 'This action cannot be undone.', [
                                                    { text: 'Cancel', style: 'cancel' },
                                                    { text: 'Delete', style: 'destructive', onPress: () => removePlan(plan.id) }
                                                ]);
                                            }}
                                        >
                                            <Ionicons name="trash-outline" size={18} color="#EF4444" />
                                        </TouchableOpacity>
                                    </Animated.View>
                                );
                            })
                        )}
                    </Animated.View>
                )}

                <View style={{ height: 120 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollView: { flex: 1 },
    scrollContent: { paddingBottom: 40 },

    // Header
    header: { paddingHorizontal: 24, marginBottom: 20 },
    headerTitle: { fontSize: 28, fontWeight: '800', color: '#1E293B', letterSpacing: -0.5 },
    headerSubtitle: { fontSize: 14, color: '#64748B', marginTop: 4 },

    // Setup Prompt
    setupPrompt: {
        marginHorizontal: 24,
        backgroundColor: '#fff',
        borderRadius: 24,
        padding: 32,
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
    },
    setupIcon: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#F0F7F0',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
    },
    setupTitle: { fontSize: 20, fontWeight: '700', color: '#1E293B', marginBottom: 8 },
    setupDesc: { fontSize: 14, color: '#64748B', textAlign: 'center', lineHeight: 20, marginBottom: 24 },
    setupButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#6B8E67',
        paddingHorizontal: 24,
        paddingVertical: 14,
        borderRadius: 16,
        gap: 8,
    },
    setupButtonText: { fontSize: 15, fontWeight: '700', color: '#fff' },

    // Summary Card
    summaryCard: {
        marginHorizontal: 24,
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        marginBottom: 16,
    },
    summaryLeft: { marginRight: 20 },
    summaryRight: { flex: 1 },
    summaryLabel: { fontSize: 12, color: '#64748B', marginBottom: 4 },
    summaryAmount: { fontSize: 28, fontWeight: '800', color: '#1E293B', marginBottom: 8 },
    summaryRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    summaryRemaining: { fontSize: 14, fontWeight: '600', color: '#22C55E' },

    // Alert Card
    alertCard: {
        marginHorizontal: 24,
        backgroundColor: '#FFFBEB',
        borderRadius: 16,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#FEF3C7',
        marginBottom: 16,
    },
    alertIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FEF3C7',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    alertContent: { flex: 1 },
    alertTitle: { fontSize: 14, fontWeight: '700', color: '#92400E', marginBottom: 2 },
    alertDesc: { fontSize: 12, color: '#B45309' },

    // Calendar
    calendarCard: {
        marginHorizontal: 24,
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        marginBottom: 20,
    },
    monthNav: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
    },
    navButton: { padding: 8 },
    monthTitle: { fontSize: 17, fontWeight: '700', color: '#1E293B' },
    dayHeaders: { flexDirection: 'row', marginBottom: 8 },
    dayHeader: {
        flex: 1,
        textAlign: 'center',
        fontSize: 11,
        fontWeight: '600',
        color: '#94A3B8',
    },
    calendarGrid: { flexDirection: 'row', flexWrap: 'wrap' },
    dayCell: {
        width: `${100 / 7}%`,
        aspectRatio: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 4,
    },
    dayCellToday: {
        backgroundColor: '#EEF6FF',
        borderRadius: 12,
    },
    dayCellSelected: {
        backgroundColor: '#A68BA8',
        borderRadius: 12,
    },
    dayNumber: { fontSize: 14, fontWeight: '500', color: '#334155' },
    dayNumberToday: { color: '#3B82F6', fontWeight: '700' },
    dayNumberSelected: { color: '#fff', fontWeight: '700' },
    billDot: { marginTop: 2 },
    dot: { width: 5, height: 5, borderRadius: 2.5 },

    // Section
    section: { paddingHorizontal: 24, marginBottom: 20 },
    sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
    sectionTitle: { fontSize: 16, fontWeight: '700', color: '#1E293B', marginBottom: 4 },
    sectionHint: { fontSize: 12, color: '#64748B', marginBottom: 12 },

    // Bill Card
    billCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 14,
        padding: 14,
        marginBottom: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.03,
        shadowRadius: 4,
        elevation: 1,
    },
    billIcon: {
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    billInfo: { flex: 1 },
    billName: { fontSize: 15, fontWeight: '600', color: '#1E293B' },
    billProvider: { fontSize: 12, color: '#64748B', marginTop: 2 },
    billAmount: { fontSize: 16, fontWeight: '700', color: '#1E293B', marginRight: 12 },
    paidButton: { padding: 4 },
    paidButtonDone: {},

    // Recommendation Card
    recCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F0F7F0',
        borderRadius: 12,
        padding: 14,
        marginBottom: 8,
    },
    recInfo: { flex: 1 },
    recName: { fontSize: 14, fontWeight: '600', color: '#1E293B' },
    recPrice: { fontSize: 12, color: '#64748B', marginTop: 2 },
    savingsBadge: {
        backgroundColor: '#D1FAE5',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 10,
    },
    savingsText: { fontSize: 12, fontWeight: '700', color: '#059669' },

    // Bill Row
    billRow: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    billIconSmall: {
        width: 36,
        height: 36,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    billRowInfo: { flex: 1 },
    billRowName: { fontSize: 14, fontWeight: '600', color: '#1E293B' },
    billRowDue: { fontSize: 12, color: '#64748B', marginTop: 2 },
    billRowAmount: { fontSize: 15, fontWeight: '700', color: '#1E293B' },

    // Empty State
    emptyState: {
        alignItems: 'center',
        paddingVertical: 40,
    },
    emptyText: { fontSize: 14, color: '#94A3B8', marginTop: 12 },

    // Tabs
    tabContainer: {
        flexDirection: 'row',
        marginHorizontal: 24,
        backgroundColor: '#F1F5F9',
        borderRadius: 16,
        padding: 4,
        marginBottom: 20,
    },
    tabButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        borderRadius: 12,
        gap: 6,
    },
    tabButtonActive: {
        backgroundColor: '#6B8E67',
    },
    tabText: { fontSize: 14, fontWeight: '600', color: '#64748B' },
    tabTextActive: { color: '#fff' },
    tabBadge: {
        backgroundColor: '#EF4444',
        borderRadius: 10,
        paddingHorizontal: 6,
        paddingVertical: 2,
        marginLeft: 4,
    },
    tabBadgeText: { fontSize: 10, fontWeight: '700', color: '#fff' },

    // Empty Plans State
    emptyPlansState: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
    },
    emptyPlansIcon: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
    },
    emptyPlansTitle: { fontSize: 18, fontWeight: '700', color: '#1E293B', marginBottom: 8 },
    emptyPlansDesc: { fontSize: 14, color: '#64748B', textAlign: 'center', lineHeight: 20, paddingHorizontal: 40 },

    // Plan Cards
    planCard: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: '#fff',
        borderRadius: 16,
        padding: 16,
        marginBottom: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    planIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    planInfo: { flex: 1 },
    planHeader: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 6 },
    planTitle: { fontSize: 15, fontWeight: '700', color: '#1E293B' },
    planCategoryBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
    planCategoryText: { fontSize: 10, fontWeight: '700' },
    planSummary: { fontSize: 13, color: '#64748B', lineHeight: 18, marginBottom: 6 },
    planDate: { fontSize: 11, color: '#94A3B8' },
    planDeleteBtn: { padding: 8, marginLeft: 8 },
    executedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#ECFDF5',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        gap: 4,
    },
    executedText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#10B981',
    },
    executeButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#EEF2FF',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        gap: 4,
        borderWidth: 1,
        borderColor: '#C7D2FE',
    },
    executeButtonText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#4F46E5',
    },
});
