import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeInUp, FadeIn } from "react-native-reanimated";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

export default function LearnInvestingScreen() {
    const router = useRouter();
    const colors = useColors();
    const insets = useSafeAreaInsets();

    const investmentTypes = [
        {
            name: "The Safe Stash",
            return: "4-5% p.a.",
            risk: "Very Low",
            desc: "Like a digital piggy bank. Easy to get to, but grows slowly.",
            verdict: "Rainy Day Funds",
            icon: "lock-closed-outline",
            color: "#6B8E67",
            rateValue: 4.5
        },
        {
            name: "The Market Basket",
            return: "7-10% p.a. (avg)",
            risk: "Medium",
            desc: "Buying a little slice of everything (like the top 200 companies). Safer than picking just one.",
            verdict: "Long Term Growth",
            icon: "basket-outline",
            color: "#4A8290",
            rateValue: 8.5
        },
        {
            name: "The Nest Egg",
            return: "Varies",
            risk: "Varies",
            desc: "Tax-smart savings for when you retire. You can't touch it yet, but it grows huge.",
            verdict: "Future You",
            icon: "leaf-outline",
            color: "#B08050",
            rateValue: 9.5
        }
    ];

    const myths = [
        {
            myth: "Investing is only for rich people",
            fact: "False! You can start with $5 (price of a coffee) using apps like Raiz."
        },
        {
            myth: "It's basically gambling",
            fact: "False! Gambling is luck. Investing is time + patience."
        },
        {
            myth: "I'll lose all my money",
            fact: "History shows markets grow over the long term. Don't panic sell!"
        }
    ];

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            {/* Main Background */}
            <LinearGradient
                colors={['#F0F6F7', '#fff']}
                style={StyleSheet.absoluteFillObject}
            />

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={[styles.scrollContent, { paddingTop: 0 }]} // Reset padding for banner
                showsVerticalScrollIndicator={false}
            >
                {/* Premium Hero Banner */}
                <View style={styles.heroContainer}>
                    <LinearGradient
                        colors={['#4A8290', '#2A5A68']}
                        style={StyleSheet.absoluteFillObject}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    />
                    <View style={[styles.heroContent, { paddingTop: insets.top + 16 }]}>
                        {/* Header Navigation */}
                        <View style={styles.headerNav}>
                            <TouchableOpacity onPress={() => router.back()} style={styles.backButtonWhite}>
                                <Ionicons name="arrow-back" size={24} color="#fff" />
                            </TouchableOpacity>
                        </View>

                        <Animated.View entering={FadeInUp.duration(600).delay(200)}>
                            <Text style={styles.heroTitle}>Investing 101</Text>
                            <Text style={styles.heroSubtitle}>Simple guide to growing family wealth</Text>
                        </Animated.View>
                    </View>
                </View>

                {/* Friendly Intro */}
                <Animated.View entering={FadeInUp.duration(600).delay(400)} style={styles.introSection}>
                    <Text style={[styles.introTitle, { color: colors.foreground }]}>Hey Mum!</Text>
                    <Text style={[styles.introText, { color: colors.muted }]}>
                        Investing doesn't have to be scary or complicated. It's just a way to make your money work for you while you're busy doing... everything else!
                    </Text>
                </Animated.View>

                {/* Investment Types */}
                <Animated.View entering={FadeInUp.duration(600).delay(500)} style={styles.sectionContainer}>
                    <Text style={[styles.sectionHeader, { color: colors.foreground }]}>Common Options</Text>
                    <View style={styles.cardsGap}>
                        {investmentTypes.map((item, index) => (
                            <TouchableOpacity
                                key={index}
                                activeOpacity={0.7}
                                onPress={() => router.push({
                                    pathname: "/investing/plan",
                                    params: {
                                        goal: item.name === "The Safe Stash" ? "emergency" : "wealth",
                                        monthlyAmount: "100",
                                        timeline: "10"
                                    }
                                })}
                                style={[styles.typeCard, { backgroundColor: "#fff" }]}
                            >
                                <View style={[styles.typeHeader]}>
                                    <View style={[styles.typeIcon, { backgroundColor: item.color + '15' }]}>
                                        <Ionicons name={item.icon as any} size={28} color={item.color} />
                                    </View>
                                    <View style={styles.headerText}>
                                        <Text style={[styles.typeTitle, { color: colors.foreground }]}>{item.name}</Text>
                                        <View style={styles.badgesRow}>
                                            <View style={[styles.badge, { backgroundColor: item.color + '15' }]}>
                                                <Text style={[styles.badgeLabel, { color: item.color }]}>Best for: {item.verdict}</Text>
                                            </View>
                                        </View>
                                    </View>
                                </View>

                                <Text style={[styles.typeDesc, { color: colors.muted }]}>{item.desc}</Text>

                                <View style={styles.footerRow}>
                                    <View style={[styles.returnBadge, { backgroundColor: '#F0F9FA', borderColor: '#E0F2F5' }]}>
                                        <Ionicons name="trending-up" size={14} color="#4A8290" style={{ marginRight: 6 }} />
                                        <Text style={styles.returnText}>Expected Return: <Text style={{ fontWeight: '700' }}>{item.return}</Text></Text>
                                    </View>
                                    <View style={[styles.actionBtn, { backgroundColor: '#F8FAFC' }]}>
                                        <Text style={{ fontSize: 13, color: colors.primary, fontWeight: '600', marginRight: 4 }}>Read Guide</Text>
                                        <Ionicons name="arrow-forward" size={16} color={colors.primary} />
                                    </View>
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>
                </Animated.View>

                <Animated.View entering={FadeInUp.duration(600).delay(600)} style={styles.sectionContainer}>
                    <Text style={[styles.sectionHeader, { color: colors.foreground }]}>True or False?</Text>
                    <View style={styles.cardsGap}>
                        {myths.map((item, index) => (
                            <View key={index} style={[styles.mythCard, { backgroundColor: "#fff" }]}>
                                <View style={styles.mythRow}>
                                    <View style={styles.mythIconContainer}>
                                        <Ionicons name="close-circle" size={24} color="#EF4444" />
                                    </View>
                                    <View style={{ flex: 1 }}>
                                        <Text style={[styles.mythLabel, { color: '#EF4444' }]}>MYTH</Text>
                                        <Text style={[styles.mythText, { color: colors.foreground }]}>"{item.myth}"</Text>
                                    </View>
                                </View>
                                <View style={styles.factRow}>
                                    <View style={styles.mythIconContainer}>
                                        <Ionicons name="checkmark-circle" size={24} color="#10B981" />
                                    </View>
                                    <View style={{ flex: 1 }}>
                                        <Text style={[styles.factLabel, { color: '#10B981' }]}>FACT</Text>
                                        <Text style={[styles.factText, { color: colors.muted }]}>{item.fact}</Text>
                                    </View>
                                </View>
                            </View>
                        ))}
                    </View>
                </Animated.View>

                <View style={{ height: 60 }} />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    scrollView: { flex: 1 },
    scrollContent: { paddingBottom: 40 },

    // Hero Banner
    heroContainer: {
        marginBottom: 24,
        paddingBottom: 32,
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
        overflow: 'hidden',
    },
    heroContent: {
        paddingHorizontal: 20,
    },
    headerNav: {
        marginBottom: 20,
    },
    backButtonWhite: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    heroTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: '#fff',
        marginBottom: 8,
        letterSpacing: -0.5,
    },
    heroSubtitle: {
        fontSize: 16,
        color: 'rgba(255,255,255,0.9)',
        fontWeight: '500',
        maxWidth: 260,
        lineHeight: 24,
    },

    // Sections
    introSection: {
        paddingHorizontal: 24,
        marginBottom: 32,
    },
    introTitle: {
        fontSize: 22,
        fontWeight: '700',
        marginBottom: 8,
    },
    introText: {
        fontSize: 16,
        lineHeight: 24,
    },
    sectionContainer: {
        marginBottom: 32,
        paddingHorizontal: 20,
    },
    sectionHeader: {
        fontSize: 20,
        fontWeight: '800',
        marginBottom: 16,
        marginLeft: 4,
    },
    cardsGap: {
        gap: 16,
    },

    // Type Cards
    typeCard: {
        padding: 20,
        borderRadius: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
        elevation: 3,
    },
    typeHeader: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 16,
    },
    typeIcon: {
        width: 52,
        height: 52,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    headerText: {
        flex: 1,
    },
    typeTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 6,
    },
    badgesRow: {
        flexDirection: 'row',
    },
    badge: {
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    badgeLabel: {
        fontSize: 12,
        fontWeight: '600',
    },
    typeDesc: {
        fontSize: 15,
        lineHeight: 22,
        marginBottom: 16,
    },
    returnBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
        borderRadius: 12,
        borderWidth: 1,
        // alignSelf: 'flex-start', // Removed to allow flex layout in footer
    },
    footerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    returnText: {
        fontSize: 13,
        color: '#4A8290',
        fontWeight: '500',
    },
    actionBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 12,
    },

    // Myths
    mythCard: {
        padding: 20,
        borderRadius: 24,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 8,
        elevation: 2,
    },
    mythRow: {
        flexDirection: 'row',
        marginBottom: 16,
    },
    factRow: {
        flexDirection: 'row',
    },
    mythIconContainer: {
        width: 32,
        alignItems: 'center',
        marginRight: 12,
    },
    mythLabel: {
        fontSize: 11,
        fontWeight: '800',
        marginBottom: 4,
        letterSpacing: 0.5,
    },
    mythText: {
        fontSize: 15,
        fontWeight: '600',
        fontStyle: 'italic',
        lineHeight: 22,
    },
    factLabel: {
        fontSize: 11,
        fontWeight: '800',
        marginBottom: 4,
        letterSpacing: 0.5,
    },
    factText: {
        fontSize: 15,
        lineHeight: 22,
    },
});
