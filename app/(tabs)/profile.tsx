import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useApp } from "@/lib/app-context";
import { useSubscription } from "@/lib/subscription-provider";
import { GradientButton } from "@/components/ui/gradient-button";
import { Ionicons } from "@expo/vector-icons";
import { PremiumBackground } from "@/components/ui/premium-background";

export default function ProfileScreen() {
    const router = useRouter();
    const colors = useColors();
    const { state, resetApp } = useApp();
    const { isPremium, restorePurchases, resetSubscription } = useSubscription();

    const handleSignOut = () => {
        Alert.alert(
            "Need a break?",
            "You can sign back in anytime. Your data on this device will be cleared safely.",
            [
                { text: "Stay here", style: "cancel" },
                {
                    text: "Sign Out",
                    style: "destructive",
                    onPress: async () => {
                        await resetSubscription(); // Reset Premium status
                        await resetApp();
                        router.replace("/");
                    }
                }
            ]
        );
    };

    const handleRestore = async () => {
        Alert.alert("Restoring...", "Please wait while we check your purchase history.");
        const success = await restorePurchases();
        if (success) {
            Alert.alert("Success", "Your purchases have been restored! Welcome back to Premium.");
        } else {
            Alert.alert("No Purchases Found", "We couldn't find any active subscriptions. Need help?");
        }
    };

    const MenuItem = ({ icon, label, onPress }: { icon: any, label: string, onPress: () => void }) => (
        <TouchableOpacity style={styles.option} onPress={onPress} activeOpacity={0.7}>
            <Ionicons name={icon} size={22} color={colors.foreground} />
            <Text style={[styles.optionText, { color: colors.foreground }]}>{label}</Text>
            <Ionicons name="chevron-forward" size={20} color="#CCC" />
        </TouchableOpacity>
    );

    return (
        <PremiumBackground variant="home">
            <ScreenContainer edges={["top", "bottom", "left", "right"]} style={styles.transparent}>
                <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

                    <Text style={[styles.headerTitle, { color: colors.foreground }]}>My Profile</Text>

                    {/* Profile Card */}
                    <View style={[styles.profCard, { backgroundColor: colors.surface }]}>
                        <View style={[styles.avatar, { backgroundColor: isPremium ? "#D97706" : "#6B8E67" }]}>
                            <Text style={styles.avatarText}>{(state.profile.name || "S").charAt(0).toUpperCase()}</Text>
                        </View>
                        <View>
                            <Text style={[styles.name, { color: colors.foreground }]}>{state.profile.name || "Super Mum"}</Text>
                            <Text style={styles.status}>
                                {isPremium ? "Premium Member 🌟" : "Bloom Starter • Free Plan"}
                            </Text>
                        </View>
                    </View>

                    {/* ACCOUNTS Section */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>ACCOUNT</Text>
                        <View style={[styles.menuGroup, { backgroundColor: colors.surface }]}>
                            <MenuItem icon="notifications-outline" label="Notifications" onPress={() => { }} />
                            <View style={[styles.divider, { backgroundColor: colors.border }]} />
                            <MenuItem icon="card-outline" label="Subscription" onPress={() => router.push("/(tabs)/subscription")} />
                            <View style={[styles.divider, { backgroundColor: colors.border }]} />
                            <MenuItem icon="refresh-outline" label="Restore Purchases" onPress={handleRestore} />
                            <View style={[styles.divider, { backgroundColor: colors.border }]} />
                            <MenuItem icon="trash-outline" label="Reset Data (Start Fresh)" onPress={handleSignOut} />
                        </View>
                    </View>

                    {/* SUPPORT Section */}
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>HERE TO HELP</Text>
                        <View style={[styles.menuGroup, { backgroundColor: colors.surface }]}>
                            <MenuItem icon="help-circle-outline" label="Help Center" onPress={() => { }} />
                            <View style={[styles.divider, { backgroundColor: colors.border }]} />
                            <MenuItem icon="document-text-outline" label="Terms & Privacy" onPress={() => { }} />
                        </View>
                    </View>

                    <View style={styles.spacer} />

                    {/* Sign Out (Brown/Gold Color) */}
                    <TouchableOpacity
                        style={[styles.signOutButton, { backgroundColor: "#BA8E5E" }]} // Matching the brown/gold tone from screenshot
                        onPress={handleSignOut}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.signOutText}>Sign Out</Text>
                    </TouchableOpacity>

                </ScrollView>
            </ScreenContainer>
        </PremiumBackground>
    );
}

const styles = StyleSheet.create({
    transparent: { backgroundColor: "transparent" },
    scrollContent: { padding: 24, paddingBottom: 100 },
    headerTitle: {
        fontSize: 32,
        fontFamily: "PlusJakartaSans_700Bold",
        marginBottom: 24,
    },
    profCard: {
        flexDirection: "row",
        alignItems: "center",
        padding: 24,
        borderRadius: 24,
        gap: 16,
        marginBottom: 32,
        // Soft spread shadow
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 15,
        elevation: 3,
    },
    avatar: {
        width: 64,
        height: 64,
        borderRadius: 32,
        alignItems: "center",
        justifyContent: "center",
    },
    avatarText: {
        fontSize: 26,
        color: "#FFF",
        fontFamily: "PlusJakartaSans_700Bold",
    },
    name: {
        fontSize: 20,
        fontFamily: "PlusJakartaSans_700Bold",
        marginBottom: 4,
    },
    status: {
        fontSize: 14,
        color: "#888",
        fontFamily: "PlusJakartaSans_500Medium",
    },
    section: {
        marginBottom: 24,
        gap: 12,
    },
    sectionTitle: {
        fontSize: 13,
        color: "#888",
        fontFamily: "PlusJakartaSans_600SemiBold",
        marginBottom: 8,
        textTransform: "uppercase",
        letterSpacing: 1.2,
    },
    menuGroup: {
        borderRadius: 20,
        paddingHorizontal: 6,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 1,
    },
    option: {
        flexDirection: "row",
        alignItems: "center",
        padding: 18,
        gap: 14,
    },
    optionText: {
        flex: 1,
        fontSize: 16,
        fontFamily: "PlusJakartaSans_500Medium",
    },
    divider: {
        height: 1,
        backgroundColor: "#F5F5F5",
        marginLeft: 54, // Indent to align with text
    },
    spacer: { height: 20 },
    signOutButton: {
        width: "100%",
        paddingVertical: 18,
        borderRadius: 16,
        alignItems: "center",
        shadowColor: "#BA8E5E",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    signOutText: {
        color: "#FFF",
        fontSize: 17,
        fontWeight: "600",
        fontFamily: "PlusJakartaSans_700Bold",
    }
});
