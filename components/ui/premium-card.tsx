import React from "react";
import { StyleSheet, View, ViewStyle, Platform, Text, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    interpolate,
    Extrapolation,
} from "react-native-reanimated";

interface PremiumCardProps {
    children: React.ReactNode;
    style?: ViewStyle;
    variant?: "elevated" | "glass" | "outlined";
    onPress?: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function PremiumCard({
    children,
    style,
    variant = "elevated",
    onPress,
}: PremiumCardProps) {
    const scale = useSharedValue(1);
    const pressed = useSharedValue(0);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: scale.value }],
            shadowOpacity: interpolate(pressed.value, [0, 1], [0.08, 0.12], Extrapolation.CLAMP),
        };
    });

    const handlePressIn = () => {
        scale.value = withSpring(0.98, { damping: 15, stiffness: 300 });
        pressed.value = withSpring(1);
    };

    const handlePressOut = () => {
        scale.value = withSpring(1, { damping: 15, stiffness: 300 });
        pressed.value = withSpring(0);
    };

    const cardStyles = [
        styles.base,
        variant === "elevated" && styles.elevated,
        variant === "glass" && styles.glass,
        variant === "outlined" && styles.outlined,
        style,
    ];

    if (onPress) {
        return (
            <AnimatedPressable
                onPress={onPress}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                style={[cardStyles, animatedStyle]}
            >
                {children}
            </AnimatedPressable>
        );
    }

    return <View style={cardStyles}>{children}</View>;
}

const styles = StyleSheet.create({
    base: {
        borderRadius: 24,
        overflow: "hidden",
    },
    elevated: {
        backgroundColor: "#FFFFFF",
        shadowColor: "#1A1A2E",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.08,
        shadowRadius: 24,
        elevation: 8,
    },
    glass: {
        backgroundColor: "rgba(255, 255, 255, 0.65)",
        borderWidth: 1,
        borderColor: "rgba(255, 255, 255, 0.4)",
        // Note: Blur effect requires BlurView wrapper for native
    },
    outlined: {
        backgroundColor: "transparent",
        borderWidth: 1.5,
        borderColor: "#E5E0D8",
    },
});
