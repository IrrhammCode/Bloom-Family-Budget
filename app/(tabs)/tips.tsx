import { useState, useEffect } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, FlatList, Dimensions, Platform } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInUp, FadeIn } from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";
import { useApp } from "@/lib/app-context";
import { Image } from "expo-image";
import { PremiumBackground } from "@/components/ui/premium-background";

import { TIPS_DATA, CATEGORIES } from "@/lib/tips-data";

const { width } = Dimensions.get("window");

export default function TipsScreen() {
    const router = useRouter();
    const colors = useColors();
    const { state, getTodaysTip } = useApp();
    const [activeCategory, setActiveCategory] = useState("all");

    useEffect(() => {
        if (!state.todaysTip) {
            getTodaysTip();
        }
    }, []);

    const filteredTips = activeCategory === "all"
        ? TIPS_DATA
        : TIPS_DATA.filter(t => t.category === activeCategory);

    const handleTipPress = (id: string) => {
        router.push(`/tips/${id}` as any);
    };

    return (
        <PremiumBackground variant="tips">
            <ScreenContainer edges={["top", "bottom", "left", "right"]} style={styles.transparent}>
                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Hero Banner */}
                    <Animated.View
                        entering={FadeIn.duration(600)}
                        style={styles.heroContainer}
                    >
                        <Image
                            source={require("@/assets/images/illustrations/tips-premium.png")}
                            style={styles.heroImage}
                            contentFit="cover"
                        />
                        <LinearGradient
                            colors={["transparent", "#FDFCF8"]}
                            style={styles.heroGradient}
                            start={{ x: 0.5, y: 0 }}
                            end={{ x: 0.5, y: 1 }}
                        />
                    </Animated.View>

                    {/* Header Text */}
                    <View style={styles.textContainer}>
                        <Text style={[styles.title, { color: colors.foreground }]}>Bloom Tips</Text>
                        <Text style={[styles.subtitle, { color: colors.muted }]}>Simple hacks to save money every day.</Text>
                    </View>

                    {/* Categories Horizontal Scroll */}
                    <View style={styles.categoriesContainer}>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            contentContainerStyle={styles.categoriesContent}
                        >
                            {CATEGORIES.map((cat) => {
                                const isActive = activeCategory === cat.id;
                                return (
                                    <TouchableOpacity
                                        key={cat.id}
                                        onPress={() => setActiveCategory(cat.id)}
                                        style={[
                                            styles.catChip,
                                            isActive
                                                ? { backgroundColor: colors.primary, borderColor: colors.primary }
                                                : { backgroundColor: colors.surface, borderColor: colors.border }
                                        ]}
                                    >
                                        <Text style={styles.catIcon}>{cat.icon}</Text>
                                        <Text style={[styles.catLabel, { color: isActive ? "#FFF" : colors.muted }]}>{cat.label}</Text>
                                    </TouchableOpacity>
                                );
                            })}
                        </ScrollView>
                    </View>

                    {/* Tips Feed */}
                    <View style={styles.listContainer}>
                        {filteredTips.map((item, index) => (
                            <Animated.View key={item.id} entering={FadeInUp.duration(400).delay(index * 100)}>
                                <TouchableOpacity
                                    activeOpacity={0.9}
                                    style={[styles.tipCard, { backgroundColor: colors.surface, borderColor: colors.border }]}
                                    onPress={() => handleTipPress(item.id)}
                                >
                                    <View style={[styles.cardHeader, { backgroundColor: item.color + "15" }]}>
                                        <View style={[styles.catBadge, { backgroundColor: item.color }]}>
                                            <Text style={styles.catBadgeText}>{item.category.toUpperCase()}</Text>
                                        </View>
                                        <TouchableOpacity>
                                            <Ionicons name="heart-outline" size={20} color={item.color} />
                                        </TouchableOpacity>
                                    </View>

                                    <View style={styles.cardBody}>
                                        <Text style={[styles.tipTitle, { color: colors.foreground }]}>{item.title}</Text>
                                        <Text style={[styles.tipText, { color: colors.muted }]}>{item.intro}</Text>
                                    </View>

                                    <View style={styles.cardFooter}>
                                        <Text style={styles.likesText}>{item.likes} other mums found this helpful</Text>
                                    </View>
                                </TouchableOpacity>
                            </Animated.View>
                        ))}
                    </View>
                </ScrollView>
            </ScreenContainer>
        </PremiumBackground>
    );
}

const styles = StyleSheet.create({
    transparent: { backgroundColor: "transparent" },
    scrollView: { flex: 1 },
    scrollContent: {}, // removed fixed bottom padding from here to listContainer if needed

    heroContainer: {
        width: width,
        height: width * 0.75, // Slightly shorter than onboarding
        marginBottom: 8,
        position: "relative",
    },
    heroImage: {
        width: "100%",
        height: "100%",
    },
    heroGradient: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 80,
    },

    textContainer: {
        paddingHorizontal: 24,
        marginBottom: 20,
        alignItems: "center",
        marginTop: -20, // Pull text up slightly over gradient
    },
    title: {
        fontSize: 32,
        fontFamily: "PlusJakartaSans_700Bold",
        marginBottom: 8,
        textAlign: "center",
    },
    subtitle: {
        fontSize: 16,
        fontFamily: "PlusJakartaSans_400Regular",
        textAlign: "center",
    },

    categoriesContainer: { paddingVertical: 8, marginBottom: 16 },
    categoriesContent: { paddingHorizontal: 24, paddingRight: 8, gap: 10 },
    catChip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 24,
        borderWidth: 1.5,
        gap: 6,
        // NO HARDCODED BG
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    catIcon: { fontSize: 16 },
    catLabel: { fontSize: 14, fontWeight: '600' },

    listContainer: { paddingHorizontal: 24, paddingBottom: 100, gap: 16 },
    tipCard: {
        borderRadius: 20,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
        borderWidth: 1,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
    },
    catBadge: {
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
    },
    catBadgeText: {
        color: '#fff',
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 0.5
    },
    cardBody: { padding: 16, paddingTop: 12 },
    tipTitle: { fontSize: 18, fontFamily: 'PlusJakartaSans_700Bold', marginBottom: 8 },
    tipText: { fontSize: 15, fontFamily: 'PlusJakartaSans_400Regular', lineHeight: 22 },
    cardFooter: {
        paddingHorizontal: 16,
        paddingBottom: 16,
        flexDirection: 'row',
        alignItems: 'center'
    },
    likesText: { fontSize: 12, color: '#aaa', fontStyle: 'italic' },
});
