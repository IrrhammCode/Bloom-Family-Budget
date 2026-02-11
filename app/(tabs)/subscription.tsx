import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, ActivityIndicator, Platform, Linking } from 'react-native';
import { useSubscription } from "@/lib/subscription-provider";
import { useRouter } from "expo-router";
import { Ionicons } from '@expo/vector-icons';
import { PurchasesPackage } from 'react-native-purchases';
import { PremiumBackground } from "@/components/ui/premium-background";
import { useColors } from "@/hooks/use-colors";
import { ScreenContainer } from "@/components/screen-container";
import * as Haptics from 'expo-haptics';

export default function SubscriptionScreen() {
    const {
        offerings,
        isPremium,
        customerInfo,
        purchasePackage,
        restorePurchases,
        isLoading: isProviderLoading
    } = useSubscription();

    const router = useRouter();
    const colors = useColors(); // Hook for dynamic theme consistency
    const [selectedPackage, setSelectedPackage] = useState<PurchasesPackage | null>(null);
    const [isActionLoading, setIsActionLoading] = useState(false);

    // Filter available packages from provider
    const packages = offerings?.availablePackages || [];

    // Auto-select Annual by default if available
    useEffect(() => {
        if (packages.length > 0 && !selectedPackage) {
            const annual = packages.find(p => p.packageType === 'ANNUAL');
            setSelectedPackage(annual || packages[0]);
        }
    }, [packages, selectedPackage]);

    const handlePurchase = async () => {
        if (!selectedPackage) return;
        setIsActionLoading(true);
        try {
            const success = await purchasePackage(selectedPackage);
            if (success) {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                Alert.alert("Welcome to the family! 💚", "You're now a Bloom Premium member. Let's get organized!", [
                    { text: "Yay!", onPress: () => router.back() }
                ]);
            }
        } catch (e: any) {
            if (!e.userCancelled) {
                Alert.alert("Error", e.message || "Purchase failed");
            }
        } finally {
            setIsActionLoading(false);
        }
    };

    const handleRestore = async () => {
        setIsActionLoading(true);
        try {
            const success = await restorePurchases();
            if (success) {
                Alert.alert("Welcome back, lovely! ✨", "Your purchases have been restored.", [
                    { text: "Wonderful", onPress: () => router.back() }
                ]);
            } else {
                Alert.alert("Info", "No active subscription found to restore.");
            }
        } catch (e: any) {
            Alert.alert("Error", e.message);
        } finally {
            setIsActionLoading(false);
        }
    };

    const getPackageLabel = (pkg: PurchasesPackage) => {
        if (pkg.packageType === 'LIFETIME') return 'Lifetime Access';
        if (pkg.packageType === 'ANNUAL') return 'Yearly Plan';
        return 'Monthly Plan';
    };

    const getSavingsLabel = (pkg: PurchasesPackage) => {
        if (pkg.packageType === 'ANNUAL') return 'Save 45%';
        if (pkg.packageType === 'LIFETIME') return 'Best Value';
        return null;
    };

    const isLoading = isProviderLoading || isActionLoading;

    // --- PREMIUM DASHBOARD VIEW ---
    if (isPremium) {
        // Safe access to customer info
        const activeEntitlement = customerInfo?.entitlements?.active?.['premium'];
        const expirationDate = activeEntitlement?.expirationDate;
        const purchaseDate = activeEntitlement?.purchaseDate;

        // Determine plan name safely
        let planName = "Bloom Premium";
        if (activeEntitlement?.productIdentifier?.includes('lifetime')) planName = "Lifetime Access";
        else if (activeEntitlement?.productIdentifier?.includes('yearly')) planName = "Yearly Plan";
        else if (activeEntitlement?.productIdentifier?.includes('monthly')) planName = "Monthly Plan";

        // Format Date
        const formatDate = (dateString: string) => {
            if (!dateString) return "Lifetime";
            try {
                return new Date(dateString).toLocaleDateString('en-US', {
                    year: 'numeric', month: 'long', day: 'numeric'
                });
            } catch (e) { return "N/A"; }
        };

        const handleManageSubscription = () => {
            // Opens iOS Subscriptions or Play Store Subscriptions
            if (Platform.OS === 'ios') {
                Linking.openURL('https://apps.apple.com/account/subscriptions');
            } else {
                Linking.openURL('https://play.google.com/store/account/subscriptions');
            }
        };

        return (
            <PremiumBackground variant="gold">
                <ScreenContainer edges={["top", "bottom"]} style={styles.transparent}>
                    <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>

                        {/* Header */}
                        <View style={styles.header}>
                            <TouchableOpacity onPress={() => router.back()} style={styles.closeButton}>
                                <Ionicons name="close-circle" size={32} color={colors.muted} />
                            </TouchableOpacity>
                            <View style={[styles.iconWrapper, { backgroundColor: '#F0FDF4' }]}>
                                <Ionicons name="star" size={36} color="#4A8290" />
                            </View>
                            <Text style={[styles.title, { color: colors.foreground }]}>You're all set! 🌸</Text>
                            <Text style={[styles.subtitle, { color: colors.muted }]}>
                                Your premium membership is active. Thank you for being part of the Bloom family.
                            </Text>
                        </View>

                        {/* Status Card */}
                        <View style={[styles.statusCard, { backgroundColor: colors.surface }]}>
                            <View style={styles.statusRow}>
                                <Text style={[styles.statusLabel, { color: colors.muted }]}>Current Plan</Text>
                                <Text style={[styles.statusValue, { color: colors.primary }]}>{planName}</Text>
                            </View>
                            <View style={styles.divider} />
                            <View style={styles.statusRow}>
                                <Text style={[styles.statusLabel, { color: colors.muted }]}>Status</Text>
                                <View style={styles.activeBadge}>
                                    <Text style={styles.activeText}>Active</Text>
                                </View>
                            </View>
                            {expirationDate && (
                                <>
                                    <View style={styles.divider} />
                                    <View style={styles.statusRow}>
                                        <Text style={[styles.statusLabel, { color: colors.muted }]}>Renews On</Text>
                                        <Text style={[styles.statusValue, { color: colors.foreground }]}>{formatDate(expirationDate)}</Text>
                                    </View>
                                </>
                            )}
                            {!expirationDate && (
                                <>
                                    <View style={styles.divider} />
                                    <View style={styles.statusRow}>
                                        <Text style={[styles.statusLabel, { color: colors.muted }]}>Access</Text>
                                        <Text style={[styles.statusValue, { color: colors.foreground }]}>Lifetime</Text>
                                    </View>
                                </>
                            )}
                        </View>

                        {/* Actions */}
                        <View style={styles.premiumActions}>
                            <TouchableOpacity
                                style={[styles.actionButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
                                onPress={handleManageSubscription}
                            >
                                <Ionicons name="settings-outline" size={20} color={colors.foreground} />
                                <Text style={[styles.actionButtonText, { color: colors.foreground }]}>Manage Subscription</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.actionButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
                                onPress={() => Linking.openURL('mailto:support@bloom.budget')}
                            >
                                <Ionicons name="mail-outline" size={20} color={colors.foreground} />
                                <Text style={[styles.actionButtonText, { color: colors.foreground }]}>Contact Support</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={[styles.actionButton, { backgroundColor: colors.surface, borderColor: colors.border }]}
                                onPress={() => Linking.openURL('https://bloom.budget/terms')}
                            >
                                <Ionicons name="document-text-outline" size={20} color={colors.foreground} />
                                <Text style={[styles.actionButtonText, { color: colors.foreground }]}>Terms & Privacy</Text>
                            </TouchableOpacity>
                        </View>

                    </ScrollView>
                </ScreenContainer>
            </PremiumBackground>
        );
    }

    return (
        <PremiumBackground variant="gold">
            <ScreenContainer edges={["top", "bottom"]} style={styles.transparent}>
                <ScrollView contentContainerStyle={styles.contentContainer} showsVerticalScrollIndicator={false}>

                    {/* Header with Close Button */}
                    <View style={styles.header}>
                        <TouchableOpacity onPress={() => router.back()} style={styles.closeButton}>
                            <Ionicons name="close-circle" size={32} color={colors.muted} />
                        </TouchableOpacity>
                        <View style={[styles.iconWrapper, { backgroundColor: colors.background }]}>
                            <Ionicons name="diamond" size={36} color={colors.primary} />
                        </View>
                        <Text style={[styles.title, { color: colors.foreground }]}>Treat Yourself to Premium 🌸</Text>
                        <Text style={[styles.subtitle, { color: colors.muted }]}>
                            Invest in peace of mind with unlimited meal plans, reno tools, and financial clarity.
                        </Text>
                    </View>

                    {/* Feature List */}
                    <View style={[styles.features, { backgroundColor: colors.surface }]}>
                        <FeatureRow icon="wallet" text="Unlimited Wallet & Transactions" color={colors.primary} textColor={colors.foreground} />
                        <FeatureRow icon="restaurant" text="AI Meal Plans & Grocery Lists" color={colors.primary} textColor={colors.foreground} />
                        <FeatureRow icon="home" text="Renovation Cost Estimator" color={colors.primary} textColor={colors.foreground} />
                        <FeatureRow icon="analytics" text="Smart Financial Insights" color={colors.primary} textColor={colors.foreground} />
                    </View>

                    {/* Packages */}
                    {isProviderLoading ? (
                        <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 40 }} />
                    ) : (
                        <View style={styles.packagesContainer}>
                            {packages.length === 0 && (
                                <View style={[styles.errorContainer, { backgroundColor: colors.surface }]}>
                                    <Text style={[styles.errorText, { color: colors.error }]}>
                                        No products found. {"\n"}
                                        (If running on Simulator, verify 'Mock Mode' is active in Provider)
                                    </Text>
                                </View>
                            )}

                            {packages.map((pkg, index) => {
                                const isSelected = selectedPackage?.identifier === pkg.identifier;
                                const savings = getSavingsLabel(pkg);

                                return (
                                    <TouchableOpacity
                                        key={index}
                                        style={[
                                            styles.packageCard,
                                            {
                                                borderColor: isSelected ? colors.primary : colors.border,
                                                backgroundColor: isSelected ? colors.background : colors.surface
                                            }
                                        ]}
                                        onPress={() => setSelectedPackage(pkg)}
                                    >
                                        <View style={styles.packageInfo}>
                                            <Text style={[styles.packageTitle, { color: colors.foreground }]}>
                                                {getPackageLabel(pkg)}
                                            </Text>
                                            <Text style={[styles.packagePrice, { color: colors.primary }]}>
                                                {pkg.product.priceString}
                                            </Text>
                                            {pkg.packageType === 'ANNUAL' && (
                                                <Text style={[styles.trialText, { color: colors.accent }]}>
                                                    7-day free trial
                                                </Text>
                                            )}
                                        </View>
                                        {savings && (
                                            <View style={[styles.badge, { backgroundColor: colors.accent }]}>
                                                <Text style={styles.badgeText}>
                                                    {savings}
                                                </Text>
                                            </View>
                                        )}
                                        <View style={[
                                            styles.radio,
                                            {
                                                borderColor: isSelected ? colors.primary : colors.muted,
                                                backgroundColor: isSelected ? colors.primary : 'transparent'
                                            }
                                        ]}>
                                            {isSelected && <View style={styles.radioInner} />}
                                        </View>
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    )}

                    {/* Actions */}
                    <View style={styles.footer}>
                        <TouchableOpacity
                            style={[
                                styles.subscribeButton,
                                { backgroundColor: (!selectedPackage || isLoading) ? colors.border : colors.primary }
                            ]}
                            onPress={handlePurchase}
                            disabled={isLoading || !packages.length}
                        >
                            <Text style={styles.subscribeButtonText}>
                                {isLoading ? "Processing..." : "Subscribe Now"}
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity onPress={handleRestore} disabled={isLoading}>
                            <Text style={[styles.restoreText, { color: colors.muted }]}>Restore Purchases</Text>
                        </TouchableOpacity>

                        <Text style={[styles.disclaimer, { color: colors.muted }]}>
                            Subscription automatically renews unless auto-renew is turned off at least 24-hours before the end of the current period.
                        </Text>
                    </View>
                </ScrollView>
            </ScreenContainer>
        </PremiumBackground>
    );
}

function FeatureRow({ icon, text, color, textColor }: { icon: any, text: string, color: string, textColor: string }) {
    return (
        <View style={styles.featureRow}>
            <Ionicons name="checkmark-circle" size={20} color={color} style={{ marginRight: 12 }} />
            <Text style={[styles.featureText, { color: textColor }]}>{text}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    transparent: {
        backgroundColor: 'transparent',
    },
    contentContainer: {
        padding: 24,
        paddingBottom: 40,
    },
    header: {
        alignItems: 'center',
        marginBottom: 32,
        marginTop: 20,
    },
    closeButton: {
        position: 'absolute',
        top: -20,
        right: 0,
        zIndex: 10,
        padding: 4,
    },
    iconWrapper: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    title: {
        fontSize: 24,
        fontWeight: '800',
        textAlign: 'center',
        marginBottom: 8,
        fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    },
    subtitle: {
        fontSize: 15,
        textAlign: 'center',
        lineHeight: 22,
        paddingHorizontal: 20,
    },
    features: {
        marginBottom: 32,
        gap: 12,
        padding: 24,
        borderRadius: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 1,
    },
    featureRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    featureText: {
        fontSize: 15,
        fontWeight: '500',
    },
    packagesContainer: {
        gap: 12,
        marginBottom: 32,
    },
    errorContainer: {
        padding: 20,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 20,
    },
    errorText: {
        textAlign: 'center',
        fontSize: 13,
    },
    packageCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        paddingVertical: 20,
        borderRadius: 20,
        borderWidth: 2, // Thicker border for better selection visibility
    },
    packageInfo: {
        flex: 1,
    },
    packageTitle: {
        fontSize: 16,
        fontWeight: '600',
    },
    packagePrice: {
        fontSize: 20,
        fontWeight: '700',
        marginTop: 4,
        fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif',
    },
    trialText: {
        fontSize: 13,
        fontWeight: '700',
        marginTop: 4,
    },
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        marginRight: 12,
    },
    badgeText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#fff',
    },
    radio: {
        width: 22,
        height: 22,
        borderRadius: 11,
        borderWidth: 2,
        justifyContent: 'center',
        alignItems: 'center',
    },
    radioInner: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#fff',
    },
    footer: {
        gap: 16,
    },
    subscribeButton: {
        paddingVertical: 18,
        borderRadius: 24, // Pill shape
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 6,
    },
    subscribeButtonText: {
        color: '#fff',
        fontSize: 17,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    restoreText: {
        textAlign: 'center',
        fontSize: 14,
        fontWeight: '600',
    },
    disclaimer: {
        textAlign: 'center',
        fontSize: 11,
        lineHeight: 16,
        paddingHorizontal: 10,
    },
    // Premium Dashboard Styles
    statusCard: {
        borderRadius: 24,
        padding: 24,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    statusRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 4,
    },
    statusLabel: {
        fontSize: 15,
        fontWeight: '500',
    },
    statusValue: {
        fontSize: 16,
        fontWeight: '700',
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(0,0,0,0.05)',
        marginVertical: 16,
    },
    activeBadge: {
        backgroundColor: '#DCFCE7',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#86EFAC',
    },
    activeText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#166534',
    },
    premiumActions: {
        gap: 12,
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        gap: 12,
    },
    actionButtonText: {
        fontSize: 15,
        fontWeight: '600',
    },
});
