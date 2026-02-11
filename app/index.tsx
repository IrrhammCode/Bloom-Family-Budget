import { Redirect } from "expo-router";
import { useApp } from "@/lib/app-context";
import { View, ActivityIndicator } from "react-native";

export default function Index() {
  const { state } = useApp();

  if (state.isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  const href = state.profile.hasCompletedOnboarding ? "/home" : "/onboarding/welcome";
  return <Redirect href={href} />;
}
