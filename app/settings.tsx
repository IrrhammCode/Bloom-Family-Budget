import { Text, View, TouchableOpacity, StyleSheet, ScrollView, Alert, Platform } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeInUp } from "react-native-reanimated";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useApp } from "@/lib/app-context";

export default function SettingsScreen() {
  const router = useRouter();
  const colors = useColors();
  const { state, resetApp } = useApp();

  const handleBack = () => {
    router.back();
  };

  const handleEditProfile = () => {
    router.push("/onboarding/step1" as any);
  };

  const handleResetApp = () => {
    if (Platform.OS === "web") {
      if (confirm("Are you sure you want to reset all data? This cannot be undone.")) {
        resetApp();
        router.replace("/");
      }
    } else {
      Alert.alert(
        "Reset App",
        "Are you sure you want to reset all data? This cannot be undone.",
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Reset",
            style: "destructive",
            onPress: () => {
              resetApp();
              router.replace("/");
            }
          },
        ]
      );
    }
  };

  const profileInfo = [
    { label: "Name", value: state.profile.name || "Not set" },
    { label: "Household size", value: `${state.profile.householdSize} people` },
    {
      label: "Income range",
      value: state.profile.incomeRange === "under_2k" ? "Under $2,000" :
        state.profile.incomeRange === "2k_4k" ? "$2,000 - $4,000" :
          state.profile.incomeRange === "4k_6k" ? "$4,000 - $6,000" : "Over $6,000"
    },
    {
      label: "Main focus",
      value: state.profile.stressPoint === "food" ? "Grocery costs" :
        state.profile.stressPoint === "bills" ? "Monthly bills" :
          state.profile.stressPoint === "debt" ? "Paying off debt" :
            state.profile.stressPoint === "savings" ? "Building savings" :
              state.profile.stressPoint === "investing" ? "Growing money" : "General"
    },
  ];

  return (
    <ScreenContainer edges={["top", "left", "right"]}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View className="px-6 pt-4">
          <TouchableOpacity onPress={handleBack} className="mb-4">
            <Text className="text-primary">← Back</Text>
          </TouchableOpacity>

          <Animated.View entering={FadeInUp.duration(500)}>
            <Text className="text-2xl font-semibold text-foreground">Settings</Text>
          </Animated.View>
        </View>

        {/* Profile Section */}
        <Animated.View entering={FadeInUp.duration(500).delay(100)} className="px-6 mt-6">
          <Text className="text-lg font-semibold text-foreground mb-4">Your Profile</Text>
          <View style={[styles.profileCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            {profileInfo.map((item, index) => (
              <View
                key={index}
                style={[
                  styles.profileRow,
                  index < profileInfo.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border }
                ]}
              >
                <Text className="text-sm text-muted">{item.label}</Text>
                <Text className="text-sm font-medium text-foreground">{item.value}</Text>
              </View>
            ))}
          </View>
          <TouchableOpacity
            onPress={handleEditProfile}
            style={[styles.editButton, { borderColor: colors.border }]}
            activeOpacity={0.7}
          >
            <Text style={{ color: colors.primary }} className="font-medium">
              Edit Profile
            </Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Interests */}
        <Animated.View entering={FadeInUp.duration(500).delay(200)} className="px-6 mt-6">
          <Text className="text-lg font-semibold text-foreground mb-4">Your Interests</Text>
          <View className="flex-row flex-wrap gap-2">
            {state.profile.interests.map((interest) => (
              <View
                key={interest}
                style={[styles.interestBadge, { backgroundColor: colors.primary + "15", borderColor: colors.primary + "30" }]}
              >
                <Text style={{ color: colors.primary }} className="text-sm font-medium">
                  {interest === "food" ? "Food & Meals" :
                    interest === "home" ? "Home & Bills" :
                      interest === "shopping" ? "Smart Shopping" :
                        interest === "investing" ? "Investing" : "Daily Tips"}
                </Text>
              </View>
            ))}
          </View>
        </Animated.View>

        {/* Stats */}
        <Animated.View entering={FadeInUp.duration(500).delay(300)} className="px-6 mt-6">
          <Text className="text-lg font-semibold text-foreground mb-4">Your Progress</Text>
          <View style={[styles.statsCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <View className="flex-row">
              <View className="flex-1 items-center py-4">
                <Text className="text-2xl font-bold text-foreground">{state.savedTips.length}</Text>
                <Text className="text-xs text-muted mt-1">Tips Saved</Text>
              </View>
              <View style={[styles.statsDivider, { backgroundColor: colors.border }]} />
              <View className="flex-1 items-center py-4">
                <Text className="text-2xl font-bold text-foreground">{state.currentMealPlan ? 1 : 0}</Text>
                <Text className="text-xs text-muted mt-1">Meal Plans</Text>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* About */}
        <Animated.View entering={FadeInUp.duration(500).delay(400)} className="px-6 mt-6">
          <Text className="text-lg font-semibold text-foreground mb-4">About</Text>
          <View style={[styles.aboutCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text className="text-sm text-muted leading-5">
              Bloom AI helps busy mums save money and build financial confidence through
              practical tips, meal planning, and gentle guidance on investing basics.
            </Text>
            <Text className="text-xs text-muted mt-4">Version 1.0.0</Text>
          </View>
        </Animated.View>

        {/* Reset */}
        <Animated.View entering={FadeInUp.duration(500).delay(500)} className="px-6 mt-8 mb-8">
          <TouchableOpacity
            onPress={handleResetApp}
            style={[styles.resetButton, { borderColor: colors.error }]}
            activeOpacity={0.7}
          >
            <Text style={{ color: colors.error }}>Reset All Data</Text>
          </TouchableOpacity>
          <Text className="text-xs text-muted text-center mt-2">
            This will delete all your saved data and preferences.
          </Text>
        </Animated.View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 40,
  },
  profileCard: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: "hidden",
  },
  profileRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  editButton: {
    marginTop: 12,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
  },
  interestBadge: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  statsCard: {
    borderRadius: 14,
    borderWidth: 1,
  },
  statsDivider: {
    width: 1,
    marginVertical: 16,
  },
  aboutCard: {
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
  },
  resetButton: {
    paddingVertical: 14,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
  },
});
