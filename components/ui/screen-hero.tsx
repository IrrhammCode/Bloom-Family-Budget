import { View, Text, TouchableOpacity, StyleSheet, ViewStyle } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { useColors } from "@/hooks/use-colors";
import { BackButton } from "./back-button";

interface ScreenHeroProps {
    emoji?: string;
    icon?: keyof typeof Ionicons.glyphMap;
    title: string;
    subtitle?: string;
    onBack?: () => void;
    style?: ViewStyle;
}

export function ScreenHero({ emoji, icon, title, subtitle, onBack, style }: ScreenHeroProps) {
    const colors = useColors();

    return (
        <View style={[styles.container, style]}>
            {onBack && (
                <View style={styles.header}>
                    <BackButton onPress={onBack} />
                </View>
            )}
            <Animated.View entering={FadeInUp.duration(500)} style={styles.heroContent}>
                {icon ? (
                    <View style={styles.iconContainer}>
                        <Ionicons name={icon} size={48} color={colors.primary} />
                    </View>
                ) : (
                    <Text style={styles.emoji}>{emoji}</Text>
                )}
                <Text style={[styles.title, { color: colors.foreground }]}>{title}</Text>
                {subtitle && <Text style={[styles.subtitle, { color: colors.muted }]}>{subtitle}</Text>}
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 24,
    },
    header: {
        paddingTop: 12,
        marginBottom: 8,
    },
    backText: {
        fontSize: 16,
        fontFamily: "PlusJakartaSans_500Medium",
    },
    heroContent: {
        alignItems: "center",
        paddingTop: 16,
        paddingBottom: 32,
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: "rgba(255,255,255,0.8)",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    emoji: {
        fontSize: 56,
        marginBottom: 12,
    },
    title: {
        fontSize: 28,
        fontFamily: "PlusJakartaSans_700Bold",
        textAlign: "center",
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 15,
        fontFamily: "PlusJakartaSans_400Regular",
        textAlign: "center",
        lineHeight: 22,
        paddingHorizontal: 20,
    },
});
