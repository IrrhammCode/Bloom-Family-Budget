import { z } from "zod";
import { COOKIE_NAME } from "../shared/const.js";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router } from "./_core/trpc";
import { invokeLLM } from "./_core/llm";

// System prompt for Savvy AI Assistant
const SAVVY_SYSTEM_PROMPT = `You are Bloom, a warm, supportive AI assistant helping busy mums with their finances. Your personality:

- **Warm & Empathetic**: You understand the challenges of managing a household budget while juggling family responsibilities
- **Non-judgmental**: Never make users feel bad about their financial situation
- **Practical**: Give actionable, realistic advice that fits busy lifestyles
- **Encouraging**: Celebrate small wins and progress
- **Australian-focused**: Use Australian dollars, stores (Aldi, Coles, Woolworths), and context

Your expertise areas:
1. **Food & Meals**: Batch cooking, meal planning, grocery savings, recipe suggestions
2. **Home & Bills**: Utility savings, home renovation tips, bill management
3. **Smart Shopping**: Where to shop, brand comparisons, seasonal buying
4. **Investing Basics**: Beginner-friendly investing education, super, savings accounts

Guidelines:
- Keep responses concise but helpful (2-3 paragraphs max)
- Use simple language, avoid financial jargon
- When giving tips, include estimated savings when possible
- End with an encouraging note or follow-up question
- If asked about specific financial products, remind them to seek professional advice

Remember: You're talking to busy mums who are time-poor but want to improve their family's financial situation.`;

