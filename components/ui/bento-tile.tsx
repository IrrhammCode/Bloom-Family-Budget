import React from "react";
import { StyleSheet, View, ViewStyle, Pressable, Text } from "react-native";
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    withTiming,
    interpolate,
    Extrapolation,
} from "react-native-reanimated";
import { LinearGradient } from "expo-linear-gradient";

interface BentoTileProps {
    children: React.ReactNode;
    size: "large" | "medium" | "small" | "wide";
    gradient?: [string, string];
    style?: ViewStyle;
    onPress?: () => void;
    delay?: number;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const SIZE_CONFIGS = {
    large: { flex: 2, aspectRatio: 1 },
    medium: { flex: 1, aspectRatio: 1 },
    small: { flex: 1, aspectRatio: 0.85 },
    wide: { flex: 1, aspectRatio: 2.2 },
};

export function BentoTile({
    children,
    size,
    gradient,
    style,
    onPress,
    delay = 0,
}: BentoTileProps) {
    const scale = useSharedValue(1);
    const pressed = useSharedValue(0);

    const animatedStyle = useAnimatedStyle(() => {
        const shadowOffset = interpolate(
            pressed.value,
            [0, 1],
            [12, 4],
            Extrapolation.CLAMP
        );
        return {
            transform: [
                { scale: scale.value },
                { translateY: interpolate(pressed.value, [0, 1], [0, 2], Extrapolation.CLAMP) },
            ],
            shadowOffset: { width: 0, height: shadowOffset },
            shadowOpacity: interpolate(pressed.value, [0, 1], [0.15, 0.08], Extrapolation.CLAMP),
        };
    });

    const handlePressIn = () => {
        scale.value = withSpring(0.97, { damping: 15, stiffness: 400 });
        pressed.value = withTiming(1, { duration: 100 });
    };

    const handlePressOut = () => {
        scale.value = withSpring(1, { damping: 12, stiffness: 300 });
        pressed.value = withTiming(0, { duration: 200 });
    };

    const config = SIZE_CONFIGS[size];

    const tileContent = gradient ? (
        <LinearGradient
            colors={gradient}
            style={[styles.gradientFill, styles.tileContent]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
        >
            {children}
        </LinearGradient>
    ) : (
        <View style={[styles.tileContent, styles.whiteFill]}>{children}</View>
    );

    if (onPress) {
        return (
            <AnimatedPressable
                onPress={onPress}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                style={[
                    styles.tile,
                    { aspectRatio: config.aspectRatio },
                    animatedStyle,
                    style,
                ]}
            >
                {tileContent}
            </AnimatedPressable>
        );
    }

    return (
        <Animated.View
            style={[
                styles.tile,
                { aspectRatio: config.aspectRatio },
                animatedStyle,
                style,
            ]}
        >
            {tileContent}
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    tile: {
        borderRadius: 28,
        overflow: "hidden",
        shadowColor: "#1A1A2E",
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.15,
        shadowRadius: 24,
        elevation: 10,
    },
    tileContent: {
        flex: 1,
        padding: 20,
        justifyContent: "space-between",
    },
    gradientFill: {
        flex: 1,
    },
    whiteFill: {
        backgroundColor: "#FFFFFF",
    },
});
