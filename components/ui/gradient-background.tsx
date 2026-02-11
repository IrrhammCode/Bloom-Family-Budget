import React from "react";
import { StyleSheet, ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useColors } from "@/hooks/use-colors";

interface GradientBackgroundProps {
    children: React.ReactNode;
    style?: ViewStyle;
}

export function GradientBackground({ children, style }: GradientBackgroundProps) {
    const colors = useColors();

    return (
        <LinearGradient
            // Gentle gradient from Top-Left to Bottom-Right
            // Light mode: Very subtle Sand -> White -> Mist
            colors={["#FBF9F6", "#FFFFFF", "#F2EFE9"]}
            style={[styles.container, style]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
        >
            {children}
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});
