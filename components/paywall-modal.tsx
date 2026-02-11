import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet, ScrollView, ActivityIndicator, Alert, Linking, useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';
import { useColors } from '@/hooks/use-colors';
import { useSubscription } from '@/lib/subscription-provider';
import { PurchasesPackage } from 'react-native-purchases';
import Animated, { FadeInUp, FadeIn } from 'react-native-reanimated';
import { PremiumBackground } from './ui/premium-background';
import { GradientButton } from './ui/gradient-button';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer } from './screen-container';
import { LinearGradient } from 'expo-linear-gradient';

interface PaywallModalProps {
    visible: boolean;
    onClose: () => void;
    featureToUnlock?: string;
    onProceed?: () => void;
}

export function PaywallModal({ visible, onClose, featureToUnlock = "Premium Features", onProceed }: PaywallModalProps) {
    const colors = useColors();
    const { width } = useWindowDimensions();
    const { offerings, purchasePackage, restorePurchases, isLoading, isPremium } = useSubscription();
    const [purchasing, setPurchasing] = useState(false);
    // Mock selection for UI demo (string IDs: MONTHLY, SIX_MONTH, ANNUAL)
    const [selectedPackage, setSelectedPackage] = useState<string>('ANNUAL');

    // Effect disabled for manual mock UI
    // React.useEffect(() => { ... }, [offerings]);

    const handlePurchase = async () => {
        if (purchasing) return;
        setPurchasing(true);

        try {
            // 1. Find the selected package directly by identifier
            const pack = offerings?.availablePackages.find(p => p.identifier === selectedPackage)
                || offerings?.availablePackages[0]; // Fallback to first available

            if (pack) {
                const success = await purchasePackage(pack);
                if (success) {
                    Alert.alert("Welcome to the Community! 🌿", "You are now a Premium Bloom.");
                    // The modal will re-render with the success state
                }
            } else {
                // 2. Mock Fallback (e.g. if no internet or offerings failed to load)
                setTimeout(() => {
                    Alert.alert("Welcome to the Community! 🌿", "You are now a Premium Bloom.");
                    // For demo purposes, we'll proceed.
                    setPurchasing(false);
                    onClose();
                    if (onProceed) onProceed();
                }, 1500);
            }
        } catch (e) {
            console.warn("Purchase error", e);
            Alert.alert("Error", "Could not complete purchase. Please try again.");
        } finally {
            setPurchasing(false);
        }
    };

    const handleRestore = async () => {
        setPurchasing(true);
        const success = await restorePurchases();
        if (success) {
            Alert.alert("Restored", "Your purchases have been restored.");
        } else {
            Alert.alert("Not Found", "No active subscription found to restore.");
        }
        setPurchasing(false);
    };

    if (isPremium) {
        return (
            <Modal
                visible={visible}
                animationType="slide"
                presentationStyle="pageSheet"
                onRequestClose={onClose}
            >
                <View style={{ flex: 1, backgroundColor: colors.background }}>
                    <LinearGradient
                        colors={['#F0FDF4', '#FFFFFF']}
                        style={StyleSheet.absoluteFillObject}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    />

                    <ScreenContainer edges={['top', 'bottom', 'left', 'right']} style={styles.container}>
                        <View style={styles.header}>
                            <TouchableOpacity onPress={onClose} style={[styles.closeBtn, { backgroundColor: colors.surface }]}>
                                <Ionicons name="close" size={20} color={colors.foreground} />
                            </TouchableOpacity>
                        </View>

                        <View style={[styles.container, { justifyContent: 'center', alignItems: 'center', paddingHorizontal: 30 }]}>
                            <Animated.View entering={FadeInUp.duration(600)} style={{ alignItems: 'center' }}>
                                <View style={styles.successIconContainer}>
                                    <LinearGradient
                                        colors={['#4A8290', '#2C555E']}
                                        style={StyleSheet.absoluteFillObject}
                                    />
                                    <Ionicons name="star" size={40} color="#FFF" />
                                </View>

                                <Text style={[styles.heroTitle, { color: colors.foreground, marginTop: 24, fontSize: 28 }]}>
                                    You're a <Text style={{ color: '#4A8290' }}>Premium</Text> Bloom!
                                </Text>
                                <Text style={[styles.heroSubtitle, { color: colors.muted, marginTop: 12, marginBottom: 40 }]}>
                                    Thank you for supporting our mission. You have full access to all AI features.
                                </Text>

                                <GradientButton
                                    label="Continue to App"
                                    onPress={() => {
                                        onClose();
                                        if (onProceed) onProceed();
                                    }}
                                    variant="primary"
                                />
                            </Animated.View>
                        </View>
                    </ScreenContainer>
                </View>
            </Modal>
        );
    }

    return (
        <Modal
            visible={visible}
            animationType="slide"
            presentationStyle="pageSheet"
            onRequestClose={onClose}
        >
            <View style={{ flex: 1, backgroundColor: colors.background }}>
                <ScrollView
                    style={{ flex: 1 }}
                    contentContainerStyle={{ paddingBottom: 40 }}
                    showsVerticalScrollIndicator={false}
                    bounces={false}
                >
                    {/* Premium Hero - Full Width Banner */}
                    <View style={styles.heroBannerContainer}>
                        <Image
                            source={require("../assets/images/premium/hero.png")}
                            style={styles.heroBanner}
                            contentFit="cover"
                        />
                        <LinearGradient
                            colors={['transparent', 'rgba(255,255,255,0.9)', colors.background]}
                            locations={[0, 0.7, 1]}
                            style={styles.heroGradient}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 0, y: 1 }}
                        />
                        <View style={styles.heroTextContainer}>
                            <Text style={[styles.heroTitle, { color: colors.foreground }]}>
                                Unlock Full <Text style={{ color: '#4A8290' }}>Potential</Text>
                            </Text>
                            <Text style={[styles.heroSubtitle, { color: colors.muted }]}>
                                Join 2,000+ mums saving money & building wealth.
                            </Text>
                        </View>
                    </View>

                    <View style={styles.contentSection}>
                        {/* Value Props Grid */}
                        <Animated.View entering={FadeInUp.duration(600).delay(200)} style={styles.benefitsGrid}>
                            <BenefitRow
                                icon="restaurant-outline"
                                title="AI Meal Plans"
                                desc="Save $200/mo on groceries"
                                color="#5E8259"
                            />
                            <BenefitRow
                                icon="hammer-outline"
                                title="Reno Planner"
                                desc="Expert DIY guides & budgets"
                                color="#B08050"
                            />
                            <BenefitRow
                                icon="trending-up-outline"
                                title="Investing"
                                desc="Grow family wealth passively"
                                color="#4A8290"
                            />
                        </Animated.View>

                        {/* Plans Selection - Dynamic */}
                        <Animated.View entering={FadeInUp.duration(600).delay(400)} style={styles.plansContainer}>
                            {offerings?.availablePackages.map((pkg) => {
                                const isSelected = selectedPackage === pkg.identifier;
                                const isBestValue = pkg.packageType === 'ANNUAL' || pkg.packageType === 'LIFETIME';

                                return (
                                    <TouchableOpacity
                                        key={pkg.identifier}
                                        style={[
                                            styles.planCard,
                                            isSelected && styles.selectedPlan
                                        ]}
                                        onPress={() => setSelectedPackage(pkg.identifier)}
                                        activeOpacity={0.9}
                                    >
                                        {isBestValue && (
                                            <View style={[styles.bestValueBadge, { backgroundColor: '#4A8290' }]}>
                                                <Text style={styles.bestValueText}>BEST VALUE</Text>
                                            </View>
                                        )}
                                        <View style={styles.planContent}>
                                            <View style={{ flex: 1 }}>
                                                <Text style={[styles.planName, { color: colors.foreground }]}>
                                                    {pkg.product.title}
                                                </Text>
                                                <Text style={[styles.planDesc, { color: colors.muted }]}>
                                                    {pkg.product.description}
                                                </Text>
                                            </View>
                                            <View style={{ alignItems: 'flex-end', minWidth: 80 }}>
                                                <Text style={[styles.planPrice, { color: colors.foreground }]}>
                                                    {pkg.product.priceString}
                                                </Text>
                                                {pkg.packageType === 'MONTHLY' && (
                                                    <Text style={[styles.breakdownText, { color: colors.muted }]}>/mo</Text>
                                                )}
                                                {pkg.packageType === 'ANNUAL' && (
                                                    <Text style={[styles.breakdownText, { color: '#16A34A' }]}>/year</Text>
                                                )}
                                            </View>
                                        </View>
                                    </TouchableOpacity>
                                );
                            })}
                            {(!offerings?.availablePackages || offerings.availablePackages.length === 0) && (
                                <Text style={{ textAlign: 'center', color: colors.muted, marginVertical: 20 }}>
                                    No plans available. Please check your internet connection.
                                </Text>
                            )}
                        </Animated.View>

                        {/* CTA */}
                        <Animated.View entering={FadeInUp.duration(600).delay(500)} style={{ marginTop: 24 }}>
                            <GradientButton
                                label={purchasing ? "Processing..." : "Start My Free Trial"}
                                onPress={handlePurchase}
                                disabled={purchasing || isLoading}
                                variant="primary"
                            />
                            <Text style={[styles.guarantee, { color: colors.muted }]}>
                                100% Money-back guarantee if not satisfied.
                            </Text>
                        </Animated.View>

                        {/* Footer */}
                        <View style={styles.footerLinks}>
                            <TouchableOpacity onPress={handleRestore}>
                                <Text style={styles.linkText}>Restore</Text>
                            </TouchableOpacity>
                            <Text style={styles.linkDot}>•</Text>
                            <TouchableOpacity onPress={() => Linking.openURL('#')}>
                                <Text style={styles.linkText}>Terms</Text>
                            </TouchableOpacity>
                            <Text style={styles.linkDot}>•</Text>
                            <TouchableOpacity onPress={() => Linking.openURL('#')}>
                                <Text style={styles.linkText}>Privacy</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>

                {/* Close Button Absolute - Only for non-premium view */}
                <View style={[styles.header, { position: 'absolute', top: 10, right: 0, zIndex: 10 }]}>
                    <TouchableOpacity onPress={onClose} style={[styles.closeBtn, { backgroundColor: 'rgba(255,255,255,0.9)' }]}>
                        <Ionicons name="close" size={20} color="#000" />
                    </TouchableOpacity>
                </View>

                {(purchasing || isLoading) && (
                    <View style={styles.loadingOverlay}>
                        <ActivityIndicator size="large" color={colors.primary} />
                    </View>
                )}
            </View>
        </Modal>
    );
}

