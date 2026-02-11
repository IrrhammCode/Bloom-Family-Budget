import { useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { PremiumBackground } from "@/components/ui/premium-background";
import { ScreenHero } from "@/components/ui/screen-hero";
import { useFinancial, Transaction } from "@/lib/financial-context";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInUp, FadeInRight } from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";

export default function WalletScreen() {
    const router = useRouter();
    const colors = useColors();
    const { state } = useFinancial();
    const { walletBalance, transactions } = state.profile;

    // Filter to last 50 transactions
    const recentTransactions = transactions.slice(0, 50);

    const getIconForCategory = (cat: Transaction['category']) => {
        switch (cat) {
            case 'bill': return { icon: "flash", color: "#F59E0B", bg: "#FEF3C7" };
            case 'food': return { icon: "nutrition", color: "#166534", bg: "#DCFCE7" };
            case 'daily': return { icon: "cafe", color: "#DB2777", bg: "#FCE7F3" };
            case 'reno': return { icon: "construct", color: "#4F46E5", bg: "#E0E7FF" };
            case 'income': return { icon: "wallet", color: "#059669", bg: "#D1FAE5" };
            default: return { icon: "card", color: "#64748B", bg: "#F1F5F9" };
        }
    };

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    };

    return (
        <PremiumBackground variant="investing">
            <ScreenContainer edges={["top", "bottom"]} style={styles.container}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <Ionicons name="arrow-back" size={24} color="#1F2937" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Financial Activity</Text>
                    <View style={{ width: 40 }} />
                </View>

                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                    {/* Simple Balance Summary */}
                    <Animated.View entering={FadeInUp.duration(600)} style={styles.balanceSummary}>
                        <Text style={styles.balanceLabel}>Current Balance</Text>
                        <Text style={styles.balanceAmount}>${walletBalance.toLocaleString()}</Text>
                    </Animated.View>

                    {/* Analytics Entry */}
                    <Animated.View entering={FadeInUp.duration(600).delay(100)} style={styles.insightSection}>
                        <TouchableOpacity style={styles.insightCard} onPress={() => router.push("/analytics")}>
                            <View style={[styles.insightIcon, { backgroundColor: '#DBEAFE' }]}>
                                <Ionicons name="pie-chart" size={24} color="#3B82F6" />
                            </View>
                            <View style={styles.insightContent}>
                                <Text style={styles.insightTitle}>Spending Insights</Text>
                                <Text style={styles.insightDesc}>View detailed trends & savings opportunities</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
                        </TouchableOpacity>
                    </Animated.View>

                    {/* Transaction History */}
                    <View style={styles.historySection}>
                        <Text style={styles.sectionTitle}>History</Text>

                        {recentTransactions.length === 0 ? (
                            <View style={styles.emptyState}>
                                <Ionicons name="receipt-outline" size={48} color="#94A3B8" />
                                <Text style={styles.emptyText}>No transactions yet</Text>
                            </View>
                        ) : (
                            recentTransactions.map((item, index) => {
                                const { icon, color, bg } = getIconForCategory(item.category);
                                const isIncome = item.category === 'income';
                                return (
                                    <Animated.View
                                        key={item.id}
                                        entering={FadeInUp.duration(400).delay(200 + index * 50)}
                                        style={styles.txnItem}
                                    >
                                        <View style={[styles.txnIcon, { backgroundColor: bg }]}>
                                            <Ionicons name={icon as any} size={20} color={color} />
                                        </View>
                                        <View style={styles.txnInfo}>
                                            <Text style={styles.txnDesc}>{item.description}</Text>
                                            <Text style={styles.txnDate}>{formatDate(item.date)}</Text>
                                        </View>
                                        <Text style={[styles.txnAmount, { color: isIncome ? '#059669' : '#1F2937' }]}>
                                            {isIncome ? '+' : '-'}${item.amount.toFixed(2)}
                                        </Text>
                                    </Animated.View>
                                );
                            })
                        )}
                    </View>
                </ScrollView>
            </ScreenContainer>
        </PremiumBackground>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: 'transparent' },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 12,
    },
    backBtn: {
        width: 40, height: 40, borderRadius: 20,
        backgroundColor: '#FFF',
        alignItems: 'center', justifyContent: 'center',
        shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 4, elevation: 2
    },
    headerTitle: { fontSize: 18, fontWeight: '700', color: '#1F2937' },
    scrollContent: { paddingHorizontal: 20, paddingBottom: 40 },

    balanceSummary: {
        alignItems: 'center',
        marginVertical: 24,
    },
    balanceLabel: { fontSize: 14, color: '#64748B', marginBottom: 4, letterSpacing: 0.5 },
    balanceAmount: { fontSize: 36, fontWeight: '800', color: '#1E293B' },

    insightSection: { marginBottom: 30 },
    insightCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF',
        borderRadius: 20,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 4,
    },
    insightIcon: {
        width: 48, height: 48,
        borderRadius: 16,
        alignItems: 'center', justifyContent: 'center',
        marginRight: 16
    },
    insightContent: { flex: 1 },
    insightTitle: { fontSize: 16, fontWeight: '700', color: '#1E293B' },
    insightDesc: { fontSize: 13, color: '#64748B', marginTop: 2 },

    historySection: {},
    sectionTitle: { fontSize: 18, fontWeight: '700', color: '#1F2937', marginBottom: 16 },
    emptyState: { alignItems: 'center', paddingVertical: 40, opacity: 0.5 },
    emptyText: { marginTop: 12, fontSize: 14, color: '#64748B' },

    txnItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#FFF',
        borderRadius: 16,
        marginBottom: 12,
        shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.03, shadowRadius: 6, elevation: 1
    },
    txnIcon: { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
    txnInfo: { flex: 1 },
    txnDesc: { fontSize: 15, fontWeight: '600', color: '#1F2937', marginBottom: 2 },
    txnDate: { fontSize: 12, color: '#94A3B8' },
    txnAmount: { fontSize: 16, fontWeight: '700' },
});
