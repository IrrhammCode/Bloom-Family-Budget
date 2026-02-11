import { useState, useRef, useEffect } from "react";
import {
  Text,
  View,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInUp, FadeIn } from "react-native-reanimated";
import { Image } from "expo-image";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";
import { useApp } from "@/lib/app-context";
import { API } from "@/lib/api"; // Standalone API
import Markdown from "react-native-markdown-display";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export default function ChatScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ context?: string; planContext?: string }>();
  const colors = useColors();
  const { state } = useApp();
  const scrollViewRef = useRef<ScrollView>(null);

  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const context = params.context || "general";
  const planContext = params.planContext;

  // Welcome message based on context
  useEffect(() => {
    let messageContent = "";

    // Parse planContext if available
    let planData: any = null;
    if (planContext) {
      try {
        planData = typeof planContext === 'string' ? JSON.parse(planContext) : planContext;
      } catch (e) {
        console.log("Error parsing planContext", e);
      }
    }

    if (planData) {
      // Dynamic messages based on plan data
      switch (context) {
        case 'food':
          if (planData.total_savings) {
            // Price Compare Result
            const percent = ((planData.total_savings / planData.total_original) * 100).toFixed(0);
            messageContent = `Great news! You found $${planData.total_savings.toFixed(2)} in savings (${percent}% cheaper).\n\nI can help you find where to buy these items or suggest even more affordable alternatives. What would you like to know?`;
          } else if (planData.weekly_plan) {
            // Meal Plan
            messageContent = `That's a lovely meal plan you've put together.\n\nThe total estimated cost is $${(planData.total_estimated_cost || 0).toFixed(2)}. I can help you find recipes for these meals or suggest ingredient swaps to save more money.`;
          } else {
            messageContent = "Hi there! I see you're exploring meal planning. I can help with batch cooking ideas, grocery savings tips, or recipe suggestions.";
          }
          break;

        case 'reno':
          messageContent = `A ${planData.skill_badge || 'renovation'} project for your ${planData.room || 'home'} – how exciting!\n\nBudget: $${planData.total_cost || 500}. I can help you find specific tutorials for "${planData.title}" or suggest tool alternatives to keep costs down.`;
          break;

        case 'daily':
          messageContent = `Your "${planData.title}" strategy looks solid.\n\nTrying to stick to $${planData.total_budget || 50}? I can give you a pep talk if you're tempted to spend, or suggest free activities for the day.`;
          break;

        case 'bills':
          if (planData.totalSavings) {
            messageContent = `Potential savings of $${planData.totalSavings}/year found – that's wonderful!\n\nI can guide you on how to negotiate with providers or explain the "Switch & Save" process. Which bill do you want to tackle first?`;
          } else {
            messageContent = "Hi! Let's tackle those bills. I can help you understand the savings analysis or switch providers. What's your question?";
          }
          break;

        case 'investing':
          messageContent = `Investing for "${planData.goal}" is a wonderful goal.\n\nWith $${planData.monthlyAmount}/mo, you could reach approximately $${Math.round(planData.estimatedReturn || 0).toLocaleString()} in ${planData.timeline} years. Would you like to understand the risks or how to open an account?`;
          break;

        default:
          messageContent = "Hi! I see you have a plan open. Ask me anything about it!";
      }
    } else {
      // Fallback to generic messages if no plan data
      const welcomeMessages: Record<string, string> = {
        food: "Hi there! I see you're exploring meal planning. I can help with batch cooking ideas, grocery savings tips, or recipe suggestions. What would you like to know?",
        home: "Hello! Looking to save on household bills? I can help with utility savings, home renovation tips, or bill management strategies. What's on your mind?",
        shopping: "Hi! Ready to shop smarter? I can help you find the best deals, compare brands, or plan your shopping trips. What would you like help with?",
        investing: "Hello! Interested in growing your money? I can explain investing basics in simple terms, no jargon. What would you like to learn about?",
        tips: "Hi there! Looking for money-saving tips? I've got plenty! Ask me anything about saving money in your daily life.",
        daily: "Hi! I see you have a daily budget plan. Need help sticking to it or finding cheaper alternatives?",
        reno: "Hello! Planning a renovation? I can help with material choices, DIY tips, or finding trades. Ask me anything about your plan!",
        bills: "Hi! Let's tackle those bills. I can help you understand the savings analysis or switch providers. What's your question?",
        general: "Hi! I'm Bloom, your friendly financial assistant. I'm here to help with meal planning, bill savings, smart shopping, or investing basics. What can I help you with today?",
      };
      messageContent = welcomeMessages[context] || welcomeMessages.general;
    }

    const welcomeMessage: Message = {
      id: "welcome",
      role: "assistant",
      content: messageContent,
    };

    setMessages([welcomeMessage]);
  }, [context, planContext]);

  const handleBack = () => {
    router.back();
  };

  const [isListening, setIsListening] = useState(false);

  const handleVoiceInput = () => {
    setIsListening(true);
    // Simulate listening delay
    setTimeout(() => {
      setIsListening(false);
      setInputText("Can you give me a budget recipe for tonight?");
    }, 2000);
  };

  const handleSend = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMessage: Message = {
      id: `user_${Date.now()}`,
      role: "user",
      content: inputText.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setIsLoading(true);

    // Scroll to bottom
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);

    try {
      // Prepare history (exclude welcome message)
      const history = messages
        .filter((m) => m.id !== "welcome")
        .map((m) => ({ role: m.role, content: m.content }));

      const result = await API.ai.chat({
        message: userMessage.content,
        context: Array.isArray(context) ? context[0] : context,
        planContext: Array.isArray(planContext) ? planContext[0] : planContext,
        history,
        userProfile: {
          name: state.profile.name || undefined,
          householdSize: state.profile.householdSize,
          incomeRange: state.profile.incomeRange,
          stressPoint: state.profile.stressPoint,
        },
      });

      const responseContent = typeof result.message === 'string' ? result.message : 'I received your message but had trouble formatting my response.';
      const assistantMessage: Message = {
        id: `assistant_${Date.now()}`,
        role: "assistant",
        content: responseContent,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      const errorMessage: Message = {
        id: `error_${Date.now()}`,
        role: "assistant",
        content: "I'm sorry, I'm having trouble connecting right now. Please try again in a moment.",
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  };

  const getContextTitle = () => {
    const titles: Record<string, string> = {
      food: "Food & Meals",
      home: "Home & Bills",
      shopping: "Smart Shopping",
      investing: "Investing",
      tips: "Daily Tips",
      general: "Ask Bloom",
    };
    return titles[context] || "Ask Bloom";
  };

  return (
    <ScreenContainer edges={["top", "left", "right"]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.container}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: colors.border, backgroundColor: colors.background }]}>
          <View style={styles.headerContent}>
            <View style={styles.headerTitle}>
              <TouchableOpacity onPress={handleBack} style={{ marginRight: 8, padding: 4 }}>
                <Ionicons name="chevron-back" size={24} color={colors.foreground} />
              </TouchableOpacity>
              <View style={[styles.avatarSmall, { backgroundColor: colors.primary + "15" }]}>
                <Image
                  source={require("@/assets/images/illustrations/ai-avatar.png")}
                  style={styles.avatarImage}
                  contentFit="contain"
                />
              </View>
              <Text style={[styles.headerTitleText, { color: colors.foreground }]}>Ask Bloom</Text>
            </View>
            <TouchableOpacity
              onPress={() => {
                // Optional: Clear chat or show info
              }}
              style={{ padding: 8 }}
            >
              <Ionicons name="ellipsis-horizontal" size={24} color={colors.foreground} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Messages */}
        <ScrollView
          ref={scrollViewRef}
          style={styles.messagesScroll}
          contentContainerStyle={styles.messagesContainer}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: false })}
        >
          {messages.map((message, index) => (
            <Animated.View
              key={message.id}
              entering={FadeInUp.duration(300).delay(index === messages.length - 1 ? 0 : 0)}
              style={[
                styles.messageBubble,
                message.role === "user"
                  ? [styles.userBubble, { backgroundColor: colors.primary }]
                  : [styles.assistantBubble, { backgroundColor: colors.surface, borderColor: colors.border }],
              ]}
            >
              {message.role === "assistant" && (
                <View style={[styles.avatarTiny, { backgroundColor: colors.primary + "15" }]}>
                  <Image
                    source={require("@/assets/images/illustrations/ai-avatar.png")}
                    style={styles.avatarTinyImage}
                    contentFit="contain"
                  />
                </View>
              )}
              {message.role === "user" ? (
                <Text style={[styles.messageText, { color: "#FFFFFF" }]}>
                  {message.content}
                </Text>
              ) : (
                <View style={{ flex: 1 }}>
                  <Markdown
                    style={{
                      body: {
                        color: colors.foreground,
                        fontSize: 15,
                        lineHeight: 22,
                      },
                      paragraph: {
                        marginTop: 0,
                        marginBottom: 10,
                        flexWrap: 'wrap',
                      },
                      strong: {
                        fontWeight: "700",
                        color: colors.foreground,
                      },
                      bullet_list: {
                        marginBottom: 10,
                      },
                      ordered_list: {
                        marginBottom: 10,
                      },
                      list_item: {
                        marginBottom: 6,
                        flexDirection: "row",
                        alignItems: "flex-start",
                      },
                      heading1: { marginBottom: 10, marginTop: 10 },
                      heading2: { marginBottom: 10, marginTop: 10 },
                      link: {
                        color: colors.primary,
                        textDecorationLine: "underline",
                      },
                    }}
                  >
                    {message.content}
                  </Markdown>
                </View>
              )}
            </Animated.View>
          ))}

          {isLoading && (
            <Animated.View
              entering={FadeIn.duration(200)}
              style={[styles.messageBubble, styles.assistantBubble, { backgroundColor: colors.surface, borderColor: colors.border }]}
            >
              <View style={[styles.avatarTiny, { backgroundColor: colors.primary + "15" }]}>
                <Image
                  source={require("@/assets/images/illustrations/ai-avatar.png")}
                  style={styles.avatarTinyImage}
                  contentFit="contain"
                />
              </View>
              <View style={styles.typingIndicator}>
                <ActivityIndicator size="small" color={colors.primary} />
                <Text style={[styles.typingText, { color: colors.muted }]}>Bloom is typing...</Text>
              </View>
            </Animated.View>
          )}
        </ScrollView>

        {/* Input Area */}
        <View style={[styles.inputContainer, { backgroundColor: colors.background, borderTopColor: colors.border }]}>
          <View style={[styles.inputWrapper, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <TouchableOpacity
              onPress={handleVoiceInput}
              disabled={isLoading || isListening}
              style={styles.micButton}
            >
              {isListening ? (
                <View style={[styles.listeningIndicator, { backgroundColor: colors.accent }]} />
              ) : (
                <Text style={{ fontSize: 20 }}>🎤</Text>
              )}
            </TouchableOpacity>

            <TextInput
              value={inputText}
              onChangeText={setInputText}
              placeholder={isListening ? "Listening..." : "Ask Bloom anything..."}
              placeholderTextColor={colors.muted}
              style={[styles.input, { color: colors.foreground }]}
              multiline
              maxLength={2000}
              returnKeyType="send"
              onSubmitEditing={handleSend}
              editable={!isLoading && !isListening}
            />
            <TouchableOpacity
              onPress={handleSend}
              disabled={!inputText.trim() || isLoading}
              style={[
                styles.sendButton,
                {
                  backgroundColor: inputText.trim() && !isLoading ? colors.primary : colors.muted,
                },
              ]}
            >
              <Text style={styles.sendButtonText}>→</Text>
            </TouchableOpacity>
          </View>
          <Text style={[styles.disclaimer, { color: colors.muted }]}>
            Bloom gives general guidance, not financial advice
          </Text>
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backText: {
    fontSize: 16,
    fontWeight: "500",
  },
  headerTitle: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerTitleText: {
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 10,
  },
  headerSpacer: {
    width: 50,
  },
  avatarSmall: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  avatarImage: {
    width: 28,
    height: 28,
  },
  avatarTiny: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    overflow: "hidden",
  },
  avatarTinyImage: {
    width: 20,
    height: 20,
  },
  messagesScroll: {
    flex: 1,
    paddingHorizontal: 16,
  },
  messagesContainer: {
    paddingVertical: 16,
    paddingBottom: 8,
  },
  messageBubble: {
    maxWidth: "85%",
    padding: 14,
    borderRadius: 20,
    marginBottom: 12,
  },
  userBubble: {
    alignSelf: "flex-end",
    borderBottomRightRadius: 6,
  },
  assistantBubble: {
    alignSelf: "flex-start",
    borderBottomLeftRadius: 6,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "flex-start",
  },
  messageText: {
    fontSize: 15,
    lineHeight: 22,
    // flex: 1 removed to prevent user bubbles from stretching vertically
  },
  typingIndicator: {
    flexDirection: "row",
    alignItems: "center",
  },
  typingText: {
    fontSize: 14,
    marginLeft: 8,
  },
  inputContainer: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: Platform.OS === "ios" ? 28 : 16,
    borderTopWidth: 1,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "flex-end",
    borderRadius: 24,
    borderWidth: 1,
    paddingLeft: 16,
    paddingRight: 4,
    paddingVertical: 4,
  },
  input: {
    flex: 1,
    fontSize: 16,
    maxHeight: 100,
    paddingVertical: 10,
  },
  micButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 4,
  },
  listeningIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  sendButtonText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "600",
  },
  disclaimer: {
    fontSize: 11,
    textAlign: "center",
    marginTop: 8,
  },
});
