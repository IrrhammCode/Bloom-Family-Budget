import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Image } from "expo-image";
import Animated, { FadeInUp, ZoomIn } from "react-native-reanimated";
import ConfettiCannon from "react-native-confetti-cannon"; // We might need to handle this if not installed, but for now let's use simple SVG or animations
// Actually, let's stick to standard animations to avoid dependency hell for now.
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useMission } from "@/lib/mission-context";
import { useEffect, useState } from "react";
import { Ionicons } from "@expo/vector-icons";

export default function ClaimSavingsScreen() {
    const router = useRouter();
    const colors = useColors();
    const { completeMission } = useMission();
    const [claimed, setClaimed] = useState(false);

    // Mock savings calculation (Future: Compare Actual vs Budget)
    const SAVINGS_AMOUNT = 34.50;

    const handleClaim = () => {
        completeMission(SAVINGS_AMOUNT);
        setClaimed(true);
        setTimeout(() => {
            router.dismissAll();
            router.replace("/home");
        }, 2000);
    };

    return (
        <ScreenContainer edges={["top", "left", "right"]}>
            <View style={styles.container}>
                {!claimed ? (
                    <Animated.View entering={FadeInUp.duration(600)} style={styles.content}>
                        <Image
                            source={require("@/assets/images/illustrations/icon-food.png")}
                            style={styles.icon}
                            contentFit="contain"
                        />
                        <Text style={[styles.title, { color: colors.foreground }]}>Mission Complete!</Text>
                        <Text style={[styles.subtitle, { color: colors.muted }]}>
                            You stuck to your list and avoided impulse buys.
                        </Text>

                        <View style={[styles.savingsCard, { backgroundColor: colors.accent + "15", borderColor: colors.accent }]}>
                            <Text style={[styles.savingsLabel, { color: colors.accent }]}>POTENTIAL SAVINGS</Text>
                            <Text style={[styles.savingsAmount, { color: colors.accent }]}>${SAVINGS_AMOUNT.toFixed(2)}</Text>
                        </View>

                        <TouchableOpacity
                            style={[styles.claimButton, { backgroundColor: colors.accent }]}
                            onPress={handleClaim}
                        >
                            <View style={styles.claimBtnContent}>
                                <Text style={styles.claimButtonText}>Claim Savings</Text>
                                <Ionicons name="wallet" size={20} color="#FAFAFA" />
                            </View>
                        </TouchableOpacity>
                    </Animated.View>
                ) : (
                    <Animated.View entering={ZoomIn.duration(400)} style={styles.successContent}>
                        <View style={styles.successIconBg}>
                            <Ionicons name="checkmark-circle" size={72} color="#22C55E" />
                        </View>
                        <Text style={[styles.successTitle, { color: colors.foreground }]}>Added to Jar!</Text>
                    </Animated.View>
                )}
            </View>
        </ScreenContainer>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
    content: { alignItems: 'center', width: '100%' },
    icon: { width: 100, height: 100, marginBottom: 24 },
    title: { fontSize: 32, fontWeight: '800', marginBottom: 8, textAlign: 'center' },
    subtitle: { fontSize: 16, textAlign: 'center', marginBottom: 40, paddingHorizontal: 20 },
    savingsCard: { padding: 32, borderRadius: 24, alignItems: 'center', width: '100%', borderWidth: 2, marginBottom: 40 },
    savingsLabel: { fontSize: 13, fontWeight: '700', letterSpacing: 1.5, marginBottom: 8 },
    savingsAmount: { fontSize: 48, fontWeight: '800' },
    claimButton: { width: '100%', padding: 20, borderRadius: 16, alignItems: 'center', shadowColor: "#000", shadowOffset: { height: 4, width: 0 }, shadowOpacity: 0.2 },
    claimBtnContent: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    claimButtonText: { color: '#FAFAFA', fontSize: 18, fontWeight: '700' },
    successContent: { alignItems: 'center' },
    successIconBg: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#E8F5EE', alignItems: 'center', justifyContent: 'center' },
    successTitle: { fontSize: 28, fontWeight: '800', marginTop: 24 }
});
