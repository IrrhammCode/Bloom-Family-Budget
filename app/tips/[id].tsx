import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { Ionicons } from "@expo/vector-icons";
import { TIPS_DATA } from "@/lib/tips-data";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInUp, FadeIn } from "react-native-reanimated";

export default function TipArticleScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const colors = useColors();

    const tip = TIPS_DATA.find((t) => t.id === id);

    if (!tip) {
        return (
            <ScreenContainer>
                <Text>Tip not found</Text>
            </ScreenContainer>
        );
    }

    return (
        <View style={{ flex: 1, backgroundColor: colors.background }}>
            <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
                {/* Hero Header */}
                <Animated.View entering={FadeIn.duration(600)} style={styles.heroContainer}>
                    <LinearGradient
                        colors={[tip.color || "#888", "#2C3E50"]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.heroGradient}
                    >
                        <View style={styles.navBar}>
                            <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                                <Ionicons name="arrow-back" size={24} color="#FFF" />
                            </TouchableOpacity>
                            <View style={styles.rightActions}>
                                <TouchableOpacity style={styles.iconButton}>
                                    <Ionicons name="bookmark-outline" size={22} color="#FFF" />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.iconButton}>
                                    <Ionicons name="share-social-outline" size={22} color="#FFF" />
                                </TouchableOpacity>
                            </View>
                        </View>

                        <View style={styles.heroContent}>
                            <View style={styles.badgesRow}>
                                <View style={styles.categoryBadge}>
                                    <Text style={styles.categoryText}>{tip.category.toUpperCase()}</Text>
                                </View>
                                <View style={styles.readTimeBadge}>
                                    <Ionicons name="time-outline" size={12} color="rgba(255,255,255,0.8)" />
                                    <Text style={styles.readTimeText}>{tip.readTime}</Text>
                                </View>
                            </View>

                            <Text style={styles.title}>{tip.title}</Text>

                            <View style={styles.authorRow}>
                                <View style={styles.avatar}>
                                    <Text style={styles.avatarText}>{(tip.author || "S").charAt(0)}</Text>
                                </View>
                                <Text style={styles.authorName}>By {tip.author}</Text>
                            </View>
                        </View>
                    </LinearGradient>
                </Animated.View>

                {/* Article Content */}
                <ScreenContainer edges={["left", "right", "bottom"]} style={[styles.articleBody, { backgroundColor: colors.background }]}>
                    <Animated.View entering={FadeInUp.duration(500).delay(200)}>
                        <Text style={[styles.introText, { color: colors.foreground }]}>
                            {tip.intro}
                        </Text>

                        <View style={styles.divider} />

                        {(tip.content || []).map((paragraph, index) => (
                            <Text
                                key={index}
                                style={[styles.paragraph, { color: colors.muted }]}
                            >
                                {paragraph}
                            </Text>
                        ))}

                        {/* Engagement */}
                        <View style={styles.engagementSection}>
                            <TouchableOpacity style={[styles.likeButton, { backgroundColor: tip.color + "15" }]}>
                                <Ionicons name="heart" size={24} color={tip.color} />
                                <Text style={[styles.likeCount, { color: tip.color }]}>{tip.likes} likes</Text>
                            </TouchableOpacity>
                        </View>
                    </Animated.View>
                </ScreenContainer>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    heroContainer: {
        height: 380,
        width: '100%',
    },
    heroGradient: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 60,
        justifyContent: 'space-between',
        paddingBottom: 40,
    },
    navBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    backButton: {
        width: 40, height: 40, borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center', justifyContent: 'center',
    },
    rightActions: { flexDirection: 'row', gap: 12 },
    iconButton: {
        width: 40, height: 40, borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.1)',
        alignItems: 'center', justifyContent: 'center',
    },
    heroContent: { gap: 16 },
    badgesRow: { flexDirection: 'row', gap: 12, alignItems: 'center' },
    categoryBadge: {
        backgroundColor: '#FFF',
        paddingHorizontal: 10, paddingVertical: 4,
        borderRadius: 8,
    },
    categoryText: { fontWeight: '800', fontSize: 11, letterSpacing: 0.5, color: '#333' },
    readTimeBadge: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    readTimeText: { color: 'rgba(255,255,255,0.9)', fontSize: 13, fontWeight: '500' },
    title: {
        fontSize: 32,
        fontFamily: 'PlusJakartaSans_700Bold',
        color: '#FFF',
        lineHeight: 40,
    },
    authorRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    avatar: {
        width: 32, height: 32, borderRadius: 16,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center', justifyContent: 'center',
    },
    avatarText: { color: '#FFF', fontWeight: '700' },
    authorName: { color: 'rgba(255,255,255,0.9)', fontSize: 14, fontWeight: '500' },

    articleBody: {
        marginTop: -30,
        paddingTop: 40,
        paddingHorizontal: 28, // Added padding
        paddingBottom: 40,
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
    },
    introText: {
        fontSize: 20,
        fontFamily: 'PlusJakartaSans_600SemiBold',
        lineHeight: 30,
        marginBottom: 24,
    },
    divider: { height: 1, backgroundColor: '#EEE', marginBottom: 24, width: '40%' },
    paragraph: {
        fontSize: 17,
        lineHeight: 28,
        fontFamily: 'PlusJakartaSans_400Regular',
        marginBottom: 20,
    },
    engagementSection: {
        marginTop: 30,
        alignItems: 'flex-start',
    },
    likeButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 30,
    },
    likeCount: { fontSize: 15, fontWeight: '700' },
});
