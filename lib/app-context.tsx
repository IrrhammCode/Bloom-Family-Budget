import React, { createContext, useContext, useReducer, useEffect, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Types
export type IncomeRange = "under_2k" | "2k_4k" | "4k_6k" | "over_6k";
export type SavingsHabit = "none" | "sometimes" | "regular";
export type StressPoint = "food" | "bills" | "debt" | "savings" | "investing" | "general";
export type CategoryId = "food" | "home" | "shopping" | "investing" | "tips" | "bills" | "kids";

export interface UserProfile {
  name: string;
  householdSize: number;
  incomeRange: IncomeRange;
  savingsHabit: SavingsHabit;
  stressPoint: StressPoint;
  interests: CategoryId[];
  hasCompletedOnboarding: boolean;
  currency: "USD" | "GBP" | "AUD" | "EUR";
  createdAt: string;
}

import { Tip } from "./tips-data";

// Reuse the Tip type from tips-data for app logic
export type DailyTip = Tip;

export interface Meal {
  id: string;
  name: string;
  description: string;
  servings: number;
  costPerServing: number;
  ingredients: string[];
  steps: string[];
  freezerTips: string;
  prepTime: string;
}

export interface ShoppingItem {
  id: string;
  name: string;
  category: string;
  checked: boolean;
}

export interface MealPlan {
  id: string;
  weekLabel: string;
  meals: Meal[];
  totalCost: number;
  shoppingList: ShoppingItem[];
  createdAt: string;
}

export interface WeeklyBrief {
  id: string;
  weekLabel: string;
  focus: {
    title: string;
    explanation: string;
  };
  meals: (Meal & { stretchTip: string })[];
  totalCost: number;
  costPerPortion: number;
  shoppingRules: string[];
  homeSavingTip: {
    title: string;
    description: string;
  };
  createdAt: string;
}

interface AppState {
  profile: UserProfile;
  currentMealPlan: MealPlan | null;
  currentBrief: WeeklyBrief | null;
  savedTips: string[];
  todaysTip: DailyTip | null;
  isLoading: boolean;
  onboardingStep: number;
  usageCount: number; // For free limit tracking
}

type AppAction =
  | { type: "SET_PROFILE"; payload: Partial<UserProfile> }
  | { type: "COMPLETE_ONBOARDING" }
  | { type: "SET_ONBOARDING_STEP"; payload: number }
  | { type: "SET_MEAL_PLAN"; payload: MealPlan }
  | { type: "SET_WEEKLY_BRIEF"; payload: WeeklyBrief }
  | { type: "TOGGLE_SHOPPING_ITEM"; payload: string }
  | { type: "TOGGLE_SAVE_TIP"; payload: string }
  | { type: "SET_TODAYS_TIP"; payload: DailyTip }
  | { type: "LOAD_STATE"; payload: Partial<AppState> }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "INCREMENT_USAGE" }
  | { type: "RESET_APP" };

const defaultProfile: UserProfile = {
  name: "",
  householdSize: 4,
  incomeRange: "2k_4k",
  savingsHabit: "sometimes",
  stressPoint: "general",
  interests: [],
  hasCompletedOnboarding: false,
  currency: "USD",
  createdAt: new Date().toISOString(),
};

