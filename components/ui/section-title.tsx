import React from "react";
import { Text, View, StyleSheet, ViewStyle } from "react-native";
import { useColors } from "@/hooks/use-colors";

interface SectionTitleProps {
    title: string;
    hint?: string;
    style?: ViewStyle;
}

export function SectionTitle({ title, hint, style }: SectionTitleProps) {
    const colors = useColors();
    return (
        <View style={[styles.container, style]}>
            <Text style={[styles.title, { color: colors.foreground }]}>{title}</Text>
            {hint && <Text style={[styles.hint, { color: colors.muted }]}>{hint}</Text>}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 14,
    },
    title: {
        fontSize: 17,
        fontFamily: "PlusJakartaSans_600SemiBold",
        marginBottom: 4,
    },
    hint: {
        fontSize: 13,
        fontFamily: "PlusJakartaSans_400Regular",
    },
});