function BenefitRow({ icon, title, desc, color }: { icon: any, title: string, desc: string, color: string }) {
    return (
        <View style={styles.benefitRow}>
            <View style={[styles.benefitIcon, { backgroundColor: color + '15' }]}>
                <Ionicons name={icon} size={20} color={color} />
            </View>
            <View style={{ flex: 1 }}>
                <Text style={styles.benefitTitle}>{title}</Text>
                <Text style={styles.benefitDesc}>{desc}</Text>
            </View>
            <Ionicons name="checkmark" size={16} color="#4A8290" style={{ opacity: 0.5 }} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    header: { padding: 20, alignItems: 'flex-end' },
    closeBtn: {
        width: 32, height: 32, borderRadius: 16,
        alignItems: 'center', justifyContent: 'center',
        shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 4, elevation: 2
    },

    // Hero Banner Styles
    heroBannerContainer: {
        width: '100%',
        height: 320,
        position: 'relative',
        marginBottom: 20,
    },
    heroBanner: {
        width: '100%',
        height: '100%',
    },
    heroGradient: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 240,
    },
    heroTextContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        paddingHorizontal: 24,
        paddingBottom: 24,
        alignItems: 'center',
    },
    heroTitle: {
        fontSize: 32, fontFamily: 'PlusJakartaSans_800ExtraBold',
        textAlign: 'center', marginBottom: 8, letterSpacing: -0.5,
    },
    heroSubtitle: {
        fontSize: 16, fontFamily: 'PlusJakartaSans_500Medium',
        textAlign: 'center', lineHeight: 24, paddingHorizontal: 10
    },

    contentSection: {
        paddingHorizontal: 24,
    },

    benefitsGrid: { gap: 12, marginBottom: 32 },
    benefitRow: {
        flexDirection: 'row', alignItems: 'center', gap: 12,
        backgroundColor: '#F9FAFB', padding: 12, borderRadius: 16,
        borderWidth: 1, borderColor: '#F3F4F6'
    },
    benefitIcon: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
    benefitTitle: { fontSize: 15, fontFamily: 'PlusJakartaSans_700Bold', color: '#1F2937', marginBottom: 2 },
    benefitDesc: { fontSize: 13, fontFamily: 'PlusJakartaSans_500Medium', color: '#6B7280' },

    plansContainer: { gap: 12 },
    planCard: {
        borderRadius: 16, padding: 20,
        position: 'relative',
        backgroundColor: '#FFF',
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    selectedPlan: {
        backgroundColor: '#F0FDF4',
        borderColor: '#4A8290',
        borderWidth: 2,
    },
    bestValueBadge: {
        position: 'absolute', top: -10, right: 20,
        backgroundColor: '#16A34A', paddingHorizontal: 8, paddingVertical: 4,
        borderRadius: 8,
    },
    bestValueText: { color: '#FFF', fontSize: 10, fontWeight: '800' },

    saveBadge: {
        position: 'absolute', top: -10, right: 20,
        backgroundColor: '#F59E0B', paddingHorizontal: 8, paddingVertical: 4,
        borderRadius: 8,
    },
    saveText: { color: '#FFF', fontSize: 10, fontWeight: '800' },

    planContent: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    planName: { fontSize: 16, fontWeight: '700' },
    planDesc: { fontSize: 13, marginTop: 2 },
    planPrice: { fontSize: 20, fontWeight: '800' },
    breakdownText: { fontSize: 12, fontWeight: '500', marginTop: 2 },

    guarantee: { textAlign: 'center', fontSize: 12, marginTop: 12 },

    footerLinks: {
        flexDirection: 'row', justifyContent: 'center', marginTop: 32, gap: 8
    },
    linkText: { fontSize: 12, color: '#9CA3AF' },
    linkDot: { fontSize: 12, color: '#E5E7EB' },

    loadingOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(255,255,255,0.8)',
        alignItems: 'center', justifyContent: 'center'
    },

    successIconContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        marginBottom: 20,
        shadowColor: "#4A8290",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    }
});
