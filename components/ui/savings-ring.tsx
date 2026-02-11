import React, { useEffect } from "react";
import { View, StyleSheet, Text, ViewStyle } from "react-native";
import Animated, {
    useSharedValue,
    useAnimatedProps,
    withTiming,
    withSpring,
    Easing,
    useAnimatedStyle,
    withRepeat,
    withSequence,
} from "react-native-reanimated";
import Svg, { Circle, Defs, LinearGradient as SvgGradient, Stop } from "react-native-svg";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface SavingsRingProps {
    current: number;
    goal: number;
    size?: number;
    strokeWidth?: number;
    style?: ViewStyle;
    showLabel?: boolean;
}

export function SavingsRing({
    current,
    goal,
    size = 120,
    strokeWidth = 10,
    style,
    showLabel = true,
}: SavingsRingProps) {
    const progress = useSharedValue(0);
    const pulseScale = useSharedValue(1);
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;

    useEffect(() => {
        const targetProgress = Math.min(current / goal, 1);
        progress.value = withTiming(targetProgress, {
            duration: 1800,
            easing: Easing.out(Easing.cubic),
        });

        // Subtle pulse animation when near goal
        if (targetProgress > 0.8) {
            pulseScale.value = withRepeat(
                withSequence(
                    withTiming(1.02, { duration: 1000 }),
                    withTiming(1, { duration: 1000 })
                ),
                -1,
                true
            );
        }
    }, [current, goal]);

    const animatedProps = useAnimatedProps(() => ({
        strokeDashoffset: circumference * (1 - progress.value),
    }));

    const containerStyle = useAnimatedStyle(() => ({
        transform: [{ scale: pulseScale.value }],
    }));

    const percentage = Math.min(Math.round((current / goal) * 100), 100);

    return (
        <Animated.View style={[styles.container, { width: size, height: size }, containerStyle, style]}>
            <Svg width={size} height={size} style={styles.svg}>
                <Defs>
                    <SvgGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <Stop offset="0%" stopColor="#7A9A76" />
                        <Stop offset="50%" stopColor="#8FAE8B" />
                        <Stop offset="100%" stopColor="#A3C49F" />
                    </SvgGradient>
                </Defs>
                {/* Background circle */}
                <Circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke="#F0EDE8"
                    strokeWidth={strokeWidth}
                    fill="none"
                />
                {/* Progress circle */}
                <AnimatedCircle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    stroke="url(#progressGradient)"
                    strokeWidth={strokeWidth}
                    fill="none"
                    strokeDasharray={circumference}
                    animatedProps={animatedProps}
                    strokeLinecap="round"
                    rotation="-90"
                    origin={`${size / 2}, ${size / 2}`}
                />
            </Svg>
            {showLabel && (
                <View style={styles.centerContent}>
                    <Text style={styles.percentageText}>{percentage}%</Text>
                    <Text style={styles.labelText}>saved</Text>
                </View>
            )}
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        justifyContent: "center",
        alignItems: "center",
    },
    svg: {
        position: "absolute",
    },
    centerContent: {
        alignItems: "center",
    },
    percentageText: {
        fontSize: 22,
        fontWeight: "700",
        color: "#2D3436",
        fontFamily: "PlusJakartaSans_700Bold",
    },
    labelText: {
        fontSize: 10,
        color: "#8B8680",
        fontFamily: "PlusJakartaSans_400Regular",
        marginTop: 1,
        textTransform: "uppercase",
        letterSpacing: 0.5,
    },
});