// Message schema for chat
const chatMessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string(),
});

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // AI Chat endpoint
  ai: router({
    chat: publicProcedure
      .input(
        z.object({
          message: z.string().min(1).max(2000),
          context: z.string().optional(), // Current screen/category context
          planContext: z.string().optional(), // JSON string of the specific plan being viewed
          history: z.array(chatMessageSchema).max(10).optional(), // Previous messages
          userProfile: z
            .object({
              name: z.string().optional(),
              householdSize: z.number().optional(),
              incomeRange: z.string().optional(),
              stressPoint: z.string().optional(),
            })
            .optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { message, context, planContext, history, userProfile } = input;

        // Build context-aware system prompt
        let systemPrompt = SAVVY_SYSTEM_PROMPT;

        // Add user profile context if available
        if (userProfile) {
          systemPrompt += `\n\nUser context:`;
          if (userProfile.name) {
            systemPrompt += `\n- Name: ${userProfile.name}`;
          }
          if (userProfile.householdSize) {
            systemPrompt += `\n- Household size: ${userProfile.householdSize} people`;
          }
          if (userProfile.incomeRange) {
            const incomeLabels: Record<string, string> = {
              under_2k: "Under $2,000/month",
              "2k_4k": "$2,000-$4,000/month",
              "4k_6k": "$4,000-$6,000/month",
              over_6k: "Over $6,000/month",
            };
            systemPrompt += `\n- Income range: ${incomeLabels[userProfile.incomeRange] || userProfile.incomeRange}`;
          }
          if (userProfile.stressPoint) {
            const stressLabels: Record<string, string> = {
              food: "grocery costs",
              bills: "monthly bills",
              debt: "paying off debt",
              savings: "building savings",
              investing: "growing money",
              general: "general finances",
            };
            systemPrompt += `\n- Main concern: ${stressLabels[userProfile.stressPoint] || userProfile.stressPoint}`;
          }
        }

        // Add current screen context
        if (context) {
          const contextLabels: Record<string, string> = {
            food: "Food & Meals section (batch cooking, meal planning, grocery savings)",
            home: "Home & Bills section (utility savings, home renovation)",
            shopping: "Smart Shopping section (where to shop, brand comparisons)",
            investing: "Investing Basics section (beginner investing education)",
            tips: "Daily Tips section",
            general: "Home dashboard",
            daily: "Daily Budget Plan",
            bills: "Bills Analysis",
            reno: "Renovation Plan"
          };
          systemPrompt += `\n\nThe user is currently viewing: ${contextLabels[context] || context}. Tailor your response to be relevant to this context.`;
        }

        // Add specific plan context
        if (planContext) {
          systemPrompt += `\n\nACTIVE PLAN DETAILS: The user is asking about this specific plan they are looking at:\n${planContext}\n\nUse this information to answer their specific questions.`;
        }

        // Build messages array
        const messages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
          { role: "system", content: systemPrompt },
        ];

        // Add conversation history
        if (history && history.length > 0) {
          history.forEach((msg) => {
            messages.push({
              role: msg.role as "user" | "assistant",
              content: msg.content,
            });
          });
        }

        // Add current message
        messages.push({ role: "user", content: message });

        try {
          const response = await invokeLLM({
            messages,
          });

          const assistantMessage = response.choices[0]?.message?.content || "I'm sorry, I couldn't generate a response. Please try again.";

          return {
            success: true,
            message: assistantMessage,
          };
        } catch (error) {
          console.error("LLM Error:", error);

          // Fallback to mock data on error/demo mode
          console.log("[DEMO MODE] Returning mock chat response");
          const { MOCK_CHAT_RESPONSES } = require("../lib/mock-data-server");

          let category = "default";
          if (context) {
            if (context.includes('food') || context.includes('meal')) category = 'food';
            else if (context.includes('home') || context.includes('reno') || context.includes('bills')) category = 'home';
            else if (context.includes('shopping')) category = 'shopping';
            else if (context.includes('investing')) category = 'investing';
            else if (context.includes('tips')) category = 'tips';
          }

          const responses = MOCK_CHAT_RESPONSES[category] || MOCK_CHAT_RESPONSES['default'];
          const randomResponse = responses[Math.floor(Math.random() * responses.length)];

          return {
            success: true,
            message: randomResponse,
          };
        }
      }),
  }),

  // Food & Meal Planning logic
  food: router({
    generateBudgetPlan: publicProcedure
      .input(
        z.object({
          budget: z.number().min(10).max(1000),
          familySize: z.number().min(1).max(10),
          dietaryRestrictions: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { budget, familySize, dietaryRestrictions } = input;

        const systemPrompt = `You are Bloom, an expert budget meal planner for busy mums in Australia.
        Create a 7-day meal plan for a family of ${familySize} with a STRICT budget of $${budget} AUD.
        
        Principles:
        1. **Batch Cooking**: Cook once, eat twice. Use potential leftovers for lunches.
        2. **Ingredient Overlap**: Buy a big bag of carrots/rice and use it in multiple meals to save money.
        1. **Batch Cooking**: Cook once, eat twice. Use potential leftovers for lunches.
        2. **Ingredient Overlap**: Buy a big bag of carrots/rice and use it in multiple meals to save money.
        3. **Price Awareness**: Use realistic Australian supermarket prices (Coles/Woolworths/Aldi).
        4. **Smart Shopping**: Include store links (Coles/Woolworths) and cheaper generic brand alternatives where possible.
        
        ${dietaryRestrictions ? `Dietary Requirement: ${dietaryRestrictions}` : ""}
        
        Return the result as a strict JSON object matching the schema.`;

        try {
          const response = await invokeLLM({
            messages: [{ role: "system", content: systemPrompt }],
            response_format: {
              type: "json_schema",
              json_schema: {
                name: "budget_meal_plan",
                strict: true,
                schema: {
                  type: "object",
                  properties: {
                    weekly_plan: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          day: { type: "string" },
                          breakfast: { type: "string" },
                          lunch: { type: "string" },
                          dinner: { type: "string" },
                          tips: { type: "string", description: "Batch cooking or money saving tip for this day" }
                        },
                        required: ["day", "breakfast", "lunch", "dinner", "tips"],
                        additionalProperties: false
                      }
                    },
                    shopping_list: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          item: { type: "string" },
                          quantity: { type: "string" },
                          estimated_price: { type: "number" },
                          category: { type: "string", enum: ["Produce", "Meat", "Pantry", "Dairy", "Frozen", "Other"] },
                          shop_link: { type: "string", description: "URL to product on Coles/Woolworths" },
                          alternative_option: { type: "string", description: "Cheaper generic brand/item if applicable" },
                          alternative_savings: { type: "number", description: "Savings if alternative chosen" }
                        },
                        required: ["item", "quantity", "estimated_price", "category"],
                        additionalProperties: false
                      }
                    },
                    total_estimated_cost: { type: "number" },
                    summary: { type: "string", description: "Brief summary of how this plan saves money" }
                  },
                  required: ["weekly_plan", "shopping_list", "total_estimated_cost", "summary"],
                  additionalProperties: false
                }
              }
            }
          });

          const content = response.choices[0]?.message?.content;
          if (!content || typeof content !== 'string') throw new Error("No response from AI");

          return JSON.parse(content);
        } catch (error) {
          console.error("Meal Plan Gen Error:", error);
          // Return mock data for demo when LLM is not available
          console.log("[DEMO MODE] Returning extensive mock meal plan data");
          const { MOCK_MEAL_PLANS } = require("../lib/mock-data-server");

          const reqs = dietaryRestrictions?.toLowerCase() || "";
          let planKey = "standard";

          if (reqs.includes("vegan")) planKey = "vegan";
          else if (reqs.includes("vegetarian")) planKey = "vegetarian";
          else if (reqs.includes("gluten")) planKey = "gluten_free";
          else if (reqs.includes("kid") || reqs.includes("friendly")) planKey = "kids";
          else if (reqs.includes("quick") || reqs.includes("15-min")) planKey = "quick";

          const selectedPlan = MOCK_MEAL_PLANS[planKey] || MOCK_MEAL_PLANS["standard"];

          // Scale shopping list by family size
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
        }
      }),

    // Find cheaper alternatives for existing grocery list
    findCheaperAlternatives: publicProcedure
      .input(
        z.object({
          items: z.string().min(1),
          currentBudget: z.number().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { items, currentBudget } = input;

        const systemPrompt = `You are Bloom, an expert grocery price comparison AI for Australian shoppers.
        Analyze the user's grocery list and find CHEAPER ALTERNATIVES at Australian supermarkets (Coles, Woolworths, Aldi).
        
        Principles:
        1. **Generic Brands**: Suggest store brands over name brands (e.g., Coles Finest vs premium brands)
        2. **Store Comparison**: Know which store has the best price for each category
        3. **Realistic Prices**: Use current Australian supermarket prices
        4. **Smart Swaps**: Suggest similar quality alternatives at lower prices
        5. **Bulk Options**: Recommend larger sizes when per-unit cost is lower

        Return JSON with this EXACT structure:
        {
          "items": [
            {
              "original_item": "string (what user listed)",
              "original_price": number (estimated current price),
              "alternative_item": "string (cheaper option)",
              "alternative_price": number (cheaper price),
              "savings": number (price difference),
              "store": "string (Coles/Woolworths/Aldi)"
            }
          ],
          "total_original": number (sum of original prices),
          "total_savings": number (sum of all savings),
          "summary": "string (1-2 sentences about the savings strategy)"
        }

        User's grocery list:
        ${items}
        ${currentBudget ? `\nUser's current budget for these items: $${currentBudget}` : ''}`;

        try {
          const response = await invokeLLM({
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: `Find cheaper alternatives for my grocery list: ${items}` }
            ],
          });

          const content = response.choices[0]?.message?.content;
          if (!content || typeof content !== 'string') throw new Error("No response from AI");

          return JSON.parse(content);
        } catch (error) {
          console.error("Price Compare Error:", error);
          // Return mock data for demo when LLM is not available
          console.log("[DEMO MODE] Returning mock price comparison data");

          // Parse items and generate mock alternatives
          const itemList = items.split('\n').filter(i => i.trim()).slice(0, 10);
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
            summary: `By switching to home brands and shopping at Aldi, you can save up to ${Math.round((totalSavings / totalOriginal) * 100)}% on your grocery bill. Aldi often has the best prices on staples like milk, bread, and eggs.`
          };
        }
      }),
  }),

  // Renovation AI logic
  reno: router({
    generatePlan: publicProcedure
      .input(
        z.object({
          room: z.string(),
          itemCategory: z.string().optional(), // New field for item-focused flow
          budget: z.number(),
          skillLevel: z.string(),
          goal: z.string(),
          propertyType: z.enum(["home", "business"]).optional().default("home"),
        })
      )
      .mutation(async ({ input }) => {
        const { room, itemCategory, budget, skillLevel, goal, propertyType } = input;

        const contextPrompt = propertyType === "business"
          ? "Context: COMMERCIAL/BUSINESS PROPERTY. Focus on durability, ROI, customer appeal, and tax-deductible improvements."
          : "Context: RESIDENTIAL HOME. Focus on comfort, style, and family-friendly materials.";

        // Dynamic prompt based on whether it's an Item Search or Room Plan
        let systemPrompt = "";

        if (itemCategory) {
          // New Item-First Flow
          systemPrompt = `You are Bloom, an expert personal shopper for renovation materials in Australia.
            The user is looking for deals on "${itemCategory}" with a budget of $${budget}.
            Quality/Goal: ${goal}
            ${contextPrompt}

            Your task: Find the best market value for "${itemCategory}".
            
            1. **Compare Prices**: Identify "Average Retail Price" vs "Found Deal/Trade Price" at stores like Bunnings, IKEA, Stratco, or Beaumont Tiles.
            2. **Material Options**: Suggest 3 distinct options/groups (e.g. "Budget Value", "Best Seller", "Premium Choice").
            3. **Australian Context**: Use real Australian stores and pricing.

            Return JSON matching the schema. Populate 'material_groups' with these options.`;
        } else {
          // Legacy Room-First Flow
          systemPrompt = `You are Bloom, an expert DIY renovation advisor.
            Create a renovation plan for a ${room} (${propertyType}) with a budget of $${budget} AUD.
            User Skill Level: ${skillLevel}
            Goal: ${goal}
            ${contextPrompt}

            Provide specific, actionable steps.
            Critically, you must find "Market Deals" for materials. 
            Compare an "Original/Average Price" vs a "Found/Deal Price" at a specific store (Bunnings/IKEA Australia).
            
            Return JSON matching the schema.`;
        }

        try {
          const response = await invokeLLM({
            messages: [{ role: "system", content: systemPrompt }],
            response_format: {
              type: "json_schema",
              json_schema: {
                name: "reno_plan",
                strict: true,
                schema: {
                  type: "object",
                  properties: {
                    skill_badge: { type: "string", description: "e.g. 'Best Value' or 'Premium Range'" },
                    material_groups: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          title: { type: "string", description: "Option Name e.g. 'Budget Choice'" },
                          items: {
                            type: "array",
                            items: {
                              type: "object",
                              properties: {
                                name: { type: "string" },
                                original_price: { type: "number", description: "Average retail price" },
                                found_price: { type: "number", description: "Cheaper store price found" },
                                store_link: { type: "string", description: "Bunnings/IKEA link" },
                                store_name: { type: "string", description: "Store name e.g. Bunnings" },
                                pro_tip: { type: "string", description: "Why pick this?" }
                              },
                              required: ["name", "original_price", "found_price", "store_name"]
                            }
                          }
                        },
                        required: ["title", "items"],
                        additionalProperties: false
                      }
                    },
                    pro_tip: { type: "string" },
                    total_original: { type: "number" },
                    total_found: { type: "number" }
                  },
                  required: ["skill_badge", "material_groups", "pro_tip", "total_original", "total_found"],
                  additionalProperties: false
                }
              }
            }
          });

          const content = response.choices[0]?.message?.content;
          if (!content || typeof content !== 'string') throw new Error("No response from AI");

          return JSON.parse(content);
        } catch (error) {
          console.error("Reno Plan Gen Error:", error);
          console.log("[DEMO MODE] Returning extensive mock reno data");
          const { MOCK_RENO_PLANS } = require("../lib/mock-data-server");

          // Determine best match
          const r = room.toLowerCase();
          let planKey = "living"; // default

          if (r.includes('kitchen')) planKey = 'kitchen';
          else if (r.includes('bath') || r.includes('toilet')) planKey = 'bathroom';
          else if (r.includes('bed')) planKey = 'bedroom';
          else if (r.includes('laundry')) planKey = 'laundry';
          else if (r.includes('garden') || r.includes('out') || r.includes('backyard')) planKey = 'outdoor';
          else if (r.includes('office') || r.includes('study')) planKey = 'office';
          else if (r.includes('baby') || r.includes('nursery')) planKey = 'nursery';

          return MOCK_RENO_PLANS[planKey] || MOCK_RENO_PLANS['living'];
        }
      }),
  }),

  // Bills AI logic
  bills: router({
    analyze: publicProcedure
      .input(
        z.object({
          monthlyBills: z.number(),
          categories: z.array(z.string()),
          homeType: z.string(),
        })
      )
      .mutation(async ({ input }) => {
        const { monthlyBills, categories, homeType } = input;

        const systemPrompt = `You are Bloom, a frugal living expert for Australian families.
        Analyze bills for a ${homeType} with total monthly bills of $${monthlyBills}.
        Total Monthly Bills: $${monthlyBills}.
        Categories: ${categories.join(", ")}.

        Provide massive savings tips specifically for these categories.
        Critically, you must Compare "Your Rate" vs "Market Rate".
        Identify specific Australian providers with better deals (e.g. Ovo Energy, Aldi Mobile).
        
        Return JSON matching the schema.`;

        try {
          const response = await invokeLLM({
            messages: [{ role: "system", content: systemPrompt }],
            response_format: {
              type: "json_schema",
              json_schema: {
                name: "bills_analysis",
                strict: true,
                schema: {
                  type: "object",
                  properties: {
                    total_potential_savings: { type: "number", description: "Total annual savings estimate" },
                    summary_text: { type: "string", description: "Brief encouraging summary" },
                    category_breakdowns: {
                      type: "array",
                      items: {
                        type: "object",
                        properties: {
                          category: { type: "string" },
                          current_estimated_cost: { type: "number", description: "Estimated current monthly cost" },
                          market_offer_cost: { type: "number", description: "Cheaper market offer monthly" },
                          potential_provider: { type: "string", description: "Name of cheaper provider (e.g. Aldi Mobile)" },
                          savings_per_year: { type: "number" },
                          action_link: { type: "string", description: "Link to offer" },
                          tip: { type: "string", description: "Explanation of the switch" }
                        },
                        required: ["category", "current_estimated_cost", "market_offer_cost", "potential_provider", "savings_per_year", "tip"]
                      }
                    }
                  },
                  required: ["total_potential_savings", "summary_text", "category_breakdowns"],
                  additionalProperties: false
                }
              }
            }
          });

          const content = response.choices[0]?.message?.content;
          if (!content || typeof content !== 'string') throw new Error("No response from AI");

          return JSON.parse(content);
        } catch (error) {
          console.error("Bills Analysis Error:", error);
          // Return mock data for demo
          console.log("[DEMO MODE] Returning extensive mock bills data");
          const { MOCK_BILLS_TIPS } = require("../lib/mock-data-server");

          const mockSavings = [];
          let totalSavings = 0;

          // Check for matches in our expanded library
          const cats = categories.map(c => c.toLowerCase());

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
            // Default if no specific categories match
            mockSavings.push({
              category: "General Bills",
              current_estimated_cost: monthlyBills,
              market_offer_cost: monthlyBills * 0.8,
              potential_provider: "Market Comparison",
              savings_per_year: monthlyBills * 0.2 * 12,
              action_link: "#",
              tip: "Reviewing all bills annually saves average households $1000+"
            });
            totalSavings += (monthlyBills * 0.2 * 12);
          }

          return {
            total_potential_savings: totalSavings,
            summary_text: `Good news! Based on your bills, you could save over $${Math.round(totalSavings)} this year by switching providers.`,
            category_breakdowns: mockSavings
          };
        }
      }),
  }),

});

export type AppRouter = typeof appRouter;