const initialState: AppState = {
  profile: defaultProfile,
  currentMealPlan: null,
  currentBrief: null,
  savedTips: [],
  todaysTip: null,
  isLoading: true,
  onboardingStep: 0,
  usageCount: 0,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "SET_PROFILE":
      return { ...state, profile: { ...state.profile, ...action.payload } };
    case "COMPLETE_ONBOARDING":
      return {
        ...state,
        profile: { ...state.profile, hasCompletedOnboarding: true },
        onboardingStep: 0,
      };
    case "SET_ONBOARDING_STEP":
      return { ...state, onboardingStep: action.payload };
    case "SET_MEAL_PLAN":
      return { ...state, currentMealPlan: action.payload };
    case "SET_WEEKLY_BRIEF":
      return { ...state, currentBrief: action.payload };
    case "TOGGLE_SHOPPING_ITEM":
      if (!state.currentMealPlan) return state;
      return {
        ...state,
        currentMealPlan: {
          ...state.currentMealPlan,
          shoppingList: state.currentMealPlan.shoppingList.map((item) =>
            item.id === action.payload ? { ...item, checked: !item.checked } : item
          ),
        },
      };
    case "TOGGLE_SAVE_TIP":
      const tipId = action.payload;
      const isSaved = state.savedTips.includes(tipId);
      return {
        ...state,
        savedTips: isSaved
          ? state.savedTips.filter((id) => id !== tipId)
          : [...state.savedTips, tipId],
      };
    case "SET_TODAYS_TIP":
      return { ...state, todaysTip: action.payload };
    case "INCREMENT_USAGE":
      return { ...state, usageCount: (state.usageCount || 0) + 1 };
    case "LOAD_STATE":
      return { ...state, ...action.payload, isLoading: false };
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };
    case "RESET_APP":
      return { ...initialState, isLoading: false };
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  updateProfile: (profile: Partial<UserProfile>) => void;
  completeOnboarding: () => void;
  setOnboardingStep: (step: number) => void;
  generateMealPlan: () => void;
  generateWeeklyBrief: () => Promise<void>;
  toggleShoppingItem: (itemId: string) => void;
  toggleSaveTip: (tipId: string) => void;
  getTodaysTip: () => void;
  incrementUsage: () => void;
  resetApp: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = "bloom_budget_state";

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load saved state on mount
  useEffect(() => {
    loadState();
  }, []);

  // Save state when it changes
  useEffect(() => {
    if (!state.isLoading) {
      saveState();
    }
  }, [state.profile, state.currentMealPlan, state.savedTips, state.usageCount]);

  const loadState = async () => {
    try {
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        dispatch({ type: "LOAD_STATE", payload: parsed });
      } else {
        dispatch({ type: "SET_LOADING", payload: false });
      }
    } catch (error) {
      console.error("Failed to load state:", error);
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  const saveState = async () => {
    try {
      const toSave = {
        profile: state.profile,
        currentMealPlan: state.currentMealPlan,
        currentBrief: state.currentBrief,
        savedTips: state.savedTips,
        usageCount: state.usageCount,
      };
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch (error) {
      console.error("Failed to save state:", error);
    }
  };

  const updateProfile = (profile: Partial<UserProfile>) => {
    dispatch({ type: "SET_PROFILE", payload: profile });
  };

  const completeOnboarding = () => {
    dispatch({ type: "COMPLETE_ONBOARDING" });
  };

  const setOnboardingStep = (step: number) => {
    dispatch({ type: "SET_ONBOARDING_STEP", payload: step });
  };

  const generateMealPlan = () => {
    const plan = createMealPlan(state.profile);
    dispatch({ type: "SET_MEAL_PLAN", payload: plan });
  };

  const generateWeeklyBrief = async () => {
    // In a real app, this would call the AI backend.
    // For now, we simulate a smart generation.
    dispatch({ type: "SET_LOADING", payload: true });

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const brief = createWeeklyBrief(state.profile);
    dispatch({ type: "SET_WEEKLY_BRIEF", payload: brief });
    dispatch({ type: "SET_LOADING", payload: false });
  };

  const toggleShoppingItem = (itemId: string) => {
    dispatch({ type: "TOGGLE_SHOPPING_ITEM", payload: itemId });
  };

  const toggleSaveTip = (tipId: string) => {
    dispatch({ type: "TOGGLE_SAVE_TIP", payload: tipId });
  };

  const getTodaysTip = () => {
    const tip = selectDailyTip(state.profile);
    dispatch({ type: "SET_TODAYS_TIP", payload: tip });
  };

  const incrementUsage = () => {
    dispatch({ type: "INCREMENT_USAGE" });
  };

  const resetApp = async () => {
    await AsyncStorage.removeItem(STORAGE_KEY);
    dispatch({ type: "RESET_APP" });
  };

  return (
    <AppContext.Provider
      value={{
        state,
        dispatch,
        updateProfile,
        completeOnboarding,
        setOnboardingStep,
        generateMealPlan,
        generateWeeklyBrief,
        toggleShoppingItem,
        toggleSaveTip,
        getTodaysTip,
        incrementUsage,
        resetApp,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}

// ============================================
// DATA & CONTENT GENERATION
// ============================================

// Meal database
const mealDatabase: Meal[] = [
  {
    id: "meal_1",
    name: "One-Pot Chicken & Rice",
    description: "A comforting, hands-off meal that feeds many and reheats beautifully.",
    servings: 6,
    costPerServing: 2.50,
    prepTime: "40 mins",
    ingredients: [
      "1.5 kg chicken thighs (bone-in)",
      "2 cups rice",
      "4 cups chicken stock",
      "2 onions, diced",
      "4 cloves garlic",
      "2 tsp paprika",
      "Salt and pepper",
    ],
    steps: [
      "Season chicken with paprika, salt, and pepper. Brown in a large pot.",
      "Remove chicken. Sauté onions and garlic until soft.",
      "Add rice and stock. Nestle chicken on top.",
      "Cover and simmer for 25 minutes until rice is tender.",
      "Rest for 5 minutes before serving.",
    ],
    freezerTips: "Portion into containers. Freezes well for up to 3 months.",
  },
  {
    id: "meal_2",
    name: "Hearty Vegetable Soup",
    description: "A nourishing soup that uses whatever vegetables you have.",
    servings: 8,
    costPerServing: 1.50,
    prepTime: "35 mins",
    ingredients: [
      "2 cans diced tomatoes",
      "6 cups vegetable stock",
      "3 carrots, chopped",
      "3 celery stalks, chopped",
      "2 potatoes, cubed",
      "1 can beans (any type)",
      "2 onions, diced",
      "Italian herbs",
    ],
    steps: [
      "Sauté onions and garlic until fragrant.",
      "Add carrots, celery, and potatoes. Cook 5 minutes.",
      "Pour in tomatoes and stock. Bring to boil.",
      "Simmer 20 minutes until vegetables are tender.",
      "Add beans, heat through. Season to taste.",
    ],
    freezerTips: "Freezes beautifully for up to 3 months.",
  },
  {
    id: "meal_3",
    name: "Budget Beef Stew",
    description: "Transforms cheap cuts into tender, flavourful comfort food.",
    servings: 8,
    costPerServing: 2.25,
    prepTime: "2 hours",
    ingredients: [
      "1 kg beef chuck, cubed",
      "4 potatoes, chunked",
      "4 carrots, sliced",
      "2 onions, quartered",
      "3 cups beef stock",
      "2 tbsp tomato paste",
      "Fresh thyme",
    ],
    steps: [
      "Coat beef in flour, brown in batches.",
      "Sauté onions, add tomato paste.",
      "Return beef, add stock and thyme.",
      "Simmer 1.5 hours until beef is tender.",
      "Add potatoes and carrots, cook 30 more minutes.",
    ],
    freezerTips: "Freezes excellently. Portion without potatoes for best texture.",
  },
  {
    id: "meal_4",
    name: "Simple Pasta Bake",
    description: "Kid-friendly comfort food that's easy to make in bulk.",
    servings: 6,
    costPerServing: 1.75,
    prepTime: "45 mins",
    ingredients: [
      "500g pasta",
      "500g minced beef or turkey",
      "2 jars pasta sauce",
      "2 cups shredded cheese",
      "1 onion, diced",
      "Italian herbs",
    ],
    steps: [
      "Cook pasta according to package, drain.",
      "Brown mince with onion, drain fat.",
      "Mix pasta, mince, and sauce in baking dish.",
      "Top with cheese.",
      "Bake at 180°C for 25 minutes until bubbly.",
    ],
    freezerTips: "Freeze portions before baking for quick future meals.",
  },
  {
    id: "meal_5",
    name: "Slow Cooker Pulled Pork",
    description: "Set it and forget it. One pork shoulder feeds a crowd.",
    servings: 10,
    costPerServing: 2.00,
    prepTime: "8 hours (slow cooker)",
    ingredients: [
      "2 kg pork shoulder",
      "1 cup BBQ sauce",
      "1/2 cup apple cider vinegar",
      "2 tbsp brown sugar",
      "1 tbsp smoked paprika",
      "Salt and pepper",
    ],
    steps: [
      "Rub pork with spices, salt, and pepper.",
      "Place in slow cooker with vinegar.",
      "Cook on low 8 hours or high 4 hours.",
      "Shred with forks, mix with BBQ sauce.",
      "Serve in buns, wraps, or over rice.",
    ],
    freezerTips: "Freeze in portions with cooking liquid. Keeps 3 months.",
  },
];

// Daily tips database
const tipsDatabase: DailyTip[] = [
  // Food tips
  {
    id: "tip_food_1",
    category: "food",
    title: "Buy whole chickens, not pieces",
    description: "A whole chicken costs 30-40% less per kilo than buying pieces. Learn to break it down yourself - it takes 5 minutes.",
    actionStep: "This week, buy one whole chicken and YouTube 'how to break down a chicken'.",
    savingsEstimate: "$5-8 per chicken",
    isSaved: false,
  },
  {
    id: "tip_food_2",
    category: "food",
    title: "Frozen vegetables are just as nutritious",
    description: "Frozen veggies are picked and frozen at peak freshness. They're often more nutritious than 'fresh' ones that sat in transport for days.",
    actionStep: "Replace one fresh vegetable purchase with frozen this week.",
    savingsEstimate: "$2-4 per week",
    isSaved: false,
  },
  {
    id: "tip_food_3",
    category: "food",
    title: "Plan meals around what's on sale",
    description: "Check supermarket catalogues before planning your week. Build meals around discounted proteins and produce.",
    actionStep: "Before shopping, spend 5 minutes checking this week's specials.",
    savingsEstimate: "$15-25 per week",
    isSaved: false,
  },
  // Home tips
  {
    id: "tip_home_1",
    category: "home",
    title: "Wash clothes at 30°C",
    description: "Most clothes come out just as clean at 30°C as at 40°C. You'll use 40% less energy per load.",
    actionStep: "Change your washing machine default to 30°C today.",
    savingsEstimate: "$50-80 per year",
    isSaved: false,
  },
  {
    id: "tip_home_2",
    category: "home",
    title: "Unplug phone chargers when not in use",
    description: "Chargers draw power even when nothing's connected. It's small, but it adds up across all your devices.",
    actionStep: "Tonight, unplug all chargers before bed.",
    savingsEstimate: "$20-30 per year",
    isSaved: false,
  },
  {
    id: "tip_home_3",
    category: "home",
    title: "Use LED bulbs everywhere",
    description: "LED bulbs use 75% less energy than incandescent and last 25 times longer. The upfront cost pays off quickly.",
    actionStep: "Replace your most-used light bulb with an LED this week.",
    savingsEstimate: "$100+ per year",
    isSaved: false,
  },
  // Shopping tips
  {
    id: "tip_shopping_1",
    category: "shopping",
    title: "Store brands are often identical",
    description: "Many store-brand products are made in the same factories as name brands. Check the ingredients - they're often identical.",
    actionStep: "Try one store-brand product you normally buy branded.",
    savingsEstimate: "20-40% per item",
    isSaved: false,
  },
  {
    id: "tip_shopping_2",
    category: "shopping",
    title: "Shop the perimeter of the store",
    description: "Fresh foods are around the edges. Processed (and expensive) foods are in the middle aisles. Stick to the perimeter.",
    actionStep: "On your next shop, start and end at the perimeter.",
    savingsEstimate: "Varies",
    isSaved: false,
  },
  {
    id: "tip_shopping_3",
    category: "shopping",
    title: "Never shop hungry",
    description: "Studies show hungry shoppers spend 64% more on groceries. Eat before you shop, every time.",
    actionStep: "Have a snack before your next grocery trip.",
    savingsEstimate: "$20-40 per shop",
    isSaved: false,
  },
  // Investing tips
  {
    id: "tip_investing_1",
    category: "investing",
    title: "Start with just $5 a week",
    description: "You don't need thousands to start investing. Many apps let you begin with just $5. The habit matters more than the amount.",
    actionStep: "Research one beginner-friendly investment app today.",
    savingsEstimate: "Builds over time",
    isSaved: false,
  },
  {
    id: "tip_investing_2",
    category: "investing",
    title: "Emergency fund before investing",
    description: "Before investing, aim for 3-6 months of expenses saved. This protects you from having to sell investments at bad times.",
    actionStep: "Calculate what 3 months of essential expenses looks like for you.",
    savingsEstimate: "Peace of mind",
    isSaved: false,
  },
  {
    id: "tip_investing_3",
    category: "investing",
    title: "Time in market beats timing the market",
    description: "Trying to buy low and sell high rarely works. Consistent, regular investing usually wins over the long term.",
    actionStep: "Set up automatic weekly or monthly transfers to savings.",
    savingsEstimate: "Long-term growth",
    isSaved: false,
  },
  // General tips
  {
    id: "tip_tips_1",
    category: "tips",
    title: "The 24-hour rule for purchases",
    description: "Before any non-essential purchase over $50, wait 24 hours. You'll be surprised how often the urge passes.",
    actionStep: "Apply this rule to your next impulse purchase.",
    savingsEstimate: "Hundreds per year",
    isSaved: false,
  },
  {
    id: "tip_tips_2",
    category: "tips",
    title: "Review subscriptions monthly",
    description: "The average household has 12 subscriptions and forgets about 3 of them. Set a monthly reminder to review.",
    actionStep: "Check your bank statement for recurring charges today.",
    savingsEstimate: "$50-200 per month",
    isSaved: false,
  },
  {
    id: "tip_tips_3",
    category: "tips",
    title: "Use cash for discretionary spending",
    description: "Withdraw a set amount for 'fun money' each week. When it's gone, it's gone. Physical cash makes spending feel real.",
    actionStep: "Try the cash envelope method for one category this week.",
    savingsEstimate: "20-30% less spending",
    isSaved: false,
  },
];

// Helper functions
function createMealPlan(profile: UserProfile): MealPlan {
  const { householdSize } = profile;

  const now = new Date();
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - now.getDay());
  const weekLabel = `Week of ${weekStart.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`;

  // Select 3 meals
  const shuffled = [...mealDatabase].sort(() => Math.random() - 0.5);
  const selectedMeals = shuffled.slice(0, 3);

  // Adjust servings
  const multiplier = householdSize / 4;
  const adjustedMeals = selectedMeals.map((meal) => ({
    ...meal,
    servings: Math.ceil(meal.servings * multiplier),
  }));

  // Calculate cost
  const totalCost = adjustedMeals.reduce(
    (sum, meal) => sum + meal.costPerServing * meal.servings,
    0
  );

  // Generate shopping list
  const shoppingList = generateShoppingList(adjustedMeals);

  return {
    id: `plan_${Date.now()}`,
    weekLabel,
    meals: adjustedMeals,
    totalCost: Math.round(totalCost * 100) / 100,
    shoppingList,
    createdAt: now.toISOString(),
  };
}

function generateShoppingList(meals: Meal[]): ShoppingItem[] {
  const categories: Record<string, string[]> = {
    Proteins: ["chicken", "pork", "beef", "mince", "turkey"],
    Produce: ["onion", "garlic", "carrot", "celery", "potato", "tomato"],
    Pantry: ["rice", "stock", "pasta", "sauce", "beans", "flour", "oil", "vinegar", "sugar"],
    Dairy: ["cheese", "butter", "milk"],
    Spices: ["paprika", "herbs", "thyme", "salt", "pepper"],
  };

  const items: ShoppingItem[] = [];
  const addedItems = new Set<string>();

  meals.forEach((meal) => {
    meal.ingredients.forEach((ingredient) => {
      const lowerIngredient = ingredient.toLowerCase();

      let category = "Other";
      for (const [cat, keywords] of Object.entries(categories)) {
        if (keywords.some((kw) => lowerIngredient.includes(kw))) {
          category = cat;
          break;
        }
      }

      const key = `${category}_${ingredient}`;
      if (!addedItems.has(key)) {
        addedItems.add(key);
        items.push({
          id: `item_${items.length}`,
          name: ingredient,
          category,
          checked: false,
        });
      }
    });
  });

  return items.sort((a, b) => a.category.localeCompare(b.category));
}

function selectDailyTip(profile: UserProfile): DailyTip {
  // Prioritize tips from user's interests, but include variety
  const { interests, stressPoint } = profile;

  let relevantTips = tipsDatabase;

  // If user has interests, weight towards those
  if (interests.length > 0) {
    const interestTips = tipsDatabase.filter((tip) => interests.includes(tip.category));
    if (interestTips.length > 0) {
      // 70% chance to pick from interests
      if (Math.random() < 0.7) {
        relevantTips = interestTips;
      }
    }
  }

  // Pick a random tip
  const randomIndex = Math.floor(Math.random() * relevantTips.length);
  return { ...relevantTips[randomIndex] };
}

// Export tips database for use in other components
export { tipsDatabase, mealDatabase };

function createWeeklyBrief(profile: UserProfile): WeeklyBrief {
  const { householdSize, stressPoint } = profile;

  const now = new Date();
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - now.getDay());
  const weekLabel = `Week of ${weekStart.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`;

  // Select 3 meals logic (reused for consistency)
  const shuffled = [...mealDatabase].sort(() => Math.random() - 0.5);
  const selectedMeals = shuffled.slice(0, 3);

  // Adjust servings
  const multiplier = householdSize / 4;
  const mealsWithTips = selectedMeals.map((meal) => ({
    ...meal,
    servings: Math.ceil(meal.servings * multiplier),
    stretchTip: [
      "Add a can of lentils to bulk this up for $1.",
      "Serve with extra rice to make it last 2 nights.",
      "Use leftover sauce for pasta lunch tomorrow.",
      "Turn leftovers into a pie filling.",
    ][Math.floor(Math.random() * 4)]
  }));

  // Calculate cost
  const totalCost = mealsWithTips.reduce(
    (sum, meal) => sum + meal.costPerServing * meal.servings,
    0
  );

  const costPerPortion = totalCost / (mealsWithTips.reduce((sum, m) => sum + m.servings, 0));

  // Determine focus based on stress point
  let focusTitle = "Cutting Grocery Costs";
  let focusExplanation = "We're focusing on high-volume, low-cost meals this week to help you get back on track.";

  if (stressPoint === "bills") {
    focusTitle = "Reducing Household Bills";
    focusExplanation = "Small changes in energy usage this week will reflect in your next quarterly bill.";
  } else if (stressPoint === "investing") {
    focusTitle = "Finding Money to Invest";
    focusExplanation = "We're trimming the food budget to free up $20 for your first investment.";
  } else if (stressPoint === "debt") {
    focusTitle = "Debt-Busting Week";
    focusExplanation = "Maximum savings mode enabled. Every dollar saved goes to the credit card.";
  }

  return {
    id: `brief_${Date.now()}`,
    weekLabel,
    focus: {
      title: focusTitle,
      explanation: focusExplanation,
    },
    meals: mealsWithTips,
    totalCost: Math.round(totalCost * 100) / 100,
    costPerPortion: Math.round(costPerPortion * 100) / 100,
    shoppingRules: [
      "Check the pantry before buying rice/pasta.",
      "Stick to the list — no snack aisle browsing.",
      "Buy the 'Odd Bunch' or 'Imperfect' vegetables.",
    ],
    homeSavingTip: {
      title: "The 30°C Wash Challenge",
      description: "Wash all clothes on cold this week. It saves 40% energy and protects your fabrics.",
    },
    createdAt: now.toISOString(),
  };
}
