import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useColors } from "@/hooks/use-colors";

interface OptionCardProps {
    label: string;
    description?: string;
    emoji?: string;
    icon?: keyof typeof Ionicons.glyphMap;
    selected: boolean;
    onPress: () => void;
    variant?: "default" | "compact";
}

export function OptionCard({
    label,
    description,
    emoji,
    icon,
    selected,
    onPress,
    variant = "default",
}: OptionCardProps) {
    const colors = useColors();

    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.75}
            style={[
                styles.container,
                {
                    backgroundColor: colors.surface,
                    borderColor: colors.border,
                },
                variant === "compact" && styles.containerCompact,
                selected && {
                    backgroundColor: colors.primary + "10", // 10% opacity
                    borderColor: colors.primary,
                },
            ]}
        >
            {icon ? (
                <View style={[
                    styles.iconBox,
                    { backgroundColor: colors.background },
                    selected && { backgroundColor: colors.surface }
                ]}>
                    <Ionicons name={icon} size={24} color={selected ? colors.primary : colors.muted} />
                </View>
            ) : emoji ? (
                <Text style={[styles.emoji, variant === "compact" && styles.emojiCompact]}>
                    {emoji}
                </Text>
            ) : null}
            <View style={styles.textContainer}>
                <Text
                    style={[
                        styles.label,
                        { color: colors.foreground },
                        variant === "compact" && styles.labelCompact,
                        selected && { color: colors.primary },
                    ]}
                >
                    {label}
                </Text>
                {description && (
                    <Text style={[
                        styles.description,
                        { color: colors.muted },
                        selected && { color: colors.primary + "CC" } // 80% opacity
                    ]}>
                        {description}
                    </Text>
                )}
            </View>
            {selected && (
                <View style={[styles.checkContainer, { backgroundColor: colors.primary }]}>
                    <Text style={styles.check}>✓</Text>
                </View>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 2,
        borderRadius: 16,
        padding: 16,
        gap: 12,
    },
    containerCompact: {
        padding: 12,
        borderRadius: 20,
    },
    emoji: {
        fontSize: 28,
    },
    emojiCompact: {
        fontSize: 20,
    },
    iconBox: {
        width: 44,
        height: 44,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
    },
    textContainer: {
        flex: 1,
    },
    label: {
        fontSize: 16,
        fontFamily: "PlusJakartaSans_600SemiBold",
    },
    labelCompact: {
        fontSize: 14,
    },
    description: {
        fontSize: 13,
        fontFamily: "PlusJakartaSans_400Regular",
        marginTop: 2,
    },
    checkContainer: {
        width: 24,
        height: 24,
        borderRadius: 12,
        alignItems: "center",
        justifyContent: "center",
    },
    check: {
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: "700",
    },
});
