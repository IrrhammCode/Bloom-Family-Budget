import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, { FadeInUp, SlideInDown, SlideOutDown } from "react-native-reanimated";

interface NumericKeypadProps {
    onPress: (digit: string) => void;
    onDelete: () => void;
    onClose: () => void;
    isVisible: boolean;
}

const { width } = Dimensions.get("window");

export function NumericKeypad({ onPress, onDelete, onClose, isVisible }: NumericKeypadProps) {
    const insets = useSafeAreaInsets();

    if (!isVisible) return null;

    const handlePress = (key: string) => {
        onPress(key);
    };

    const keys = [
        ["1", "2", "3"],
        ["4", "5", "6"],
        ["7", "8", "9"],
        [".", "0", "del"], // Using . for potential decimals, or replace with empty
    ];

    return (
        <Animated.View
            entering={SlideInDown.springify().damping(30).mass(1).stiffness(200)}
            exiting={SlideOutDown}
            style={[styles.container, { bottom: -insets.bottom, paddingBottom: insets.bottom + 10 }]}
        >
            {/* Visual handle to indicate it's a drawer */}
            <View style={styles.handleContainer}>
                <View style={styles.handle} />
                <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                    <Text style={styles.closeText}>Done</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.grid}>
                {keys.map((row, rowIndex) => (
                    <View key={rowIndex} style={styles.row}>
                        {row.map((key) => {
                            if (key === "del") {
                                return (
                                    <TouchableOpacity
                                        key={key}
                                        style={styles.key}
                                        onPress={onDelete}
                                        activeOpacity={0.7}
                                    >
                                        <Ionicons name="backspace-outline" size={28} color="#4A4A4A" />
                                    </TouchableOpacity>
                                );
                            }

                            if (key === ".") {
                                return (
                                    <View key={key} style={styles.key} />
                                );
                            }

                            return (
                                <TouchableOpacity
                                    key={key}
                                    style={styles.key}
                                    onPress={() => handlePress(key)}
                                    activeOpacity={0.7}
                                >
                                    <Text style={styles.keyText}>{key}</Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                ))}
            </View>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: "#FFFFFF",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 20,
        paddingTop: 8,
        borderWidth: 1,
        borderColor: "#F0F0F0",
    },
    handleContainer: {
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 4,
        position: 'relative',
        height: 24, // Smaller handle area
    },
    handle: {
        width: 36,
        height: 4,
        backgroundColor: "#E0E0E0",
        borderRadius: 2,
        position: 'absolute',
        top: 8,
    },
    closeButton: {
        position: 'absolute',
        right: 20,
        top: 2,
    },
    closeText: {
        color: '#6B8E78',
        fontWeight: '700',
        fontSize: 14
    },
    grid: {
        paddingHorizontal: 10,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-evenly",
        marginBottom: 6, // Reduced row spacing
    },
    key: {
        width: (width - 40) / 3, // Wider keys
        height: 50, // Reduced height (was 60)
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 8, // Slightly less rounded
        backgroundColor: "transparent",
    },
    keyText: {
        fontSize: 24, // Reduced font size (was 28)
        fontWeight: "600",
        color: "#333",
        fontFamily: "PlusJakartaSans_600SemiBold",
    },
});
