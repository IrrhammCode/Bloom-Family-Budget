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
import { BackButton } from "@/components/ui/back-button";

interface SmartMarketItem {
    name: string;
    original_price: number;
    found_price: number;
    store_link?: string;
    store_name: string;
    pro_tip?: string;
}

interface RenoShopResult {
    items: SmartMarketItem[];
    total_original: number;
    total_found: number;
    summary: string;
}

export default function RenoShopScreen() {
    const router = useRouter();
    const colors = useColors();
    const params = useLocalSearchParams();

    const flatItems: SmartMarketItem[] = [];
    let totalOriginal = 0;
    let totalFound = 0;

    // Parse data from params (expecting material_groups structure flattened)
    try {
        if (params.result) {
            const rawData = JSON.parse(params.result as string);
            // If it's the full plan object with material_groups
            if (rawData.material_groups) {
                rawData.material_groups.forEach((group: any) => {
                    if (group.items) {
                        group.items.forEach((item: any) => {
                            flatItems.push(item);
                        });
                    }
                });
                totalOriginal = rawData.total_original || 0;
                totalFound = rawData.total_found || 0;
            }
        }
    } catch (e) {
        console.log("Error parsing reno shop data", e);
    }

    const totalSavings = totalOriginal - totalFound;
    const savingsPercentage = totalOriginal > 0 ? ((totalSavings / totalOriginal) * 100).toFixed(0) : 0;

    const handleShare = async () => {
        const message = `🛠️ Reno Material Savings Found!\n\nOriginal Quote: $${totalOriginal.toFixed(2)}\nMarket Deals: $${totalFound.toFixed(2)}\nSavings: $${totalSavings.toFixed(2)}\n\n- via Bloom`;
        await Share.share({ message });
    };

    const handleBuy = (url?: string) => {
        if (url) Linking.openURL(url);
    };

    return (
        <PremiumBackground variant="reno">
            <ScreenContainer edges={["top", "left", "right"]} style={{ backgroundColor: 'transparent' }}>
                {/* Header */}
                <View style={styles.header}>
                    <BackButton onPress={() => router.back()} style={{ backgroundColor: colors.surface }} />
                    <Text style={[styles.headerTitle, { color: colors.foreground }]}>Market Deals</Text>
                    <TouchableOpacity onPress={handleShare} style={[styles.shareButton, { backgroundColor: colors.surface }]}>
                        <Ionicons name="share-outline" size={20} color="#4A8290" />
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
                            colors={['#4A8290', '#5E97A6', '#7FB0BE']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.savingsCard}
                        >
                            <View style={styles.savingsIconContainer}>
                                <Ionicons name="hammer-outline" size={32} color="#fff" />
                            </View>
                            <Text style={styles.savingsLabel}>Material Savings</Text>
                            <Text style={styles.savingsValue}>${totalSavings.toFixed(2)}</Text>
                            <View style={styles.savingsBadge}>
                                <Text style={styles.savingsBadgeText}>
                                    {savingsPercentage}% below retail
                                </Text>
                            </View>
                            <View style={styles.savingsRow}>
                                <View style={styles.savingsItem}>
                                    <Text style={styles.savingsItemLabel}>Retail</Text>
                                    <Text style={styles.savingsItemValueStrike}>
                                        ${totalOriginal.toFixed(2)}
                                    </Text>
                                </View>
                                <View style={styles.savingsItem}>
                                    <Text style={styles.savingsItemLabel}>Market</Text>
                                    <Text style={styles.savingsItemValue}>
                                        ${totalFound.toFixed(2)}
                                    </Text>
                                </View>
                            </View>
                        </LinearGradient>
                    </Animated.View>

                    {/* Summary */}
                    <Animated.View entering={FadeInUp.duration(400).delay(100)}>
                        <View style={[styles.summaryCard, { backgroundColor: colors.surface }]}>
                            <Ionicons name="information-circle" size={18} color="#F59E0B" />
                            <Text style={[styles.summaryText, { color: colors.foreground }]}>
                                We found these deals by comparing Bunnings, IKEA, and local suppliers. Prices may vary by location.
                            </Text>
                        </View>
                    </Animated.View>

                    {/* Items List */}
                    <View style={styles.itemsSection}>
                        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
                            Shopping List
                        </Text>

                        {flatItems.map((item, index) => (
                            <Animated.View
                                key={index}
                                entering={FadeInUp.duration(300).delay(150 + index * 50)}
                            >
                                <View style={[styles.itemCard, { backgroundColor: colors.surface }]}>
                                    <View style={styles.itemHeader}>
                                        <View style={styles.itemInfo}>
                                            <Text style={[styles.itemName, { color: colors.foreground }]}>
                                                {item.name}
                                            </Text>
                                            <View style={styles.priceRow}>
                                                <Text style={[styles.originalPrice, { color: colors.muted }]}>
                                                    ${item.original_price?.toFixed(2)}
                                                </Text>
                                                <Ionicons name="arrow-forward" size={14} color={colors.muted} />
                                                <Text style={[styles.foundPrice, { color: '#059669' }]}>
                                                    ${item.found_price.toFixed(2)}
                                                </Text>
                                            </View>
                                        </View>
                                        <View style={styles.storeBadge}>
                                            <Text style={styles.storeText}>{item.store_name}</Text>
                                        </View>
                                    </View>

                                    <View style={[styles.itemFooter, { borderTopColor: colors.border }]}>
                                        <View style={styles.savingsTag}>
                                            <Ionicons name="trending-down" size={14} color="#059669" />
                                            <Text style={styles.savingsTagText}>
                                                Save ${(item.original_price - item.found_price).toFixed(2)}
                                            </Text>
                                        </View>
                                        {item.store_link && (
                                            <TouchableOpacity
                                                style={[styles.buyButton, { backgroundColor: '#4A8290' }]}
                                                onPress={() => handleBuy(item.store_link)}
                                            >
                                                <Text style={styles.buyButtonText}>View Deal</Text>
                                                <Ionicons name="open-outline" size={14} color="#fff" />
                                            </TouchableOpacity>
                                        )}
                                    </View>
                                </View>
                            </Animated.View>
                        ))}
                    </View>

                </ScrollView>

                <FloatingChatButton
                    context="reno"
                    planContext={{
                        total_savings: totalSavings,
                        total_original: totalOriginal,
                        total_found: totalFound
                    }}
                />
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
        shadowColor: '#4A8290',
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
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        padding: 16,
    },
    itemInfo: {
        flex: 1,
        marginRight: 12,
    },
    itemName: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 8,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    originalPrice: {
        fontSize: 14,
        textDecorationLine: 'line-through',
        fontWeight: '500',
    },
    foundPrice: {
        fontSize: 16,
        fontWeight: '700',
    },
    storeBadge: {
        backgroundColor: '#F3E8FF',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    storeText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#7E22CE',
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
        backgroundColor: '#ECFDF5',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    savingsTagText: {
        color: '#059669',
        fontWeight: '600',
        fontSize: 13,
    },
    buyButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
    },
    buyButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 13,
    },
});
