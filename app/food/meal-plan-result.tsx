import { useState, useEffect } from "react";
import { Text, View, TouchableOpacity, StyleSheet, ScrollView, Share, Linking, Alert } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import Animated, { FadeInUp, FadeInDown } from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { Image } from "expo-image";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { FloatingChatButton } from "@/components/floating-chat-button";
import { Ionicons } from "@expo/vector-icons";
import { PremiumBackground } from "@/components/ui/premium-background";
import { useFinancial } from "@/lib/financial-context";

interface MealPlan {
    weekly_plan: {
        day: string;
        breakfast: string;
        lunch: string;
        dinner: string;
        tips: string;
    }[];
    shopping_list: {
        item: string;
        quantity: string;
        estimated_price: number;
        category: string;
        shop_link?: string;
        alternative_option?: string;
        alternative_savings?: number;
    }[];
    total_estimated_cost: number;
    summary: string;
    budget?: number; // Added for savings calculation
}

export default function MealPlanResultScreen() {
    const router = useRouter();
    const colors = useColors();
    const params = useLocalSearchParams();
    const { deductFunds, addPlan, state } = useFinancial();
    const [activeTab, setActiveTab] = useState<"calendar" | "shopping">("calendar");

    // Parse plan from params
    const planData: MealPlan | null = params.plan ? JSON.parse(params.plan as string) : null;

    // Check if this plan is actually saved in the store
    const checkIsSaved = () => {
        if (!planData || !state.profile.generatedPlans) return false;
        // We compare the stringified data to match exact content
        const planString = JSON.stringify(planData);
        return state.profile.generatedPlans.some(p => JSON.stringify(p.data) === planString);
    };

    const [isSaved, setIsSaved] = useState(checkIsSaved());

    // Update status if state changes (e.g. deleted from another tab)
    useEffect(() => {
        setIsSaved(checkIsSaved());
    }, [state.profile.generatedPlans, params.plan]);

    if (!planData) {
        return (
            <ScreenContainer style={{ justifyContent: 'center', alignItems: 'center' }}>
                <Text>No plan data found. Please try again.</Text>
                <TouchableOpacity onPress={() => router.back()}>
                    <Text style={{ color: colors.primary, marginTop: 16 }}>Go Back</Text>
                </TouchableOpacity>
            </ScreenContainer>
        );
    }

    const handleShare = async () => {
        try {
            const cost = planData?.total_estimated_cost || 0;
            const message = `🍽️ Bloom Meal Plan ($${cost.toFixed(0)})\n\n` +
                (planData?.weekly_plan || []).map(d => `${d.day}: ${d.dinner}`).join('\n');

            await Share.share({
                message,
                title: "My Weekly Meal Plan"
            });
        } catch (error) {
            console.error(error);
        }
    };

    const handleBuy = async (shopLink?: string) => {
        if (shopLink) {
            try {
                await Linking.openURL(shopLink);
            } catch (error) {
                Alert.alert("Error", "Could not open link");
            }
        }
    };

    const totalCost = planData?.total_estimated_cost || 0;
    const userBudget = planData?.budget || 0;
    // Savings = Budget - Actual Cost (if cost is lower than budget)
    // If budget wasn't provided (legacy), fallback to 0 savings or estimated_savings if present
    const totalSavings = (userBudget > 0 && userBudget > totalCost)
        ? userBudget - totalCost
        : 0;

    const handleSaveToPlan = () => {
        if (planData) {
            addPlan({
                category: 'food',
                title: `Meal Plan ($${totalCost.toFixed(0)})`,
                summary: `Budget: $${userBudget} • Savings: $${totalSavings.toFixed(0)}`,
                data: {
                    ...planData,
                    estimatedSavings: totalSavings // Force override/add this field
                },
            });
            setIsSaved(true);

            // If there are savings, trigger confetti!
            if (totalSavings > 0) {
                // We could trigger a confetti effect here if we had the ref
            }

            // Auto-navigate to Plans tab as requested
            Alert.alert(
                'Plan Saved!',
                'Your meal plan has been added to your plans.',
                [
                    {
                        text: 'View Plans',
                        onPress: () => router.replace("/(tabs)/plans")
                    }
                ]
            );
        }
    };

    // Safety check for display values
    // Handle both flat and nested weekly_plan structure from server
    // const totalCost = planData?.total_estimated_cost || 0; // Removed duplicate
    const rawWeeklyPlan = planData?.weekly_plan as any;
    const weeklyPlan: any[] = Array.isArray(rawWeeklyPlan)
        ? rawWeeklyPlan
        : (Array.isArray(rawWeeklyPlan?.weekly_plan) ? rawWeeklyPlan.weekly_plan : []);
    const shoppingList = planData?.shopping_list || (rawWeeklyPlan?.shopping_list as any) || [];

    return (
        <PremiumBackground variant="food">
            <ScreenContainer edges={["top", "left", "right"]} style={{ backgroundColor: 'transparent' }}>
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color={colors.foreground} />
                    </TouchableOpacity>
                    <Text style={[styles.title, { color: colors.foreground }]}>Your Meal Plan</Text>
                    <TouchableOpacity onPress={handleShare} style={styles.shareButton}>
                        <Ionicons name="share-outline" size={22} color={colors.primary} />
                    </TouchableOpacity>
                </View>

                {/* Summary Card - Premium Gradient */}
                <Animated.View entering={FadeInDown.duration(500)}>
                    <LinearGradient
                        colors={['#5A7D56', '#6B8E67', '#7A9D76']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.summaryCard}
                    >
                        <View style={styles.summaryContent}>
                            <Text style={styles.summaryText}>
                                {planData?.summary || "Here is your weekly plan."}
                            </Text>
                            <View style={styles.costBadge}>
                                <Text style={styles.costLabel}>Est. Cost</Text>
                                <Text style={styles.costValue}>${totalCost.toFixed(0)}</Text>
                            </View>
                        </View>
                    </LinearGradient>
                </Animated.View>

                {/* Save to Plans Button */}
                {!isSaved && (
                    <TouchableOpacity
                        style={styles.saveButton}
                        onPress={handleSaveToPlan}
                    >
                        <Ionicons name="bookmark-outline" size={18} color="#fff" />
                        <Text style={styles.saveButtonText}>Save to My Plans</Text>
                    </TouchableOpacity>
                )}
                {isSaved && (
                    <View style={styles.savedBadge}>
                        <Ionicons name="checkmark-circle" size={18} color="#22C55E" />
                        <Text style={styles.savedBadgeText}>Saved to Plans</Text>
                    </View>
                )}

                {/* Tabs - Modern Pill Style */}
                <View style={[styles.tabsContainer, { backgroundColor: colors.surface }]}>
                    <TouchableOpacity
                        onPress={() => setActiveTab("calendar")}
                        style={[
                            styles.tab,
                            activeTab === "calendar" && [styles.tabActive, { backgroundColor: colors.primary }]
                        ]}
                    >
                        <Ionicons
                            name="calendar-outline"
                            size={18}
                            color={activeTab === "calendar" ? '#fff' : colors.muted}
                        />
                        <Text style={[
                            styles.tabText,
                            { color: activeTab === "calendar" ? '#fff' : colors.muted }
                        ]}>
                            Weekly Menu
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        onPress={() => setActiveTab("shopping")}
                        style={[
                            styles.tab,
                            activeTab === "shopping" && [styles.tabActive, { backgroundColor: colors.primary }]
                        ]}
                    >
                        <Ionicons
                            name="cart-outline"
                            size={18}
                            color={activeTab === "shopping" ? '#fff' : colors.muted}
                        />
                        <Text style={[
                            styles.tabText,
                            { color: activeTab === "shopping" ? '#fff' : colors.muted }
                        ]}>
                            Shopping List
                        </Text>
                    </TouchableOpacity>
                </View>

                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                    {activeTab === "calendar" ? (
                        <View style={styles.listContainer}>
                            {weeklyPlan.map((day, index) => (
                                <Animated.View
                                    key={index}
                                    entering={FadeInUp.duration(400).delay(index * 80)}
                                >
                                    <View style={[styles.dayCard, { backgroundColor: colors.surface }]}>
                                        {/* Day Header with Gradient Accent */}
                                        <LinearGradient
                                            colors={['#F5F2EC', '#EBE7E0']}
                                            start={{ x: 0, y: 0 }}
                                            end={{ x: 1, y: 0 }}
                                            style={styles.dayHeader}
                                        >
                                            <Text style={styles.dayName}>{day.day}</Text>
                                        </LinearGradient>

                                        {/* Meals Grid */}
                                        <View style={styles.mealsGrid}>
                                            <MealCard
                                                icon="sunny-outline"
                                                label="Breakfast"
                                                meal={day.breakfast}
                                                colors={colors}
                                                iconColor="#D97706"
                                            />
                                            <MealCard
                                                icon="partly-sunny-outline"
                                                label="Lunch"
                                                meal={day.lunch}
                                                colors={colors}
                                                iconColor="#166534"
                                            />
                                            <MealCard
                                                icon="moon-outline"
                                                label="Dinner"
                                                meal={day.dinner}
                                                colors={colors}
                                                iconColor="#4F46E5"
                                            />
                                        </View>

                                        {/* Tips Section */}
                                        {day.tips && (
                                            <View style={styles.tipBox}>
                                                <View style={styles.tipIcon}>
                                                    <Ionicons name="bulb" size={16} color="#C49872" />
                                                </View>
                                                <Text style={[styles.tipText, { color: colors.foreground }]}>
                                                    {day.tips}
                                                </Text>
                                            </View>
                                        )}
                                    </View>
                                </Animated.View>
                            ))}
                        </View>
                    ) : (
                        <View style={styles.listContainer}>
                            {/* Cheapest Store Recommendation */}
                            <Animated.View entering={FadeInUp.duration(500)}>
                                <LinearGradient
                                    colors={['#FFF', '#FFF']}
                                    style={styles.storeCard}
                                >
                                    <View style={styles.storeHeader}>
                                        <View style={styles.winnerBadge}>
                                            <Ionicons name="trophy" size={14} color="#B45309" />
                                            <Text style={styles.winnerText}>Cheapest: ALDI</Text>
                                        </View>
                                        <Text style={styles.saveTag}>You save $18.50</Text>
                                    </View>

                                    <View style={styles.comparisonRow}>
                                        <View style={styles.storePriceBlock}>
                                            <Text style={styles.storeName}>Aldi</Text>
                                            <Text style={styles.storePriceActive}>${totalCost.toFixed(0)}</Text>
                                        </View>
                                        <View style={styles.storeDivider} />
                                        <View style={styles.storePriceBlock}>
                                            <Text style={styles.storeNameMuted}>Coles</Text>
                                            <Text style={styles.storePriceMuted}>${(totalCost * 1.15).toFixed(0)}</Text>
                                        </View>
                                        <View style={styles.storeDivider} />
                                        <View style={styles.storePriceBlock}>
                                            <Text style={styles.storeNameMuted}>Woolies</Text>
                                            <Text style={styles.storePriceMuted}>${(totalCost * 1.12).toFixed(0)}</Text>
                                        </View>
                                    </View>
                                </LinearGradient>
                            </Animated.View>

                            {/* Category Groups */}
                            {['Meat', 'Produce', 'Dairy', 'Pantry', 'Frozen', 'Other'].map(category => {
                                const items = shoppingList.filter(i => i.category === category);
                                if (items.length === 0) return null;

                                return (
                                    <Animated.View
                                        key={category}
                                        entering={FadeInUp.duration(400)}
                                        style={[styles.categorySection, { backgroundColor: colors.surface }]}
                                    >
                                        <View style={styles.categoryHeader}>
                                            <Ionicons
                                                name={getCategoryIcon(category)}
                                                size={20}
                                                color={colors.primary}
                                            />
                                            <Text style={[styles.categoryTitle, { color: colors.foreground }]}>
                                                {category}
                                            </Text>
                                            <Text style={[styles.categoryCount, { color: colors.muted }]}>
                                                {items.length} items
                                            </Text>
                                        </View>
                                        {items.map((item, idx) => (
                                            <ShoppingItem
                                                key={idx}
                                                item={item}
                                                colors={colors}
                                                onBuy={() => handleBuy(item.shop_link)}
                                                isLast={idx === items.length - 1}
                                            />
                                        ))}
                                    </Animated.View>
                                );
                            })}


                            {/* Total Summary */}
                            <View style={[styles.totalCard, { backgroundColor: colors.primary + '15' }]}>
                                <Text style={[styles.totalLabel, { color: colors.foreground }]}>
                                    Estimated Total
                                </Text>
                                <Text style={[styles.totalValue, { color: colors.primary }]}>
                                    ${totalCost.toFixed(2)}
                                </Text>
                            </View>

                            <TouchableOpacity
                                style={[styles.generateButton, { backgroundColor: colors.primary, marginTop: 16 }]}
                                onPress={() => {
                                    Alert.alert(
                                        "Complete Shopping Trip?",
                                        `Deduct $${totalCost.toFixed(0)} from your wallet?`,
                                        [
                                            { text: "Cancel", style: "cancel" },
                                            {
                                                text: "Confirm",
                                                onPress: () => {
                                                    deductFunds(totalCost, 'food', 'Weekly Grocery Shop');
                                                    router.push({
                                                        pathname: "/success",
                                                        params: {
                                                            title: "Shopping Complete!",
                                                            subtitle: "Your meal plan is sorted.",
                                                            amount: totalCost.toFixed(2)
                                                        }
                                                    });
                                                }
                                            }
                                        ]
                                    );
                                }}
                            >
                                <Text style={styles.buttonText}>Complete Shop & Deduct</Text>
                                <Ionicons name="wallet-outline" size={20} color="#fff" style={{ marginLeft: 10 }} />
                            </TouchableOpacity>
                        </View>
                    )}
                </ScrollView>

                <FloatingChatButton context="food" planContext={planData} />
            </ScreenContainer>
        </PremiumBackground >
    );
}

