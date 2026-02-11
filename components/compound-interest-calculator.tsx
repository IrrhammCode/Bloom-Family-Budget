import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from "react-native";
import Animated, { FadeIn, useAnimatedStyle, withTiming, useSharedValue, withSpring } from "react-native-reanimated";
import { useColors } from "@/hooks/use-colors";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";

export function CompoundInterestCalculator() {
    const colors = useColors();

    // State
    const [weeklySavings, setWeeklySavings] = useState(50);
    const [years, setYears] = useState(10);
    const [returnRate, setReturnRate] = useState(7);

    // Results
    const [totalValue, setTotalValue] = useState(0);
    const [totalContributed, setTotalContributed] = useState(0);
    const [interestEarned, setInterestEarned] = useState(0);

    // Animation values
    const barHeight = useSharedValue(0);

    useEffect(() => {
        calculate();
    }, [weeklySavings, years, returnRate]);

    const calculate = () => {
        const r = returnRate / 100;
        const n = 52; // Weekly contributions
        const t = years;
        const PMT = weeklySavings;

        // Future Value
        const fv = PMT * ((Math.pow(1 + r / n, n * t) - 1) / (r / n));
        const totalContr = PMT * n * t;

        setTotalValue(fv);
        setTotalContributed(totalContr);
        setInterestEarned(fv - totalContr);

        // Animate bar
        const maxVal = 500000;
        const percentage = Math.min(fv / maxVal, 1);
        barHeight.value = withSpring(percentage, { damping: 12 });
    };

    // Dream Mapping
    const getDream = (value: number) => {
        if (value < 5000) return { label: "Luxury Spa Weekend", emoji: "🧘‍♀️" };
        if (value < 15000) return { label: "Family Holiday", emoji: "🏖️" };
        if (value < 35000) return { label: "Kitchen Reno", emoji: "🍳" };
        if (value < 60000) return { label: "New Car", emoji: "🚗" };
        if (value < 100000) return { label: "Uni Fund", emoji: "🎓" };
        return { label: "House Deposit", emoji: "🏠" };
    };

    const dream = getDream(totalValue);
    const coffeeCount = Math.round(weeklySavings / 5.5); // Avg coffee price

    const PresetButton = ({ label, value, current, setter }: { label: string, value: number, current: number, setter: (v: number) => void }) => (
        <TouchableOpacity
            onPress={() => setter(value)}
            style={[
                styles.presetBtn,
                {
                    backgroundColor: current === value ? colors.primary : colors.surface,
                    borderColor: current === value ? colors.primary : colors.border
                }
            ]}
        >
            <Text style={[
                styles.presetBtnText,
                { color: current === value ? "#FFF" : colors.muted }
            ]}>{label}</Text>
        </TouchableOpacity>
    );

    const barStyle = useAnimatedStyle(() => {
        return {
            height: 4 + (barHeight.value * 150), // Min height 4, max added 150
            opacity: withTiming(1, { duration: 500 })
        };
    });

    return (
        <View style={[styles.container, { backgroundColor: '#fff', borderColor: '#E2E8F0' }]}>
            <LinearGradient
                colors={['#F8FAFC', '#fff']}
                style={[StyleSheet.absoluteFillObject, { borderRadius: 24 }]}
            />

            <View style={styles.header}>
                <View style={[styles.iconContainer, { backgroundColor: "#4A829015" }]}>
                    <Text style={styles.headerEmoji}>✨</Text>
                </View>
                <View>
                    <Text style={[styles.title, { color: "#1E293B" }]}>Dream Builder</Text>
                    <Text style={[styles.subtitle, { color: "#64748B" }]}>Turn small savings into big dreams</Text>
                </View>
            </View>

            {/* Input Section */}
            <View style={styles.inputGroup}>
                <View style={styles.labelRow}>
                    <Text style={[styles.label, { color: "#64748B" }]}>I can save weekly:</Text>
                    <Text style={styles.coffeeLabel}>≈ {coffeeCount} coffees ☕</Text>
                </View>
                <View style={styles.presetRow}>
                    {[25, 50, 100, 200].map(val => (
                        <PresetButton key={val} label={`$${val}`} value={val} current={weeklySavings} setter={setWeeklySavings} />
                    ))}
                </View>
            </View>

            <View style={styles.inputGroup}>
                <Text style={[styles.label, { color: "#64748B" }]}>To achieve it in:</Text>
                <View style={styles.presetRow}>
                    {[3, 5, 10, 15].map(val => (
                        <PresetButton key={val} label={`${val}y`} value={val} current={years} setter={setYears} />
                    ))}
                </View>
            </View>

            {/* Dream Result */}
            <View style={styles.dreamResult}>
                <LinearGradient
                    colors={['#4A8290', '#3B6B78']}
                    style={[StyleSheet.absoluteFillObject, { borderRadius: 20 }]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                />

                <View style={styles.dreamHeader}>
                    <Text style={styles.dreamLabel}>YOU COULD AFFORD</Text>
                    <View style={styles.dreamTag}>
                        <Text style={styles.dreamTagText}>{dream.label} {dream.emoji}</Text>
                    </View>
                </View>

                <Text style={styles.bigValue}>
                    ${totalValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </Text>

                <View style={styles.statsRow}>
                    <View style={styles.stat}>
                        <Text style={styles.statLabel}>Your Cash</Text>
                        <Text style={styles.statValue}>${totalContributed.toLocaleString()}</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.stat}>
                        <Text style={[styles.statLabel, { color: '#FEF3C7' }]}>Free Growth</Text>
                        <Text style={[styles.statValue, { color: '#FEF3C7' }]}>+${Math.round(interestEarned).toLocaleString()}</Text>
                    </View>
                </View>
            </View>

            <Text style={[styles.disclaimer, { color: "#94A3B8" }]}>
                *Estimated at 7% return. Put your money to work!
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 20,
        borderRadius: 24,
        borderWidth: 1,
        marginVertical: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    header: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 24,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    headerEmoji: {
        fontSize: 24,
    },
    title: {
        fontSize: 20,
        fontWeight: "800",
        marginBottom: 2,
    },
    subtitle: {
        fontSize: 14,
    },
    inputGroup: {
        marginBottom: 20,
    },
    labelRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    label: {
        fontSize: 15,
        fontWeight: "600",
        marginBottom: 8,
    },
    coffeeLabel: {
        fontSize: 13,
        color: '#4A8290',
        fontWeight: '600',
        backgroundColor: '#F0FDFA',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
        overflow: 'hidden',
    },
    presetRow: {
        flexDirection: "row",
        gap: 10,
    },
    presetBtn: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 12,
        borderWidth: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    presetBtnText: {
        fontSize: 15,
        fontWeight: "700",
    },

    // Dream Result Styles
    dreamResult: {
        padding: 24,
        borderRadius: 20,
        marginTop: 8,
        alignItems: 'center',
        shadowColor: "#4A8290",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.25,
        shadowRadius: 16,
        elevation: 6,
    },
    dreamHeader: {
        alignItems: 'center',
        marginBottom: 12,
    },
    dreamLabel: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 12,
        fontWeight: '700',
        letterSpacing: 1,
        marginBottom: 8,
    },
    dreamTag: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 16,
        paddingVertical: 6,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    dreamTagText: {
        color: '#fff',
        fontWeight: '700',
        fontSize: 15,
    },
    bigValue: {
        fontSize: 38,
        fontWeight: '800',
        color: '#fff',
        marginBottom: 20,
        letterSpacing: -1,
    },
    statsRow: {
        flexDirection: 'row',
        width: '100%',
        backgroundColor: 'rgba(0,0,0,0.1)',
        borderRadius: 12,
        padding: 12,
        justifyContent: 'space-around',
        alignItems: 'center',
    },
    stat: {
        alignItems: 'center',
    },
    statDivider: {
        width: 1,
        height: 24,
        backgroundColor: 'rgba(255,255,255,0.2)',
    },
    statLabel: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.8)',
        marginBottom: 2,
        fontWeight: '500',
    },
    statValue: {
        fontSize: 16,
        color: '#fff',
        fontWeight: '700',
    },

    disclaimer: {
        marginTop: 16,
        fontSize: 12,
        textAlign: "center",
        fontStyle: 'italic',
    },
});
