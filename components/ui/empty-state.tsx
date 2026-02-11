import React from "react";
import { View, Text, StyleSheet, ViewStyle } from "react-native";
import { Image } from "expo-image";
import Animated, { FadeInUp } from "react-native-reanimated";
import { GradientButton } from "./gradient-button";

interface EmptyStateProps {
    title: string;
    description: string;
    image?: any; // require() source
    actionLabel?: string;
    onAction?: () => void;
    style?: ViewStyle;
}

export function EmptyState({
    title,
    description,
    image,
    actionLabel,
    onAction,
    style,
}: EmptyStateProps) {
    return (
        <View style={[styles.container, style]}>
            <Animated.View entering={FadeInUp.duration(600)} style={styles.imageContainer}>
                {image ? (
                    <Image
                        source={image}
                        style={styles.image}
                        contentFit="contain"
                    />
                ) : (
                    // Fallback emoji if no image provided
                    <Text style={styles.emoji}>✨</Text>
                )}
            </Animated.View>

            <Animated.View entering={FadeInUp.duration(600).delay(100)} style={styles.textContainer}>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.description}>{description}</Text>
            </Animated.View>

            {actionLabel && onAction && (
                <Animated.View entering={FadeInUp.duration(600).delay(200)} style={styles.actionContainer}>
                    <GradientButton
                        label={actionLabel}
                        onPress={onAction}
                        variant="primary"
                    />
                </Animated.View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 32,
        paddingVertical: 40,
    },
    imageContainer: {
        marginBottom: 24,
        alignItems: "center",
        justifyContent: "center",
        height: 200,
        width: 200,
    },
    image: {
        width: "100%",
        height: "100%",
    },
    emoji: {
        fontSize: 80,
    },
    textContainer: {
        alignItems: "center",
        marginBottom: 32,
    },
    title: {
        fontSize: 20,
        fontFamily: "PlusJakartaSans_700Bold",
        color: "#2D3436",
        textAlign: "center",
        marginBottom: 12,
    },
    description: {
        fontSize: 16,
        fontFamily: "PlusJakartaSans_400Regular",
        color: "#8B8680",
        textAlign: "center",
        lineHeight: 24,
    },
    actionContainer: {
        width: "100%",
        maxWidth: 240,
    },
});