// ... styles until totalValue ...

// END OF COMPONENT
// I need to use replace_file_content to strip the invalid totalValue duplication at end of file too


// Unsplash Image Mapping for predictable, high-quality results
// Local Asset Mapping for Offline Support
const FOOD_IMAGES: Record<string, any> = {
    // Breakfast
    'oats': require("@/assets/images/food-items/breakfast.png"),
    'pancake': require("@/assets/images/food-items/breakfast.png"),
    'toast': require("@/assets/images/food-items/breakfast.png"),
    'egg': require("@/assets/images/food-items/breakfast.png"),
    'smoothie': require("@/assets/images/food-items/breakfast.png"),
    'cereal': require("@/assets/images/food-items/breakfast.png"),

    // Lunch/Dinner
    'chicken': require("@/assets/images/food-items/dinner.png"),
    'beef': require("@/assets/images/food-items/dinner.png"),
    'pasta': require("@/assets/images/food-items/dinner.png"),
    'rice': require("@/assets/images/food-items/dinner.png"),
    'salad': require("@/assets/images/food-items/lunch.png"),
    'soup': require("@/assets/images/food-items/lunch.png"),
    'wrap': require("@/assets/images/food-items/lunch.png"),
    'sandwich': require("@/assets/images/food-items/lunch.png"),
    'burger': require("@/assets/images/food-items/lunch.png"),
    'fish': require("@/assets/images/food-items/dinner.png"),
    'curry': require("@/assets/images/food-items/dinner.png"),
    'taco': require("@/assets/images/food-items/dinner.png"),
    'pizza': require("@/assets/images/food-items/dinner.png"),

    // Veggies/Sides
    'veggie': require("@/assets/images/food-items/veg.png"),
    'potato': require("@/assets/images/food-items/veg.png"),
};

