import { useRef, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, { FadeInUp, ZoomIn } from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import ConfettiCannon from 'react-native-confetti-cannon';
import { LinearGradient } from "expo-linear-gradient";

const { width, height } = Dimensions.get("window");

export default function SuccessScreen() {
    const router = useRouter();
    const params = useLocalSearchParams();
    const confettiRef = useRef<ConfettiCannon>(null);

    const title = params.title || "Success!";
    const subtitle = params.subtitle || "Your transaction was completed";
    const amount = params.amount ? params.amount.toString() : null;
    const nextRoute = params.nextRoute as string || "/home";

    // Auto-redirect effect (optional, or just wait for user)
    // Let's keep it manual or auto? User said "just return to home" was boring.
    // Let's make it manual "Done" button, but allow auto after 5s.

    const handleComplete = () => {
        router.dismissAll();
        router.push("/home"); // Reset stack effectively
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={['#10B981', '#059669']}
                style={StyleSheet.absoluteFillObject}
            />

            <ConfettiCannon
                count={200}
                origin={{ x: width / 2, y: -20 }}
                autoStart={true}
                fadeOut={true}
            />

            <SafeAreaView style={styles.content}>
                <Animated.View entering={ZoomIn.duration(600)} style={styles.iconCircle}>
                    <Ionicons name="checkmark" size={64} color="#059669" />
                </Animated.View>

                <Animated.View entering={FadeInUp.duration(600).delay(300)} style={styles.textContainer}>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.subtitle}>{subtitle}</Text>

                    {amount && (
                        <Text style={styles.amount}>-${parseFloat(amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}</Text>
                    )}
                </Animated.View>

                <Animated.View entering={FadeInUp.duration(600).delay(600)} style={styles.footer}>
                    <TouchableOpacity style={styles.button} onPress={handleComplete}>
                        <Text style={styles.buttonText}>Awesome!</Text>
                        <Ionicons name="arrow-forward" size={20} color="#059669" />
                    </TouchableOpacity>
                </Animated.View>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    content: {
        flex: 1,
        backgroundColor: 'transparent',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 30
    },
    iconCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 40,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
        elevation: 10,
    },
    textContainer: { alignItems: 'center' },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: '#FFFFFF',
        marginBottom: 12,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 18,
        color: 'rgba(255,255,255,0.9)',
        textAlign: 'center',
        marginBottom: 20,
        lineHeight: 24,
    },
    amount: {
        fontSize: 40,
        fontWeight: '700',
        color: '#FFFFFF',
        marginTop: 10,
    },
    footer: {
        position: 'absolute',
        bottom: 50,
        width: '100%',
    },
    button: {
        backgroundColor: '#FFFFFF',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 18,
        borderRadius: 20,
        gap: 8,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 5,
    },
    buttonText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#059669',
    },
});
