import { useState, useEffect } from "react";
import { Text, View, StyleSheet, ScrollView, ActivityIndicator, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";
import Animated, { FadeInUp } from "react-native-reanimated";
import { ScreenContainer } from "@/components/screen-container";
import { PremiumBackground } from "@/components/ui/premium-background";
import { ScreenHero } from "@/components/ui/screen-hero";
import { SectionTitle } from "@/components/ui/section-title";
import { GradientButton } from "@/components/ui/gradient-button";
import { useMission } from "@/lib/mission-context";
import { useFinancial } from "@/lib/financial-context";
import { API } from "@/lib/api"; // Standalone API
import { PaywallModal } from "@/components/paywall-modal";
import { useSubscription } from "@/lib/subscription-provider";
import { useApp } from "@/lib/app-context";
import { FloatingChatButton } from "@/components/floating-chat-button";

// Fallback data if AI fails

// Dynamic Fallback Generator
const getFallbackPlan = (room: string, budget: number) => {
    const r = room.toLowerCase();

    // Kitchen Plan
    if (r.includes("kitchen")) {
        return {
            title: "Kitchen Refresh Kit",
            skill_badge: "Beginner Friendly",
            pro_tip: "Focus on handles and lighting for the biggest impact with the least effort.",
            material_groups: [
                {
                    title: "Quick Wins (Under $100)",
                    items: [
                        { name: "Matte Black Cupboard Handles (20 pack)", original_price: 45, found_price: 24, store_name: "Bunnings", pro_tip: "Trade pack usually 40% cheaper", image: require("../../assets/images/reno-items/tools.png") },
                        { name: "Peel & Stick Backsplash Tiles", original_price: 89, found_price: 55, store_name: "Kmart", pro_tip: "Great specifically for rental properties", image: require("../../assets/images/reno-items/flooring.png") },
                    ]
                },
                {
                    title: "Weekend Projects",
                    items: [
                        { name: "Dulux Renovation Range Cabinet Paint", original_price: 95, found_price: 79, store_name: "Bunnings", pro_tip: "Check the 'mis-tint' section first", image: require("../../assets/images/reno-items/paint.png") },
                        { name: "Floating Timber Shelves", original_price: 120, found_price: 85, store_name: "IKEA", pro_tip: "Look for LACK series", image: require("../../assets/images/reno-items/tools.png") }
                    ]
                }
            ],
            total_cost: 243
        };
    }

    // Bathroom Plan
    if (r.includes("bath") || r.includes("toilet")) {
        return {
            title: "Spa Sanitary Refresh",
            skill_badge: "Intermediate",
            pro_tip: "Updating taps and shower heads instantly modernizes a bathroom without plumbing work.",
            material_groups: [
                {
                    title: "Fixtures & Hardware",
                    items: [
                        { name: "Chrome Basin Mixer Tap", original_price: 120, found_price: 89, store_name: "Bunnings", pro_tip: "Check WELS rating for water savings", image: require("../../assets/images/reno-items/taps.png") },
                        { name: "Rainfall Shower Head (Universal Fit)", original_price: 85, found_price: 45, store_name: "Methven (Sale)", pro_tip: "Easy screw-on installation", image: require("../../assets/images/reno-items/taps.png") }
                    ]
                },
                {
                    title: "Styling",
                    items: [
                        { name: "Bamboo Bath Caddy", original_price: 45, found_price: 15, store_name: "Kmart", pro_tip: "Budget luxury touch", image: require("../../assets/images/reno-items/lighting.png") },
                        { name: "Large Round Mirror", original_price: 150, found_price: 65, store_name: "Target", pro_tip: "Makes room look double the size", image: require("../../assets/images/reno-items/lighting.png") }
                    ]
                }
            ],
            total_cost: 214
        };
    }

    // Bedroom Plan
    if (r.includes("bed")) {
        return {
            title: "Cozy Sanctuary Makeover",
            skill_badge: "Easy DIY",
            pro_tip: "Paint and textiles are the cheapest way to transform a bedroom.",
            material_groups: [
                {
                    title: "Walls & Windows",
                    items: [
                        { name: "Blockout Curtains (Pair)", original_price: 120, found_price: 75, store_name: "Spotlight", pro_tip: "Wait for 40% off sales (monthly)", image: require("../../assets/images/reno-items/paint.png") },
                        { name: "Feature Wall Paint (4L)", original_price: 85, found_price: 68, store_name: "Bunnings (British Paints)", pro_tip: "Low sheen hides imperfections", image: require("../../assets/images/reno-items/paint.png") }
                    ]
                },
                {
                    title: "Decor",
                    items: [
                        { name: "Large Jute Rug", original_price: 199, found_price: 89, store_name: "Kmart", pro_tip: "Hard wearing and trendy", image: require("../../assets/images/reno-items/flooring.png") },
                        { name: "Bedside Lamps (x2)", original_price: 80, found_price: 40, store_name: "IKEA", pro_tip: "Warm light bulbs included", image: require("../../assets/images/reno-items/lighting.png") }
                    ]
                }
            ],
            total_cost: 272
        };
    }

    // Living Room / Default
    return {
        title: "Living Area Lift",
        skill_badge: "Styling Focus",
        pro_tip: "Lighting and rugs define separate zones in an open plan living area.",
        material_groups: [
            {
                title: "Lighting & Ambience",
                items: [
                    { name: "Floor Lamp (Arched)", original_price: 140, found_price: 69, store_name: "Kmart", pro_tip: "Designer look for less", image: require("../../assets/images/reno-items/lighting.png") },
                    { name: "Smart LED Bulbs (Wait for Sale)", original_price: 90, found_price: 55, store_name: "Bunnings (Arlec)", pro_tip: "Connects to phone app", image: require("../../assets/images/reno-items/lighting.png") }
                ]
            },
            {
                title: "Soft Furnishings",
                items: [
                    { name: "Textured Throw Rugs", original_price: 50, found_price: 25, store_name: "Target", pro_tip: "Adds texture instantly", image: require("../../assets/images/reno-items/flooring.png") },
                    { name: "Cushion Covers (Set of 4)", original_price: 60, found_price: 30, store_name: "IKEA", pro_tip: "Reuse existing inserts", image: require("../../assets/images/reno-items/tools.png") }
                ]
            }
        ],
        total_cost: 179
    };
};



export default function RenoPlanScreen() {
    const router = useRouter();
    const { state: missionState } = useMission();
    const { isPremium } = useSubscription();
    const { state, incrementUsage } = useApp();
    const { deductFunds, addPlan } = useFinancial();
    const data = missionState.activeMission?.data || {};

    const [showPaywall, setShowPaywall] = useState(false);
    const [isSaved, setIsSaved] = useState(false);
    const params = useLocalSearchParams();

    // Manual loading state for AI generation
    const [isLoading, setIsLoading] = useState(false);
    const [aiPlan, setAiPlan] = useState<any>(null);

    // Generate plan logic
    useEffect(() => {
        // Check for passed plan first
        if (params.plan) {
            try {
                const parsedPlan = typeof params.plan === 'string' ? JSON.parse(params.plan) : params.plan;
                setAiPlan(parsedPlan);
                setIsSaved(true);
                return;
            } catch (e) {
                console.error("Failed to parse reno plan", e);
            }
        }

        // If no data (e.g. accessed directly or context fail), use fallback for dev
        if (!data.room && __DEV__) {
            console.warn("No mission data found, using fallback.");
            data.room = 'kitchen';
            data.budget = 500;
        }

        if (!data.room) return;

        runGeneration();
    }, []);

    const runGeneration = async () => {
        if (aiPlan || isLoading) return;

        if (!isPremium) {
            const FREE_LIMIT = 1;
            if (state.usageCount >= FREE_LIMIT) {
                setShowPaywall(true);
                return;
            }
            incrementUsage();
        }

        setIsLoading(true);
        try {
            const result = await API.reno.generatePlan({
                room: data.room || "living",
                itemCategory: data.itemCategory, // Pass new field
                budget: data.budget || 500,
                skillLevel: data.skillLevel || "beginner",
                goal: data.goal || "freshen",
                propertyType: data.propertyType || "home",
            });
            setAiPlan(result);
        } catch (err) {
            console.log("Failed to generate plan, using fallback:", err);
            // Silently fail to fallback for better UX
            const fallback = getFallbackPlan(data.room || "living", data.budget || 500);
            setAiPlan(fallback);
        } finally {
            setIsLoading(false);
        }
    };

    // Handling logic if user dismisses paywall without buying:
    // We can redirect them back or show a blurred/locked state.
    // For better UX, let's redirect back or show "Locked" state.
    const handlePaywallClose = () => {
        setShowPaywall(false);
        if (!isPremium) {
            router.back();
        }
    };

    const handleSaveToPlan = () => {
        const plan = aiPlan || getFallbackPlan(data.room || "living", data.budget || 500);
        addPlan({
            category: 'reno',
            title: plan.title || (data.itemCategory ? `Deals: ${data.itemCategory}` : `Reno Plan: ${data.room}`),
            summary: plan.pro_tip || `Savings plan for ${data.itemCategory || data.room}`,
            data: plan,
        });
        setIsSaved(true);
    };

    // Restore missing variables
    const plan = aiPlan || getFallbackPlan(data.room || "living", data.budget || 500);
    const materialGroups = plan.material_groups || [];

    return (
        <PremiumBackground variant="reno">

            <ScreenContainer edges={["top", "left", "right"]} style={styles.transparent}>
                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    <ScreenHero
                        emoji={data.itemCategory ? "🛍️" : "✨"}
                        title={data.itemCategory ? "Material Deals" : ((!aiPlan) ? "Smart Reno Plan" : "Your Custom Plan")}
                        subtitle={data.itemCategory
                            ? `${data.itemCategory} • Target $${data.budget}`
                            : `${data.room ? data.room.charAt(0).toUpperCase() + data.room.slice(1) : "Room"} • Budget $${data.budget || 500}`}
                        onBack={() => router.back()}
                    />

                    {isLoading ? (
                        <Animated.View entering={FadeInUp.duration(500)} style={styles.loadingContainer}>
                            <ActivityIndicator size="large" color="#4A8290" />
                            <Text style={styles.loadingText}>Designing your plan...</Text>
                            <Text style={styles.loadingSubText}>Finding best prices at Bunnings & IKEA</Text>
                        </Animated.View>
                    ) : (
                        <>
                            {/* Skill Badge */}
                            <Animated.View entering={FadeInUp.duration(400).delay(100)} style={styles.section}>
                                <View style={styles.skillBadge}>
                                    <Ionicons name="sparkles" size={14} color="#4A8290" style={{ marginRight: 6 }} />
                                    <Text style={styles.skillText}>
                                        {plan.skill_badge || "Beginner Friendly"}
                                    </Text>
                                </View>
                            </Animated.View>

                            {/* Pro Tip - Moved Up for Visibility */}
                            {plan.pro_tip && (
                                <Animated.View entering={FadeInUp.duration(400).delay(200)} style={styles.section}>
                                    <View style={styles.tipCard}>
                                        <View style={styles.tipIcon}>
                                            <Ionicons name="bulb" size={20} color="#F59E0B" />
                                        </View>
                                        <View style={{ flex: 1 }}>
                                            <Text style={styles.tipTitle}>Pro Tip</Text>
                                            <Text style={styles.tipText}>{plan.pro_tip}</Text>
                                        </View>
                                    </View>
                                </Animated.View>
                            )}

                            {/* Material Lists */}
                            {materialGroups.map((group: any, index: number) => (
                                <Animated.View
                                    key={index}
                                    entering={FadeInUp.duration(400).delay(300 + index * 100)}
                                    style={styles.section}
                                >
                                    <SectionTitle title={group.title} />
                                    <View style={styles.itemList}>
                                        {group.items.map((item: any, i: number) => {
                                            const savings = item.original_price && item.found_price
                                                ? Math.round(item.original_price - item.found_price)
                                                : 0;

                                            return (
                                                <View key={i} style={styles.dealCard}>
                                                    {/* Product Image */}
                                                    <View style={styles.productImageContainer}>
                                                        {item.image ? (
                                                            <Image source={item.image} style={styles.productImage} resizeMode="contain" />
                                                        ) : (
                                                            <View style={styles.placeholderImage}>
                                                                <Ionicons name="image-outline" size={24} color="#CBD5E1" />
                                                            </View>
                                                        )}
                                                    </View>

                                                    <View style={{ flex: 1 }}>
                                                        {/* Header: Store & Check */}
                                                        <View style={styles.dealHeader}>
                                                            <View style={styles.storeBadge}>
                                                                <Ionicons name="pricetag" size={10} color="#FFF" />
                                                                <Text style={styles.storeName}>{item.store_name || "Best Price"}</Text>
                                                            </View>
                                                            {savings > 0 && (
                                                                <View style={styles.savingsBadge}>
                                                                    <Text style={styles.savingsText}>Save ${savings}</Text>
                                                                </View>
                                                            )}
                                                        </View>

                                                        {/* Product Name */}
                                                        <Text style={styles.productName}>{item.name}</Text>

                                                        {/* Price Comparison */}
                                                        <View style={styles.priceRow}>
                                                            {item.original_price && (
                                                                <Text style={styles.originalPrice}>${item.original_price}</Text>
                                                            )}
                                                            <View style={styles.priceArrow}>
                                                                <Ionicons name="arrow-forward" size={12} color="#9CA3AF" />
                                                            </View>
                                                            <Text style={styles.foundPrice}>${item.found_price}</Text>
                                                        </View>

                                                        {/* Pro Tip / Context */}
                                                        {item.pro_tip && (
                                                            <Text style={styles.itemTip}>"{item.pro_tip}"</Text>
                                                        )}

                                                        {/* Shop Button */}
                                                        <TouchableOpacity style={styles.shopButton}>
                                                            <Text style={styles.shopButtonText}>View Deal</Text>
                                                            <Ionicons name="open-outline" size={12} color="#4A8290" />
                                                        </TouchableOpacity>
                                                    </View>
                                                </View>
                                            );
                                        })}
                                    </View>
                                </Animated.View>
                            ))}

                            {/* Recommended Stores */}
                            <Animated.View entering={FadeInUp.duration(400).delay(550)} style={styles.section}>
                                <SectionTitle title="Best Places to Shop" />
                                <View style={styles.shopsGrid}>
                                    {[
                                        { name: "Bunnings", logo: "business", desc: "Materials & Tools", color: "#055C26" },
                                        { name: "IKEA", logo: "home", desc: "Furniture & Storage", color: "#0051BA" },
                                        { name: "Kmart", logo: "cart", desc: "Styling & Decor", color: "#E60023" }
                                    ].map((shop, idx) => (
                                        <View key={idx} style={styles.shopCard}>
                                            <View style={[styles.shopIcon, { backgroundColor: shop.color + '15' }]}>
                                                <Ionicons name={shop.logo as any} size={20} color={shop.color} />
                                            </View>
                                            <View style={{ flex: 1 }}>
                                                <Text style={styles.shopName}>{shop.name}</Text>
                                                <Text style={styles.shopDesc}>{shop.desc}</Text>
                                            </View>
                                            <Ionicons name="chevron-forward" size={16} color="#D1D5DB" />
                                        </View>
                                    ))}
                                </View>
                            </Animated.View>

                            {/* Smart Market Button */}
                            <Animated.View entering={FadeInUp.duration(400).delay(560)} style={{ paddingHorizontal: 24, marginBottom: 8 }}>
                                <TouchableOpacity
                                    style={styles.marketButton}
                                    onPress={() => {
                                        // Pass the plan data to the shop screen
                                        router.push({
                                            pathname: "/home-bills/reno-shop",
                                            params: { result: JSON.stringify(plan) }
                                        });
                                    }}
                                >
                                    <View style={styles.marketIcon}>
                                        <Ionicons name="pricetag" size={20} color="#FFF" />
                                    </View>
                                    <View style={{ flex: 1 }}>
                                        <Text style={styles.marketTitle}>Check Market Prices</Text>
                                        <Text style={styles.marketSubtitle}>Find cheaper deals for this material list</Text>
                                    </View>
                                    <Ionicons name="arrow-forward" size={20} color="#FFF" />
                                </TouchableOpacity>
                            </Animated.View>

                            {/* Save to Plans Button */}
                            {!isSaved && (
                                <Animated.View entering={FadeInUp.duration(400).delay(580)} style={{ paddingHorizontal: 24, marginBottom: 20 }}>
                                    <TouchableOpacity
                                        style={styles.saveButton}
                                        onPress={handleSaveToPlan}
                                    >
                                        <Ionicons name="bookmark-outline" size={18} color="#fff" />
                                        <Text style={styles.saveButtonText}>Save to My Plans</Text>
                                    </TouchableOpacity>
                                </Animated.View>
                            )}
                            {isSaved && (
                                <Animated.View entering={FadeInUp.duration(400)} style={{ paddingHorizontal: 24, marginBottom: 20 }}>
                                    <View style={styles.savedBadge}>
                                        <Ionicons name="checkmark-circle" size={18} color="#22C55E" />
                                        <Text style={styles.savedBadgeText}>Saved to Plans</Text>
                                    </View>
                                </Animated.View>
                            )}

                            {/* CTA */}
                            <Animated.View entering={FadeInUp.duration(400).delay(600)} style={styles.ctaSection}>
                                <GradientButton
                                    label="I'm Ready to Start! 🚀"
                                    onPress={() => {
                                        deductFunds(data.budget || 500, 'reno', `Reno: ${data.room}`);
                                        router.push({
                                            pathname: "/success",
                                            params: {
                                                title: "Project Added!",
                                                subtitle: `We've saved this plan to your dashboard.`,
                                                amount: (data.budget || 500).toString()
                                            }
                                        });
                                    }}
                                    variant="reno"
                                />
                                <Text style={styles.ctaHint}>
                                    Budget of ${data.budget || 500} will be tracked
                                </Text>
                            </Animated.View>
                        </>
                    )}
                </ScrollView>
            </ScreenContainer>
            <FloatingChatButton context="reno" planContext={plan} />
            <PaywallModal
                visible={showPaywall}
                onClose={handlePaywallClose}
                featureToUnlock="Deep Renovation Planner"
            />
        </PremiumBackground >
    );
}

const styles = StyleSheet.create({
    transparent: { backgroundColor: "transparent" },
    scrollView: { flex: 1 },
    scrollContent: { paddingBottom: 100 },
    section: { paddingHorizontal: 24, marginBottom: 24 },

    loadingContainer: {
        padding: 40,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 40,
    },
    loadingText: {
        marginTop: 20,
        fontSize: 18,
        fontFamily: "PlusJakartaSans_600SemiBold",
        color: "#2D3436",
        textAlign: "center",
    },
    loadingSubText: {
        marginTop: 8,
        fontSize: 14,
        fontFamily: "PlusJakartaSans_400Regular",
        color: "#8B8680",
        textAlign: "center",
    },

    skillBadge: {
        alignSelf: "flex-start",
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#E0F2F1",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        marginBottom: 8,
    },
    skillText: {
        fontSize: 12,
        fontFamily: "PlusJakartaSans_600SemiBold",
        color: "#4A8290",
    },

    tipCard: {
        backgroundColor: "#FFFBEB",
        borderRadius: 16,
        padding: 16,
        flexDirection: "row",
        gap: 12,
        borderWidth: 1,
        borderColor: "#FCD34D",
    },
    tipIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: "#FEF3C7",
        alignItems: "center",
        justifyContent: "center",
    },
    tipTitle: {
        fontSize: 14,
        fontFamily: "PlusJakartaSans_700Bold",
        color: "#B45309",
        marginBottom: 4,
    },
    tipText: {
        fontSize: 13,
        fontFamily: "PlusJakartaSans_400Regular",
        color: "#92400E",
        lineHeight: 20,
    },

    itemList: {
        gap: 16,
    },

    // Deal Card Styles
    dealCard: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        padding: 12,
        flexDirection: "row", // Horizontal layout
        gap: 12,
        shadowColor: "#1A1A2E",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    productImageContainer: {
        width: 80,
        height: 80,
        borderRadius: 12,
        backgroundColor: "#F8FAFC",
        alignItems: "center",
        justifyContent: "center",
    },
    productImage: {
        width: '80%',
        height: '80%',
    },
    placeholderImage: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    dealHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6,
    },
    storeBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#4A8290',
        paddingVertical: 3,
        paddingHorizontal: 6,
        borderRadius: 6,
        gap: 4,
    },
    storeName: {
        fontSize: 10,
        fontWeight: "700",
        color: "#FFF",
        textTransform: 'uppercase',
    },
    savingsBadge: {
        backgroundColor: '#DCFCE7',
        paddingVertical: 3,
        paddingHorizontal: 6,
        borderRadius: 6,
    },
    savingsText: {
        fontSize: 10,
        fontWeight: "700",
        color: "#166534",
    },
    productName: {
        fontSize: 14,
        fontWeight: "700",
        color: "#1F2937",
        marginBottom: 4,
        lineHeight: 20,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 6,
    },
    originalPrice: {
        fontSize: 12,
        color: "#9CA3AF",
        textDecorationLine: 'line-through',
    },
    priceArrow: { opacity: 0.5 },
    foundPrice: {
        fontSize: 16,
        fontWeight: "800",
        color: "#059669",
    },
    itemTip: {
        fontSize: 11,
        color: "#6B7280",
        fontStyle: 'italic',
        marginBottom: 8,
    },
    shopButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start', // Align left
        gap: 4,
    },
    shopButtonText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#4A8290',
    },

    shopsGrid: {
        gap: 12,
    },
    shopCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 12,
        borderRadius: 12,
        gap: 12,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    shopIcon: {
        width: 40,
        height: 40,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    shopName: {
        fontSize: 14,
        fontWeight: "700",
        color: "#1F2937",
    },
    shopDesc: {
        fontSize: 12,
        color: "#6B7280",
    },

    marketButton: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#F59E0B",
        padding: 16,
        borderRadius: 16,
        gap: 12,
        shadowColor: "#F59E0B",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 3,
    },
    marketIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "rgba(255,255,255,0.2)",
        alignItems: "center",
        justifyContent: "center",
    },
    marketTitle: {
        fontSize: 16,
        fontFamily: "PlusJakartaSans_700Bold",
        color: "#FFF",
        marginBottom: 2,
    },
    marketSubtitle: {
        fontSize: 12,
        fontFamily: "PlusJakartaSans_500Medium",
        color: "rgba(255,255,255,0.9)",
    },

    saveButton: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(0,0,0,0.4)",
        padding: 16,
        borderRadius: 16,
        gap: 8,
    },
    saveButtonText: {
        fontSize: 16,
        fontFamily: "PlusJakartaSans_600SemiBold",
        color: "#FFF",
    },
    savedBadge: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
        gap: 8,
        backgroundColor: "#DCFCE7",
        borderRadius: 16,
    },
    savedBadgeText: {
        fontSize: 16,
        fontFamily: "PlusJakartaSans_600SemiBold",
        color: "#166534",
    },

    ctaSection: {
        paddingHorizontal: 24,
        paddingBottom: 40,
        gap: 12,
    },
    ctaHint: {
        fontSize: 13,
        textAlign: "center",
        color: "rgba(255,255,255,0.7)",
        fontFamily: "PlusJakartaSans_400Regular",
    },
});


