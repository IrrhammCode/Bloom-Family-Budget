# Rebecca AI - Design Document v2

## App Overview
Rebecca AI is a comprehensive **all-in-one financial wellness app for busy mums**. The app helps mothers save money in everyday life and learn to grow their savings through simple investing basics - all without overwhelm.

## Core Value Proposition
> "Financial confidence for busy mums - save smarter, spend wiser, grow what you have."

## Design Philosophy
- **One-handed usage** optimized for mobile portrait (9:16)
- **Personalized experience** based on user's situation and goals
- **Category-based navigation** - user chooses what to focus on
- **Calm & supportive** - Never feels like a finance or productivity app
- **Actionable advice** - Not theory, but practical daily tips

---

## Screen List & User Flow

### 1. Welcome Screen
**Purpose:** Create emotional safety, explain app value
**Content:**
- Warm illustration
- Headline: "Your pocket guide to saving smarter"
- Value props: Save on food, bills, shopping + learn investing basics
- Single CTA: "Let's Get Started"

### 2. Onboarding Flow (Multi-step Form)

#### Step 1: About You
- Name input (optional, for personalization)
- Household size selector (1-8)
- "No pressure, just helps us personalize"

#### Step 2: Your Situation
- Monthly income range (brackets, not exact)
- Current savings habit (none / sometimes / regular)
- Main financial stress point (single select)

#### Step 3: Your Interests
- Multi-select categories they want help with:
  - 🍳 Food & Meal Savings
  - 🏠 Home & Bills
  - 🛒 Smart Shopping
  - 💰 Investing Basics
  - 💡 Daily Tips
- "You can always explore other areas later"

#### Step 4: Completion
- Personalized welcome message
- "Your personalized dashboard is ready"
- CTA: "Let's Go"

### 3. Home Dashboard
**Purpose:** Central hub to access all categories
**Content:**
- Personalized greeting: "Hi [Name], ready to save today?"
- **Daily Tip Card** - One actionable tip
- **Category Cards** (grid layout):
  - Food & Meals
  - Home & Bills
  - Smart Shopping
  - Investing Basics
- **Quick Stats** (optional): Estimated monthly savings potential
- Bottom nav or simple back navigation

### 4. Food & Meals Category
**Screens:**
- **Food Home**: Overview with meal planning, grocery tips
- **Meal Planner**: Weekly batch cooking suggestions
- **Grocery Saver**: Cost comparisons, where to shop
- **Recipe Detail**: Simple recipes with cost per serving
- **Shopping List**: Auto-generated from meal plan

### 5. Home & Bills Category
**Screens:**
- **Home Overview**: Utility tips, bill management
- **Utility Savings**: Energy, water, gas saving tips
- **Home Reno Guide**: DIY vs contractor, budget tips
- **Bill Tracker**: Simple bill reminders (optional)

### 6. Smart Shopping Category
**Screens:**
- **Shopping Overview**: General shopping wisdom
- **Store Guide**: Where to buy what
- **Deal Finder**: Seasonal deals, sales tips
- **Brand Comparison**: Generic vs branded analysis

### 7. Investing Basics Category
**Screens:**
- **Investing Home**: Gentle introduction
- **Getting Started**: First steps to investing
- **Investment Types**: Simple explanations
- **Goal Calculator**: Simple savings goal tool
- **Resources**: Curated learning resources

### 8. Daily Tips
**Screens:**
- **Tips Feed**: Scrollable tips by category
- **Saved Tips**: User's bookmarked tips
- **Tip Detail**: Expanded tip with action steps

---

## Color Palette (Unchanged)

### Primary Colors
- **Sage Green (Primary):** `#8FAE8B` (light) / `#7A9A76` (dark)
- **Background:** `#FBF9F6` (warm off-white/cream) / `#1A1918` (dark)
- **Surface:** `#F5F2ED` (light) / `#252322` (dark)

### Accent Colors
- **Peach/Coral (Accent):** `#E8A87C` (light) / `#D4956A` (dark)
- **Foreground:** `#3D3D3D` (light) / `#F5F2ED` (dark)
- **Muted:** `#8B8680` (light) / `#A09A94` (dark)

### Category Colors (for icons/accents)
- **Food:** `#7CB07C` (green)
- **Home:** `#7CA8B0` (teal)
- **Shopping:** `#B07C9A` (mauve)
- **Investing:** `#B0A07C` (gold)
- **Tips:** `#E8A87C` (peach)

---

## Navigation Structure

**Stack-based with category sub-stacks:**
```
Welcome → Onboarding (4 steps) → Home Dashboard
                                      ↓
                    ┌─────────────────┼─────────────────┐
                    ↓                 ↓                 ↓
              Food Stack        Home Stack       Shopping Stack
                    ↓                 ↓                 ↓
            Investing Stack      Tips Stack      Settings
```

---

## Data Model

### User Profile
```typescript
interface UserProfile {
  name?: string;
  householdSize: number;
  incomeRange: 'low' | 'medium' | 'high';
  savingsHabit: 'none' | 'sometimes' | 'regular';
  stressPoint: 'food' | 'bills' | 'debt' | 'savings' | 'investing';
  interests: string[]; // category IDs
  hasCompletedOnboarding: boolean;
  createdAt: string;
}
```

### Category Data
Each category has its own data structure for tips, content, and user progress.

---

## UX Principles

1. **Personalization first** - Content adapts to user's situation
2. **One focus at a time** - Don't overwhelm with all categories
3. **Actionable over educational** - Every screen has a "do this" element
4. **Progress visibility** - Show small wins and savings
5. **Gentle encouragement** - Never guilt, always support
6. **Easy exit** - User can always go back to dashboard

---

## Tone & Language

**Do say:**
- "Let's save a little today"
- "Here's one small thing that helps"
- "No pressure, take your time"
- "You're doing great"

**Don't say:**
- "You should..."
- "You must..."
- "Track your spending"
- "Budget strictly"

---

## Emotional Outcomes

After using the app, users should feel:
- ✅ Empowered (not overwhelmed)
- ✅ Informed (not lectured)
- ✅ Supported (not judged)
- ✅ In control (not restricted)
