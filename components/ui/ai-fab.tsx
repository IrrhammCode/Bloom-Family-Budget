import React from "react";
import { TouchableOpacity, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Animated, {
    FadeInUp,
} from "react-native-reanimated";
import { useRouter } from "expo-router";

export function AIFab() {
    const router = useRouter();

    const handlePress = () => {
        router.push("/chat");
    };

    return (
        <Animated.View entering={FadeInUp.delay(1000).springify()} style={styles.container}>
            <TouchableOpacity
                onPress={handlePress}
                activeOpacity={0.8}
                style={styles.button}
            >
                <View style={styles.content}>
                    <Ionicons name="sparkles" size={20} color="#FFF" />
                    <Text style={styles.text}>Ask Bloom</Text>
                </View>
            </TouchableOpacity>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: "absolute",
        bottom: 110, // Clear the floating tab bar (24 + 64 + 22 gap)
        right: 24,
        zIndex: 999,
    },
    button: {
        backgroundColor: "#6B8E67", // New Primary Sage
        height: 50,
        borderRadius: 25,
        paddingHorizontal: 20,
        justifyContent: "center",
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 6,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.2)",
    },
    content: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
    },
    text: {
        color: "#FFF",
        fontFamily: "PlusJakartaSans_700Bold",
        fontSize: 14,
    },
});
