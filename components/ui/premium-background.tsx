import React from "react";
import { StyleSheet, View, ViewStyle, Platform, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    Easing,
} from "react-native-reanimated";
import { useEffect } from "react";

interface PremiumBackgroundProps {
    children: React.ReactNode;
    style?: ViewStyle;
    variant?: "home" | "food" | "reno" | "investing" | "daily" | "tips" | "gold" | "bills";
}

import { useColors } from "@/hooks/use-colors";
import { useColorScheme } from "@/hooks/use-color-scheme";

const GRADIENT_PRESETS = {
    light: {
        home: ["#FDFCF8", "#F7F5F0", "#EBE7E0", "#FDFCF8"],
        food: ["#F4F7F4", "#E8EEE8", "#DBE5DB", "#F4F7F4"],
        reno: ["#F0F6F7", "#E0EBED", "#D1E0E3", "#F0F6F7"],
        investing: ["#FBF8F5", "#F5ECE6", "#EEDDD3", "#FBF8F5"],
        daily: ["#FFF9F0", "#FFF4E6", "#FAEBD7", "#FFF9F0"],
        tips: ["#FDFCF8", "#F0F6F1", "#E6F0E8", "#FDFCF8"],
        gold: ["#FFFDF5", "#FFFBE6", "#FFF5D1", "#FFFDF5"],
        bills: ["#F3E8FF", "#EDD9FC", "#E0C4F7", "#F3E8FF"],
    },
    dark: {
        home: ["#1A1A1E", "#222226", "#2A2A2E", "#1A1A1E"], // Deep Charcoal
        food: ["#1A1E1A", "#202620", "#2A332A", "#1A1E1A"], // Dark Sage
        reno: ["#1A1E20", "#202528", "#2A3034", "#1A1E20"], // Dark Ocean
        investing: ["#1E1C1A", "#262220", "#332D2A", "#1E1C1A"], // Dark Bronze
        daily: ["#1E1B18", "#26221E", "#332D28", "#1E1B18"], // Dark Coffee
        tips: ["#1A1A1E", "#1F2220", "#2A2E2C", "#1A1A1E"], // Dark Mix
        gold: ["#12100B", "#1C190F", "#2B2613", "#12100B"], // Deep Luxe Gold
        bills: ["#1E1A22", "#251F2A", "#2E2536", "#1E1A22"], // Dark Purple
    }
};

export function PremiumBackground({
    children,
    style,
    variant = "home",
}: PremiumBackgroundProps) {
    const colorScheme = useColorScheme() ?? "light";
    const presets = GRADIENT_PRESETS[colorScheme] || GRADIENT_PRESETS.light;
    const gradientColors = presets[variant as keyof typeof presets] || presets.home;

    const shimmerProgress = useSharedValue(0);

    useEffect(() => {
        shimmerProgress.value = withRepeat(
            withTiming(1, { duration: 8000, easing: Easing.inOut(Easing.ease) }),
            -1,
            true
        );
    }, []);

    const shimmerStyle = useAnimatedStyle(() => ({
        opacity: (colorScheme === 'dark' ? 0.1 : 0.3) + shimmerProgress.value * 0.15,
    }));

    return (
        <View style={[styles.container, style, { backgroundColor: gradientColors[0] }]}>
            <LinearGradient
                colors={gradientColors as any}
                style={StyleSheet.absoluteFillObject}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                locations={[0, 0.3, 0.7, 1]}
            />
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#FBF9F6",
    },
    orb: {
        position: "absolute",
        width: 280,
        height: 280,
        borderRadius: 140,
        backgroundColor: "#8FAE8B",
        opacity: 0.08,
    },
    orbTop: {
        top: -80,
        right: -60,
    },
    orbBottom: {
        bottom: 100,
        left: -100,
        backgroundColor: "#D4A373",
        width: 220,
        height: 220,
        borderRadius: 110,
    },
});
