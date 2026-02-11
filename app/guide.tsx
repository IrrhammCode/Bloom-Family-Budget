import { Text, View, TouchableOpacity, ScrollView, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeInUp } from "react-native-reanimated";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";

export default function GuideScreen() {
  const router = useRouter();
  const colors = useColors();

  const tips = [
    {
      title: "Start small, start now",
      description: "Even $5 a week adds up. The best time to start was yesterday. The second best time is today.",
    },
    {
      title: "Emergency fund first",
      description: "Before investing, try to save 3-6 months of expenses. This protects you from life's surprises.",
    },
    {
      title: "Understand what you own",
      description: "Only invest in things you understand. If someone can't explain it simply, be cautious.",
    },
    {
      title: "Time in the market",
      description: "Trying to time the market rarely works. Consistent, regular investing usually wins.",
    },
    {
      title: "Diversification matters",
      description: "Don't put all your eggs in one basket. Spread your investments across different areas.",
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
        <Animated.View entering={FadeInUp.duration(500)} className="px-6 pt-4 pb-6">
          <TouchableOpacity 
            onPress={() => router.back()}
            className="mb-4"
          >
            <Text className="text-primary">← Back</Text>
          </TouchableOpacity>
          
          <Text className="text-2xl font-semibold text-foreground mb-2">
            Investing Guide
          </Text>
          <Text className="text-base text-muted leading-6">
            When you're ready. No pressure.
          </Text>
        </Animated.View>

        {/* Introduction */}
        <Animated.View entering={FadeInUp.duration(500).delay(100)} className="px-6 mb-6">
          <View style={[styles.introCard, { backgroundColor: colors.primary + "15" }]}>
            <Text className="text-base text-foreground leading-6">
              Investing can feel overwhelming, but it doesn't have to be. 
              These are simple principles to keep in mind — whenever you feel ready to explore.
            </Text>
          </View>
        </Animated.View>

        {/* Tips */}
        {tips.map((tip, index) => (
          <Animated.View
            key={index}
            entering={FadeInUp.duration(500).delay(200 + index * 100)}
            className="px-6 mb-4"
          >
            <View style={[styles.tipCard, { backgroundColor: colors.surface }]}>
              <View className="flex-row items-start">
                <View 
                  style={[styles.tipNumber, { backgroundColor: colors.accent + "30" }]}
                >
                  <Text style={{ color: colors.accent }} className="font-semibold">
                    {index + 1}
                  </Text>
                </View>
                <View className="flex-1">
                  <Text className="text-base font-medium text-foreground mb-2">
                    {tip.title}
                  </Text>
                  <Text className="text-sm text-muted leading-5">
                    {tip.description}
                  </Text>
                </View>
              </View>
            </View>
          </Animated.View>
        ))}

        {/* Disclaimer */}
        <Animated.View 
          entering={FadeInUp.duration(500).delay(700)}
          className="px-6 mb-6"
        >
          <View style={[styles.disclaimerCard, { borderColor: colors.border }]}>
            <Text className="text-xs text-muted text-center leading-5">
              This is general information only, not financial advice. 
              Consider speaking with a qualified financial advisor before making investment decisions.
            </Text>
          </View>
        </Animated.View>

        {/* Closure */}
        <Animated.View 
          entering={FadeInUp.duration(500).delay(800)}
          className="px-6 pb-12"
        >
          <Text className="text-sm text-muted text-center italic">
            There's no rush.{"\n"}
            Take your time with this.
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
  introCard: {
    padding: 20,
    borderRadius: 16,
  },
  tipCard: {
    padding: 16,
    borderRadius: 12,
  },
  tipNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  disclaimerCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
});
