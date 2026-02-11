import { MOCK_CHAT_RESPONSES, MOCK_MEAL_PLANS, MOCK_RENO_PLANS, MOCK_BILLS_TIPS } from "./mock-data-standalone";

/**
 * STANDALONE API CLIENT
 * 
 * This replaces the tRPC client for the "Shipyard 2026" submission.
 * It runs all logic client-side to ensure the app works offline/standalone
 * without requiring a deployed backend server.
 */

export const API = {
    ai: {
        chat: async (input: {
            message: string;
            context?: string;
            planContext?: string;
            history?: any[];
            userProfile?: any;
        }) => {
            console.log("[API] Chat Request:", input);

            // Simulate network delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            const { context } = input;
            let category = "default";

            if (context) {
                const lowerContext = context.toLowerCase();
                if (lowerContext.includes('food') || lowerContext.includes('meal')) category = 'food';
                else if (lowerContext.includes('home') || lowerContext.includes('reno') || lowerContext.includes('bills')) category = 'home';
                else if (lowerContext.includes('shopping')) category = 'shopping';
                else if (lowerContext.includes('investing')) category = 'investing';
                else if (lowerContext.includes('tips')) category = 'tips';
            }

            const responses = MOCK_CHAT_RESPONSES[category] || MOCK_CHAT_RESPONSES['default'];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];

            return {
                success: true,
                message: randomResponse
            };
        }
    },

    food: {
        generateBudgetPlan: async (input: {
            budget: number;
            familySize: number;
            dietaryRestrictions?: string;
        }) => {
            console.log("[API] Generate Meal Plan:", input);
            await new Promise(resolve => setTimeout(resolve, 2000));

            const { budget, familySize, dietaryRestrictions } = input;
            const reqs = dietaryRestrictions?.toLowerCase() || "";
            let planKey = "standard";

            if (reqs.includes("vegan")) planKey = "vegan";
            else if (reqs.includes("vegetarian")) planKey = "vegetarian";
            else if (reqs.includes("gluten")) planKey = "gluten_free";
            else if (reqs.includes("kid") || reqs.includes("friendly")) planKey = "kids";
            else if (reqs.includes("quick") || reqs.includes("15-min")) planKey = "quick";

            const selectedPlan = MOCK_MEAL_PLANS[planKey] || MOCK_MEAL_PLANS["standard"];

            // Scale shopping list
            const scaledShopping = selectedPlan.shopping_list.map((i: any) => ({
                ...i,
                quantity: familySize > 4 ? `${i.quantity} x2` : i.quantity,
                estimated_price: familySize > 4 ? i.estimated_price * 1.8 : i.estimated_price
            }));

            const totalCost = scaledShopping.reduce((sum: number, i: any) => sum + i.estimated_price, 0);

            return {
                weekly_plan: selectedPlan.weekly_plan,
                shopping_list: scaledShopping,
                total_estimated_cost: totalCost,
                summary: `This ${familySize}-person ${planKey === 'standard' ? 'family' : planKey} plan focuses on batch cooking to keep strict to your $${budget} budget.`
            };
        },

        findCheaperAlternatives: async (input: { items: string }) => {
            console.log("[API] Find Cheaper Alternatives:", input);
            await new Promise(resolve => setTimeout(resolve, 1500));

            const itemList = input.items.split('\n').filter(i => i.trim()).slice(0, 10);
            const mockItems = itemList.map((item, idx) => {
                const originalPrice = 5 + Math.random() * 10;
                const savings = originalPrice * (0.15 + Math.random() * 0.2);
                const stores = ["Aldi", "Coles", "Woolworths"];
                return {
                    original_item: item.trim(),
                    original_price: parseFloat(originalPrice.toFixed(2)),
                    alternative_item: `${item.trim()} (Home Brand)`,
                    alternative_price: parseFloat((originalPrice - savings).toFixed(2)),
                    savings: parseFloat(savings.toFixed(2)),
                    store: stores[idx % 3],
                };
            });

            const totalOriginal = mockItems.reduce((sum, i) => sum + i.original_price, 0);
            const totalSavings = mockItems.reduce((sum, i) => sum + i.savings, 0);

            return {
                items: mockItems,
                total_original: parseFloat(totalOriginal.toFixed(2)),
                total_savings: parseFloat(totalSavings.toFixed(2)),
                summary: `By switching to home brands and shopping at Aldi, you can save up to ${Math.round((totalSavings / totalOriginal) * 100)}% on your grocery bill.`
            };
        }
    },

    reno: {
        generatePlan: async (input: {
            room: string;
            itemCategory?: string;
            budget: number;
            skillLevel: string;
            goal: string;
            propertyType?: "home" | "business";
        }) => {
            console.log("[API] Generate Reno Plan:", input);
            await new Promise(resolve => setTimeout(resolve, 2000));

            const r = input.room.toLowerCase();
            let planKey = "living";

            if (r.includes('kitchen')) planKey = 'kitchen';
            else if (r.includes('bath') || r.includes('toilet')) planKey = 'bathroom';
            else if (r.includes('bed')) planKey = 'bedroom';
            else if (r.includes('laundry')) planKey = 'laundry';
            else if (r.includes('garden') || r.includes('out') || r.includes('backyard')) planKey = 'outdoor';
            else if (r.includes('office') || r.includes('study')) planKey = 'office';
            else if (r.includes('baby') || r.includes('nursery')) planKey = 'nursery';

            return MOCK_RENO_PLANS[planKey] || MOCK_RENO_PLANS['living'];
        }
    },

    bills: {
        analyze: async (input: {
            monthlyBills: number;
            categories: string[];
            homeType: string;
        }) => {
            console.log("[API] Analyze Bills:", input);
            await new Promise(resolve => setTimeout(resolve, 1500));

            const mockSavings = [];
            let totalSavings = 0;
            const cats = input.categories.map(c => c.toLowerCase());

            if (cats.some(c => c.includes('energy') || c.includes('utility'))) {
                mockSavings.push(MOCK_BILLS_TIPS['energy']);
                totalSavings += MOCK_BILLS_TIPS['energy'].savings_per_year;
            }
            if (cats.some(c => c.includes('phone') || c.includes('mobile'))) {
                mockSavings.push(MOCK_BILLS_TIPS['mobile']);
                totalSavings += MOCK_BILLS_TIPS['mobile'].savings_per_year;
            }
            if (cats.some(c => c.includes('internet') || c.includes('broadband'))) {
                mockSavings.push(MOCK_BILLS_TIPS['internet']);
                totalSavings += MOCK_BILLS_TIPS['internet'].savings_per_year;
            }
            if (cats.some(c => c.includes('car') && c.includes('insurance'))) {
                mockSavings.push(MOCK_BILLS_TIPS['insurance_car']);
                totalSavings += MOCK_BILLS_TIPS['insurance_car'].savings_per_year;
            }
            if (cats.some(c => c.includes('home') && c.includes('insurance'))) {
                mockSavings.push(MOCK_BILLS_TIPS['insurance_home']);
                totalSavings += MOCK_BILLS_TIPS['insurance_home'].savings_per_year;
            }
            if (cats.some(c => c.includes('subscription') || c.includes('streaming'))) {
                mockSavings.push(MOCK_BILLS_TIPS['subscription']);
                totalSavings += MOCK_BILLS_TIPS['subscription'].savings_per_year;
            }
            if (cats.some(c => c.includes('card') || c.includes('bank'))) {
                mockSavings.push(MOCK_BILLS_TIPS['credit_card']);
                totalSavings += MOCK_BILLS_TIPS['credit_card'].savings_per_year;
            }

            if (mockSavings.length === 0) {
                mockSavings.push({
                    category: "General Bills",
                    current_estimated_cost: input.monthlyBills,
                    market_offer_cost: input.monthlyBills * 0.8,
                    potential_provider: "Market Comparison",
                    savings_per_year: input.monthlyBills * 0.2 * 12,
                    action_link: "#",
                    tip: "Reviewing all bills annually saves average households $1000+"
                });
                totalSavings += (input.monthlyBills * 0.2 * 12);
            }

            return {
                total_potential_savings: totalSavings,
                summary_text: `Good news! Based on your bills, you could save over $${Math.round(totalSavings)} this year by switching providers.`,
                category_breakdowns: mockSavings
            };
        }
    }
};
