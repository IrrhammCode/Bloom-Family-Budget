import React from "react";
import { Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { PressableScale } from "./pressable-scale";

interface GradientButtonProps {
    label: string;
    onPress: () => void;
    disabled?: boolean;
    variant?: "primary" | "secondary" | "reno" | "investing" | "bills" | "daily";
    icon?: string;
}

const GRADIENTS: Record<string, readonly [string, string]> = {
    primary: ["#7A9A76", "#5E8259"],
    secondary: ["#D4A373", "#B08050"],
    reno: ["#6B9DA8", "#4A8290"],
    investing: ["#D4A373", "#B08050"],
    bills: ["#9B7AA0", "#7A5A7F"],
    daily: ["#F59E0B", "#D97706"],
};

export function GradientButton({
    label,
    onPress,
    disabled = false,
    variant = "primary",
    icon,
}: GradientButtonProps) {
    const colors: readonly [string, string] = disabled
        ? ["#CCCCCC", "#AAAAAA"] as const
        : GRADIENTS[variant];

    return (
        <PressableScale
            onPress={disabled ? undefined : onPress}
            style={[styles.container, disabled && styles.disabled]}
            activeScale={0.97}
            haptic={!disabled}
        >
            <LinearGradient
                colors={colors}
                style={styles.gradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
                {icon && <Ionicons name={icon as any} size={20} color="#FFFFFF" />}
                <Text style={styles.label}>{label}</Text>
            </LinearGradient>
        </PressableScale>
    );
}

const styles = StyleSheet.create({
    container: {
        borderRadius: 28,
        overflow: "hidden",
        shadowColor: "#1A1A2E",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
        elevation: 6,
    },
    disabled: {
        shadowOpacity: 0.05,
    },
    gradient: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 18,
        paddingHorizontal: 32,
        gap: 8,
    },
    icon: {
        fontSize: 18,
    },
    label: {
        color: "#FFFFFF",
        fontSize: 17,
        fontFamily: "PlusJakartaSans_700Bold",
        letterSpacing: 0.3,
    },
});
