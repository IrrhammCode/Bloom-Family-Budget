import React from "react";
import { Text, TouchableOpacity, StyleSheet, View } from "react-native";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";
import { useColors } from "@/hooks/use-colors";

interface StepperProps {
    value: number;
    min?: number;
    max?: number;
    step?: number;
    onChange: (value: number) => void;
    prefix?: string;
    suffix?: string;
    size?: "default" | "large";
}

export function Stepper({
    value,
    min = 0,
    max = 100,
    step = 1,
    onChange,
    prefix = "",
    suffix = "",
    size = "default",
}: StepperProps) {
    const colors = useColors();

    const triggerHaptic = () => {
        if (Platform.OS !== "web") {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }
    };

    const decrease = () => {
        if (value > min) {
            triggerHaptic();
            onChange(Math.max(min, value - step));
        }
    };

    const increase = () => {
        if (value < max) {
            triggerHaptic();
            onChange(Math.min(max, value + step));
        }
    };

    const isLarge = size === "large";

    return (
        <View style={styles.container}>
            <TouchableOpacity
                onPress={decrease}
                disabled={value <= min}
                activeOpacity={0.7}
                style={[
                    styles.button,
                    {
                        backgroundColor: colors.surface,
                        borderColor: colors.border
                    },
                    isLarge && styles.buttonLarge,
                    value <= min && {
                        backgroundColor: colors.muted + "20",
                        borderColor: colors.border
                    },
                ]}
            >
                <Text
                    style={[
                        styles.buttonText,
                        { color: colors.foreground },
                        isLarge && styles.buttonTextLarge,
                        value <= min && { color: colors.muted },
                    ]}
                >
                    −
                </Text>
            </TouchableOpacity>

            <View style={[styles.display, isLarge && styles.displayLarge]}>
                <Text style={[styles.value, { color: colors.foreground }, isLarge && styles.valueLarge]}>
                    {prefix}{value.toLocaleString()}{suffix && <Text style={[styles.suffix, { color: colors.muted }]}>{suffix}</Text>}
                </Text>
            </View>

            <TouchableOpacity
                onPress={increase}
                disabled={value >= max}
                activeOpacity={0.7}
                style={[
                    styles.button,
                    {
                        backgroundColor: colors.surface,
                        borderColor: colors.border
                    },
                    isLarge && styles.buttonLarge,
                    value >= max && {
                        backgroundColor: colors.muted + "20",
                        borderColor: colors.border
                    },
                ]}
            >
                <Text
                    style={[
                        styles.buttonText,
                        { color: colors.foreground },
                        isLarge && styles.buttonTextLarge,
                        value >= max && { color: colors.muted },
                    ]}
                >
                    +
                </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
    },
    button: {
        width: 52,
        height: 52,
        borderRadius: 26,
        borderWidth: 2,
        alignItems: "center",
        justifyContent: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 6,
        elevation: 2,
    },
    buttonLarge: {
        width: 60,
        height: 60,
        borderRadius: 30,
    },
    buttonText: {
        fontSize: 26,
        fontFamily: "PlusJakartaSans_600SemiBold",
    },
    buttonTextLarge: {
        fontSize: 30,
    },
    display: {
        minWidth: 120,
        alignItems: "center",
        paddingHorizontal: 8,
    },
    displayLarge: {
        minWidth: 140,
    },
    value: {
        fontSize: 32,
        fontFamily: "PlusJakartaSans_700Bold",
    },
    valueLarge: {
        fontSize: 40,
    },
    suffix: {
        fontSize: 16,
        fontFamily: "PlusJakartaSans_400Regular",
    },
});
