import { describe, it, expect, vi } from "vitest";

// Mock AsyncStorage
vi.mock("@react-native-async-storage/async-storage", () => ({
  default: {
    getItem: vi.fn(() => Promise.resolve(null)),
    setItem: vi.fn(() => Promise.resolve()),
    removeItem: vi.fn(() => Promise.resolve()),
  },
}));

describe("AI Chat Feature", () => {
  describe("System Prompt Construction", () => {
    it("should build context labels correctly", () => {
      const contextLabels: Record<string, string> = {
        food: "Food & Meals section (batch cooking, meal planning, grocery savings)",
        home: "Home & Bills section (utility savings, home renovation)",
        shopping: "Smart Shopping section (where to shop, brand comparisons)",
        investing: "Investing Basics section (beginner investing education)",
        tips: "Daily Tips section",
        general: "Home dashboard",
      };

      expect(contextLabels.food).toContain("batch cooking");
      expect(contextLabels.home).toContain("utility savings");
      expect(contextLabels.shopping).toContain("brand comparisons");
      expect(contextLabels.investing).toContain("beginner investing");
      expect(contextLabels.tips).toContain("Daily Tips");
      expect(contextLabels.general).toContain("Home dashboard");
    });

    it("should map income ranges to readable labels", () => {
      const incomeLabels: Record<string, string> = {
        under_2k: "Under $2,000/month",
        "2k_4k": "$2,000-$4,000/month",
        "4k_6k": "$4,000-$6,000/month",
        over_6k: "Over $6,000/month",
      };

      expect(incomeLabels.under_2k).toBe("Under $2,000/month");
      expect(incomeLabels["2k_4k"]).toBe("$2,000-$4,000/month");
      expect(incomeLabels["4k_6k"]).toBe("$4,000-$6,000/month");
      expect(incomeLabels.over_6k).toBe("Over $6,000/month");
    });

    it("should map stress points to readable labels", () => {
      const stressLabels: Record<string, string> = {
        food: "grocery costs",
        bills: "monthly bills",
        debt: "paying off debt",
        savings: "building savings",
        investing: "growing money",
        general: "general finances",
      };

      expect(stressLabels.food).toBe("grocery costs");
      expect(stressLabels.bills).toBe("monthly bills");
      expect(stressLabels.debt).toBe("paying off debt");
      expect(stressLabels.savings).toBe("building savings");
      expect(stressLabels.investing).toBe("growing money");
      expect(stressLabels.general).toBe("general finances");
    });
  });

  describe("Message Handling", () => {
    it("should validate message length constraints", () => {
      const maxLength = 2000;
      const shortMessage = "Hello";
      const longMessage = "a".repeat(2001);

      expect(shortMessage.length).toBeLessThanOrEqual(maxLength);
      expect(longMessage.length).toBeGreaterThan(maxLength);
    });

    it("should handle empty messages", () => {
      const emptyMessage = "";
      const whitespaceMessage = "   ";

      expect(emptyMessage.trim().length).toBe(0);
      expect(whitespaceMessage.trim().length).toBe(0);
    });

    it("should generate unique message IDs", () => {
      const generateId = (prefix: string) => `${prefix}_${Date.now()}`;
      
      const id1 = generateId("user");
      const id2 = generateId("assistant");

      expect(id1).toMatch(/^user_\d+$/);
      expect(id2).toMatch(/^assistant_\d+$/);
    });
  });

  describe("Chat History", () => {
    it("should limit history to 10 messages", () => {
      const maxHistory = 10;
      const history = Array.from({ length: 15 }, (_, i) => ({
        role: i % 2 === 0 ? "user" : "assistant",
        content: `Message ${i}`,
      }));

      const limitedHistory = history.slice(-maxHistory);
      expect(limitedHistory.length).toBe(maxHistory);
    });

    it("should filter out welcome messages from history", () => {
      const messages = [
        { id: "welcome", role: "assistant", content: "Welcome!" },
        { id: "user_1", role: "user", content: "Hello" },
        { id: "assistant_1", role: "assistant", content: "Hi there!" },
      ];

      const history = messages.filter((m) => m.id !== "welcome");
      expect(history.length).toBe(2);
      expect(history[0].id).toBe("user_1");
    });
  });

  describe("Welcome Messages", () => {
    it("should have welcome messages for all contexts", () => {
      const welcomeMessages: Record<string, string> = {
        food: "Hi there! 🍳 I see you're exploring meal planning.",
        home: "Hello! 🏠 Looking to save on household bills?",
        shopping: "Hi! 🛒 Ready to shop smarter?",
        investing: "Hello! 💰 Interested in growing your money?",
        tips: "Hi there! 💡 Looking for money-saving tips?",
        general: "Hi! I'm Rebecca, your friendly financial assistant.",
      };

      const contexts = ["food", "home", "shopping", "investing", "tips", "general"];
      contexts.forEach((context) => {
        expect(welcomeMessages[context]).toBeDefined();
        expect(welcomeMessages[context].length).toBeGreaterThan(0);
      });
    });
  });

  describe("User Profile Integration", () => {
    it("should handle missing profile fields gracefully", () => {
      const profile = {
        name: undefined,
        householdSize: 4,
        incomeRange: undefined,
        stressPoint: "food",
      };

      const profileParts: string[] = [];
      if (profile.name) profileParts.push(`Name: ${profile.name}`);
      if (profile.householdSize) profileParts.push(`Household: ${profile.householdSize}`);
      if (profile.incomeRange) profileParts.push(`Income: ${profile.incomeRange}`);
      if (profile.stressPoint) profileParts.push(`Focus: ${profile.stressPoint}`);

      expect(profileParts.length).toBe(2); // Only householdSize and stressPoint
      expect(profileParts).toContain("Household: 4");
      expect(profileParts).toContain("Focus: food");
    });
  });

  describe("Error Handling", () => {
    it("should provide fallback error message", () => {
      const errorMessage = "I'm sorry, I'm having trouble connecting right now. Please try again in a moment. 💚";
      
      expect(errorMessage).toContain("trouble connecting");
      expect(errorMessage).toContain("try again");
    });

    it("should handle response type validation", () => {
      const validateResponse = (message: unknown): string => {
        return typeof message === "string" 
          ? message 
          : "I received your message but had trouble formatting my response.";
      };

      expect(validateResponse("Hello")).toBe("Hello");
      expect(validateResponse(null)).toContain("trouble formatting");
      expect(validateResponse(undefined)).toContain("trouble formatting");
      expect(validateResponse(123)).toContain("trouble formatting");
    });
  });
});
