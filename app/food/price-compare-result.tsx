import { useState } from "react";
import { Text, View, TouchableOpacity, StyleSheet, ScrollView, Share, Linking } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import Animated, { FadeInUp, FadeIn } from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";
import { PremiumBackground } from "@/components/ui/premium-background";
import { FloatingChatButton } from "@/components/floating-chat-button";

interface PriceCompareResult {
    items: {
        original_item: string;
        original_price: number;
        alternative_item: string;
        alternative_price: number;
        savings: number;
        store: string;
        store_link?: string;
    }[];
    total_original: number;
    total_savings: number;
    summary: string;
}

export default function PriceCompareResultScreen() {
    const router = useRouter();
    const colors = useColors();
    const params = useLocalSearchParams();

    const result: PriceCompareResult | null = params.result
        ? JSON.parse(params.result as string)
        : null;

    if (!result) {
        return (
            <ScreenContainer style={{ justifyContent: 'center', alignItems: 'center' }}>
                <Text>No results found. Please try again.</Text>
                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={{ color: colors.primary, marginTop: 16 }}>Go Back</Text>
                </TouchableOpacity>
            </ScreenContainer>
        );
    }

    const handleShare = async () => {
        const message = `💰 Grocery Savings Found!\n\nOriginal: $${result.total_original.toFixed(2)}\nWith Alternatives: $${(result.total_original - result.total_savings).toFixed(2)}\nTotal Savings: $${result.total_savings.toFixed(2)}\n\n- via Bloom`;
        await Share.share({ message });
    };

    const handleBuy = (url?: string) => {
        if (url) {
            Linking.openURL(url);
        } else {
            Linking.openURL("https://www.woolworths.com.au");
        }
    };

    const savingsPercentage = ((result.total_savings / result.total_original) * 100).toFixed(0);

    return (
        <PremiumBackground variant="food">
            <ScreenContainer edges={["top", "left", "right"]} style={{ backgroundColor: 'transparent' }}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={[styles.backButton, { backgroundColor: colors.surface }]}>
                        <Ionicons name="arrow-back" size={22} color={colors.foreground} />
                    </TouchableOpacity>
                    <Text style={[styles.headerTitle, { color: colors.foreground }]}>Your Savings</Text>
                    <TouchableOpacity onPress={handleShare} style={[styles.shareButton, { backgroundColor: colors.surface }]}>
                        <Ionicons name="share-outline" size={20} color={colors.primary} />
                    </TouchableOpacity>
                </View>

                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Savings Hero Card */}
                    <Animated.View entering={FadeIn.duration(500)}>
                        <LinearGradient
                            colors={['#5A7D56', '#6B8E67', '#7A9D76']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.savingsCard}
                        >
                            <View style={styles.savingsIconContainer}>
                                <Ionicons name="trending-down" size={32} color="#fff" />
                            </View>
                            <Text style={styles.savingsLabel}>Total Savings Found</Text>
                            <Text style={styles.savingsValue}>${result.total_savings.toFixed(2)}</Text>
                            <View style={styles.savingsBadge}>
                                <Text style={styles.savingsBadgeText}>
                                    {savingsPercentage}% cheaper
                                </Text>
                            </View>
                            <View style={styles.savingsRow}>
                                <View style={styles.savingsItem}>
                                    <Text style={styles.savingsItemLabel}>Was</Text>
                                    <Text style={styles.savingsItemValueStrike}>
                                        ${result.total_original.toFixed(2)}
                                    </Text>
                                </View>
                                <View style={styles.savingsItem}>
                                    <Text style={styles.savingsItemLabel}>Now</Text>
                                    <Text style={styles.savingsItemValue}>
                                        ${(result.total_original - result.total_savings).toFixed(2)}
                                    </Text>
                                </View>
                            </View>
                        </LinearGradient>
                    </Animated.View>

                    {/* Summary */}
                    <Animated.View entering={FadeInUp.duration(400).delay(100)}>
                        <View style={[styles.summaryCard, { backgroundColor: colors.surface }]}>
                            <Ionicons name="bulb" size={18} color="#C49872" />
                            <Text style={[styles.summaryText, { color: colors.foreground }]}>
                                {result.summary}
                            </Text>
                        </View>
                    </Animated.View>

                    {/* Items List */}
                    <View style={styles.itemsSection}>
                        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
                            Item Breakdown
                        </Text>

                        {result.items.map((item, index) => (
                            <Animated.View
                                key={index}
                                entering={FadeInUp.duration(300).delay(150 + index * 50)}
                            >
                                <View style={[styles.itemCard, { backgroundColor: colors.surface }]}>
                                    <View style={styles.itemHeader}>
                                        <View style={styles.itemOriginal}>
                                            <Text style={[styles.itemLabel, { color: colors.muted }]}>Original</Text>
                                            <Text style={[styles.itemName, { color: colors.foreground, textDecorationLine: 'line-through' }]}>
                                                {item.original_item}
                                            </Text>
                                            <Text style={[styles.itemPrice, { color: colors.muted }]}>
                                                ${item.original_price.toFixed(2)}
                                            </Text>
                                        </View>
                                        <View style={styles.arrowContainer}>
                                            <Ionicons name="arrow-forward" size={18} color={colors.primary} />
                                        </View>
                                        <View style={styles.itemAlternative}>
                                            <Text style={[styles.itemLabel, { color: colors.primary }]}>Alternative</Text>
                                            <Text style={[styles.itemName, { color: colors.foreground }]}>
                                                {item.alternative_item}
                                            </Text>
                                            <Text style={[styles.itemPrice, { color: colors.primary, fontWeight: '700' }]}>
                                                ${item.alternative_price.toFixed(2)}
                                            </Text>
                                        </View>
                                    </View>
                                    <View style={[styles.itemFooter, { borderTopColor: colors.border }]}>
                                        <View style={styles.savingsTag}>
                                            <Ionicons name="pricetag" size={14} color="#6B8E67" />
                                            <Text style={styles.savingsTagText}>Save ${item.savings.toFixed(2)}</Text>
                                        </View>
                                        <TouchableOpacity
                                            style={[styles.storeButton, { backgroundColor: colors.primary }]}
                                            onPress={() => handleBuy(item.store_link)}
                                        >
                                            <Text style={styles.storeButtonText}>{item.store}</Text>
                                            <Ionicons name="open-outline" size={14} color="#fff" />
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            </Animated.View>
                        ))}
                    </View>

                    {/* CTA */}
                    <Animated.View entering={FadeInUp.duration(400).delay(500)}>
                        <TouchableOpacity
                            style={[styles.newSearchButton, { borderColor: colors.primary }]}
                            onPress={() => router.replace("/food/price-compare-input")}
                        >
                            <Ionicons name="search" size={18} color={colors.primary} />
                            <Text style={[styles.newSearchText, { color: colors.primary }]}>
                                Compare Another List
                            </Text>
                        </TouchableOpacity>
                    </Animated.View>

                </ScrollView>

                <FloatingChatButton context="food" planContext={result || undefined} />
            </ScreenContainer>
        </PremiumBackground>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 12,
        paddingBottom: 16,
    },
    backButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
    },
    shareButton: {
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 4,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
    },
    scrollView: { flex: 1 },
    scrollContent: { paddingBottom: 150 },

    savingsCard: {
        marginHorizontal: 20,
        borderRadius: 24,
        padding: 24,
        alignItems: 'center',
        marginBottom: 20,
        shadowColor: '#2E7D32',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
    },
    savingsIconContainer: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 12,
    },
    savingsLabel: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.8)',
        marginBottom: 4,
    },
    savingsValue: {
        fontSize: 48,
        fontWeight: '800',
        color: '#fff',
        marginBottom: 8,
    },
    savingsBadge: {
        backgroundColor: 'rgba(255,255,255,0.25)',
        paddingHorizontal: 14,
        paddingVertical: 6,
        borderRadius: 20,
        marginBottom: 20,
    },
    savingsBadgeText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 14,
    },
    savingsRow: {
        flexDirection: 'row',
        gap: 32,
    },
    savingsItem: {
        alignItems: 'center',
    },
    savingsItemLabel: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.7)',
        marginBottom: 2,
    },
    savingsItemValue: {
        fontSize: 20,
        fontWeight: '700',
        color: '#fff',
    },
    savingsItemValueStrike: {
        fontSize: 20,
        fontWeight: '600',
        color: 'rgba(255,255,255,0.6)',
        textDecorationLine: 'line-through',
    },

    summaryCard: {
        marginHorizontal: 20,
        padding: 16,
        borderRadius: 16,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
    },
    summaryText: {
        flex: 1,
        fontSize: 14,
        lineHeight: 20,
    },

    itemsSection: {
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 16,
    },
    itemCard: {
        borderRadius: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        overflow: 'hidden',
    },
    itemHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
    },
    itemOriginal: {
        flex: 1,
    },
    arrowContainer: {
        width: 32,
        alignItems: 'center',
    },
    itemAlternative: {
        flex: 1,
        alignItems: 'flex-end',
    },
    itemLabel: {
        fontSize: 11,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginBottom: 4,
    },
    itemName: {
        fontSize: 14,
        fontWeight: '500',
        marginBottom: 4,
    },
    itemPrice: {
        fontSize: 15,
        fontWeight: '600',
    },
    itemFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderTopWidth: 1,
        backgroundColor: '#FAFAFA',
    },
    savingsTag: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: '#E8F5E9',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    savingsTagText: {
        color: '#2E7D32',
        fontWeight: '600',
        fontSize: 13,
    },
    storeButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
    },
    storeButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 13,
    },

    newSearchButton: {
        marginHorizontal: 20,
        marginTop: 12,
        paddingVertical: 16,
        borderRadius: 14,
        borderWidth: 2,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    newSearchText: {
        fontSize: 16,
        fontWeight: '600',
    },
});