// Fallback images (Generic)
// Fallback images (Generic)
const GENERIC_FOODS = [
    require("@/assets/images/food-items/lunch.png"),
    require("@/assets/images/food-items/veg.png"),
    require("@/assets/images/food-items/dinner.png"),
];

function getMealImage(mealName: string): any {
    const lower = mealName.toLowerCase();

    // Find matching keyword
    for (const [key, asset] of Object.entries(FOOD_IMAGES)) {
        if (lower.includes(key)) {
            return asset;
        }
    }

    // Hash for consistent fallback
    let hash = 0;
    for (let i = 0; i < lower.length; i++) {
        hash = (hash << 5) - hash + lower.charCodeAt(i);
        hash |= 0;
    }
    return GENERIC_FOODS[Math.abs(hash) % GENERIC_FOODS.length];
}

function getCategoryAsset(category: string): any {
    const assets: Record<string, any> = {
        'Meat': require("@/assets/images/food-items/meat.png"),
        'Produce': require("@/assets/images/food-items/veg.png"),
        'Dairy': require("@/assets/images/food-items/dairy.png"),
        'Pantry': require("@/assets/images/food-items/pantry.png"),
        'Frozen': require("@/assets/images/food-items/frozen.png"),
        'Other': require("@/assets/images/food-items/pantry.png"),
    };
    return assets[category] || assets['Other'];
}

