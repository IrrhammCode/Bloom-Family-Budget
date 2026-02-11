import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Stop } from 'react-native-svg';
import Animated, { useAnimatedProps, withTiming, useSharedValue, withDelay } from 'react-native-reanimated';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface BudgetRingProps {
    percentage: number;         // 0-100
    size?: number;
    strokeWidth?: number;
    remainingAmount?: number;
    label?: string;
    colors?: [string, string];  // Gradient colors
}

export function BudgetRing({
    percentage,
    size = 160,
    strokeWidth = 14,
    remainingAmount,
    label = "Budget Used",
    colors = ['#6B8E67', '#8FAE8B'],
}: BudgetRingProps) {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const center = size / 2;

    const progress = useSharedValue(0);

    React.useEffect(() => {
        progress.value = withDelay(300, withTiming(percentage / 100, { duration: 1000 }));
    }, [percentage]);

    const animatedProps = useAnimatedProps(() => ({
        strokeDashoffset: circumference * (1 - progress.value),
    }));

    // Determine color based on percentage
    const getStatusColor = () => {
        if (percentage <= 60) return ['#22C55E', '#16A34A'];  // Green - healthy
        if (percentage <= 85) return ['#F59E0B', '#D97706'];  // Amber - caution
        return ['#EF4444', '#DC2626'];                         // Red - over budget
    };

    const statusColors = colors[0] === '#6B8E67' ? getStatusColor() : colors;

    return (
        <View style={[styles.container, { width: size, height: size }]}>
            <Svg width={size} height={size} style={styles.svg}>
                <Defs>
                    <LinearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <Stop offset="0%" stopColor={statusColors[0]} />
                        <Stop offset="100%" stopColor={statusColors[1]} />
                    </LinearGradient>
                </Defs>

                {/* Background circle */}
                <Circle
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth={strokeWidth}
                />

                {/* Progress circle */}
                <AnimatedCircle
                    cx={center}
                    cy={center}
                    r={radius}
                    fill="none"
                    stroke="url(#ringGradient)"
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    animatedProps={animatedProps}
                    transform={`rotate(-90 ${center} ${center})`}
                />
            </Svg>

            {/* Center content */}
            <View style={styles.centerContent}>
                <Text style={styles.percentageText}>{Math.round(percentage)}%</Text>
                <Text style={styles.labelText}>{label}</Text>
                {remainingAmount !== undefined && (
                    <Text style={styles.remainingText}>
                        ${remainingAmount.toLocaleString()} left
                    </Text>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    svg: {
        position: 'absolute',
    },
    centerContent: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    percentageText: {
        fontSize: 32,
        fontWeight: '800',
        color: '#1E293B',
        letterSpacing: -1,
    },
    labelText: {
        fontSize: 12,
        fontWeight: '500',
        color: '#64748B',
        marginTop: 2,
    },
    remainingText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#22C55E',
        marginTop: 4,
    },
});
