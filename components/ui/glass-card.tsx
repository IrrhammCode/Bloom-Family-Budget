import React from "react";
import { StyleSheet, View, ViewStyle, Platform } from "react-native";
import { BlurView } from "expo-blur";
import { useColors } from "@/hooks/use-colors";

interface GlassCardProps {
    children: React.ReactNode;
    intensity?: number;
    style?: ViewStyle;
}

export function GlassCard({ children, intensity = 20, style }: GlassCardProps) {
    const colors = useColors();

    if (Platform.OS === "web") {
        return (
            <View
                style={[
                    styles.container,
                    {
                        backgroundColor: "rgba(255, 255, 255, 0.6)",
                        borderColor: "rgba(255, 255, 255, 0.5)",
                        borderWidth: 1,
                        // Backdrop filter for web support would go here in CSS
                    },
                    style,
                ]}
            >
                {children}
            </View>
        );
    }

    return (
        <View style={[styles.overflow, style]}>
            <BlurView intensity={intensity} tint="light" style={styles.blur}>
                <View
                    style={[
                        styles.container,
                        {
                            backgroundColor: "rgba(255, 255, 255, 0.4)",
                            borderColor: "rgba(255, 255, 255, 0.3)",
                            borderWidth: 1,
                        },
                    ]}
                >
                    {children}
                </View>
            </BlurView>
        </View>
    );
}

const styles = StyleSheet.create({
    overflow: {
        borderRadius: 24,
        overflow: "hidden",
    },
    blur: {
        width: "100%",
        height: "100%",
    },
    container: {
        padding: 20,
        width: "100%",
        height: "100%",
    },
});