function MealCard({ icon, label, meal, colors, iconColor }: {
    icon: any;
    label: string;
    meal: string;
    colors: any;
    iconColor: string;
}) {
    const imageUrl = getMealImage(meal);

    return (
        <View style={[styles.mealCard, { backgroundColor: colors.background }]}>
            <View style={styles.mealCardContent}>
                <Image
                    source={imageUrl}
                    style={[styles.mealImage, { backgroundColor: '#E5E7EB' }]} // Grey bg while loading
                    contentFit="cover"
                    transition={300}
                    cachePolicy="memory-disk"
                />

                <View style={styles.mealCardInfo}>
                    <View style={styles.mealCardHeader}>
                        <Ionicons name={icon} size={14} color={iconColor} />
                        <Text style={[styles.mealLabel, { color: colors.muted }]}>{label}</Text>
                    </View>
                    <Text style={[styles.mealText, { color: colors.foreground }]} numberOfLines={2}>
                        {meal}
                    </Text>
                </View>
            </View>
        </View>
    );
}

function getCategoryIcon(category: string): any {
    const icons: Record<string, any> = {
        'Meat': 'nutrition-outline',
        'Produce': 'leaf-outline',
        'Dairy': 'water-outline',
        'Pantry': 'cube-outline',
        'Frozen': 'snow-outline',
        'Other': 'ellipse-outline',
    };
    return icons[category] || 'ellipse-outline';
}

function ShoppingItem({ item, colors, onBuy, isLast }: {
    item: MealPlan['shopping_list'][0];
    colors: any;
    onBuy: () => void;
    isLast: boolean;
}) {
    const [checked, setChecked] = useState(false);

    return (
        <View style={[
            styles.shopItem,
            !isLast && { borderBottomWidth: 1, borderBottomColor: colors.border }
        ]}>
            <TouchableOpacity
                onPress={() => setChecked(!checked)}
                style={[
                    styles.checkbox,
                    checked && { backgroundColor: colors.primary, borderColor: colors.primary }
                ]}
            >
                {checked && <Ionicons name="checkmark" size={14} color="#fff" />}
            </TouchableOpacity>

            <View style={styles.shopItemIcon}>
                <Image
                    source={getCategoryAsset(item.category)}
                    style={{ width: 32, height: 32 }}
                    contentFit="contain"
                />
            </View>

            <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={[
                    styles.shopName,
                    { color: colors.foreground },
                    checked && { textDecorationLine: 'line-through', color: colors.muted }
                ]}>
                    {item.item}
                </Text>
                <Text style={[styles.shopQuantity, { color: colors.muted }]}>
                    {item.quantity}
                </Text>
            </View>

            <View style={styles.shopActions}>
                <Text style={[styles.shopPrice, { color: colors.foreground }]}>
                    ${item.estimated_price.toFixed(2)}
                </Text>
                <TouchableOpacity onPress={onBuy} style={[styles.buyBtn, { backgroundColor: colors.primary }]}>
                    <Ionicons name="cart" size={14} color="#fff" />
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 12,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.9)',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    shareButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.9)',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        letterSpacing: -0.5,
    },

    summaryCard: {
        marginHorizontal: 20,
        borderRadius: 20,
        marginBottom: 20,
        shadowColor: '#2E7D32',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
    },
    summaryContent: {
        padding: 20,
    },
    summaryText: {
        fontSize: 15,
        lineHeight: 22,
        color: '#fff',
        fontWeight: '500',
    },
    costBadge: {
        backgroundColor: 'rgba(255,255,255,0.25)',
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 8,
        alignSelf: 'flex-end',
        marginTop: 12,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    costLabel: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.8)',
        fontWeight: '600',
    },
    costValue: {
        fontSize: 20,
        fontWeight: '800',
        color: '#fff',
    },

    tabsContainer: {
        flexDirection: 'row',
        marginHorizontal: 20,
        padding: 4,
        borderRadius: 16,
        marginBottom: 20,
    },
    tab: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        borderRadius: 12,
        gap: 6,
    },
    tabActive: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
    },
    tabText: {
        fontSize: 14,
        fontWeight: '600',
    },

    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 120,
    },
    listContainer: {
        gap: 16,
    },

    dayCard: {
        borderRadius: 20,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
    },
    dayHeader: {
        paddingVertical: 12,
        paddingHorizontal: 20,
    },
    dayName: {
        fontSize: 18,
        fontWeight: '700',
        color: '#6B8E67',
    },
    mealsGrid: {
        padding: 16,
        gap: 10,
    },
    mealCard: {
        padding: 10,
        borderRadius: 16, // Softer corners
        overflow: 'hidden',
    },
    mealCardContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    mealImage: {
        width: 64,
        height: 64,
        borderRadius: 12,
        backgroundColor: '#f0f0f0',
        zIndex: 1,
    },
    mealImageOverlay: {
        ...StyleSheet.absoluteFillObject,
        borderRadius: 12,
        zIndex: 0,
    },
    mealCardInfo: {
        flex: 1,
    },
    mealCardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginBottom: 4,
    },
    mealLabel: {
        fontSize: 11,
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    mealText: {
        fontSize: 15,
        fontWeight: '600',
        lineHeight: 20,
    },
    tipBox: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        padding: 16,
        marginHorizontal: 16,
        marginBottom: 16,
        backgroundColor: '#FAF6F0',
        borderRadius: 16,
        gap: 12,
    },
    tipIcon: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#F5EDE3',
        alignItems: 'center',
        justifyContent: 'center',
    },
    tipText: {
        flex: 1,
        fontSize: 14,
        lineHeight: 20,
        fontWeight: '500',
        marginTop: 2,
    },

    categorySection: {
        borderRadius: 16,
        padding: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
        elevation: 2,
    },
    categoryHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 12,
        paddingBottom: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#f0f0f0',
    },
    categoryTitle: {
        fontSize: 16,
        fontWeight: '700',
        flex: 1,
    },
    categoryCount: {
        fontSize: 13,
        fontWeight: '500',
    },

    shopItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: '#D1D5DB',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
    },
    shopItemIcon: {
        width: 40,
        height: 40,
        borderRadius: 10,
        backgroundColor: '#F3F4F6',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 4,
    },
    shopName: {
        fontSize: 15,
        fontWeight: '600',
    },
    shopQuantity: {
        fontSize: 13,
        marginTop: 2,
    },
    shopActions: {
        alignItems: 'flex-end',
        gap: 8,
    },
    shopPrice: {
        fontSize: 15,
        fontWeight: '700',
    },
    buyBtn: {
        width: 32,
        height: 32,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },

    totalCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        borderRadius: 16,
        marginTop: 8,
    },
    totalLabel: {
        fontSize: 16,
        fontWeight: '600',
    },
    totalValue: {
        fontSize: 24,
        fontWeight: '800',
    },

    // Store Recommendation Card
    storeCard: {
        marginHorizontal: 20,
        marginBottom: 20,
        borderRadius: 20,
        padding: 20,
        backgroundColor: '#FFF',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
    },
    storeHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    winnerBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: '#FEF3C7',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    winnerText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#B45309',
    },
    saveTag: {
        fontSize: 13,
        fontWeight: '600',
        color: '#166534',
    },
    comparisonRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    storePriceBlock: {
        alignItems: 'center',
        gap: 4,
        flex: 1,
    },
    storeName: {
        fontSize: 13,
        fontWeight: '600',
        color: '#374151',
    },
    storeNameMuted: {
        fontSize: 13,
        fontWeight: '500',
        color: '#9CA3AF',
    },
    storePriceActive: {
        fontSize: 18,
        fontWeight: '800',
        color: '#166534',
    },
    storePriceMuted: {
        fontSize: 16,
        fontWeight: '600',
        color: '#9CA3AF',
        textDecorationLine: 'line-through',
    },
    storeDivider: {
        width: 1,
        height: 32,
        backgroundColor: '#F3F4F6',
    },
    generateButton: {
        width: '100%',
        paddingVertical: 18,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        shadowColor: "#166534",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
        elevation: 6,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: "700",
        letterSpacing: 0.5,
    },

    // Save to Plans Button
    saveButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#6B8E67',
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 14,
        marginTop: 12,
        marginHorizontal: 20,
        gap: 8,
    },
    saveButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '700',
    },
    savedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#D1FAE5',
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 12,
        marginTop: 12,
        marginHorizontal: 20,
        gap: 8,
    },
    savedBadgeText: {
        color: '#059669',
        fontSize: 14,
        fontWeight: '600',
    },
});
