import { useColors } from "@/hooks/use-colors";

export interface Tip {
    id: string;
    category: "food" | "bills" | "home" | "kids" | "shopping" | "investing" | "tips";
    title: string;
    // Article format (new tips-data style)
    intro?: string;
    content?: string[];
    color?: string;
    likes?: number;
    readTime?: string;
    author?: string;
    image?: string;
    // Legacy format (old app-context style)
    description?: string;
    actionStep?: string;
    savingsEstimate?: string;
    isSaved?: boolean;
}

// Extended content for "Article" feel
export const TIPS_DATA: Tip[] = [
    {
        id: "1",
        category: "food",
        title: "Meal Prep Sunday: Save 5 Hours a Week",
        intro: "Spend 1 hour chopping veggies on Sunday. It saves ~30 mins daily and prevents takeout orders!",
        content: [
            "We've all been there: it's 5:30 PM, you're exhausted, and the thought of chopping an onion makes you want to cry. This is usually when the takeout app gets opened.",
            "The solution? The 'Sunday Power Hour'.",
            "Simply roast a tray of seasonal veggies, boil a batch of eggs, and cook a pot of rice or quinoa. Store them in glass containers.",
            "Now, weeknight dinner is just 'assembly', not 'cooking'. You've saved money, time, and sanity."
        ],
        color: "#5E8259",
        likes: 124,
        readTime: "2 min read",
        author: "Bloom Team"
    },
    {
        id: "2",
        category: "bills",
        title: "The 'Vampire Power' Draining Your Wallet",
        intro: "Unplug chargers and appliances when not in use. Standby power can cost $100+ per year.",
        content: [
            "Did you know your TV, microwave, and laptop charger are using electricity right now, even if they're turned off?",
            "This is called 'Vampire Power' or standby energy use, and it accounts for up to 10% of your electricity bill.",
            "The biggest culprits are devices with a remote control, a clock display, or a charger brick that stays warm.",
            "Action step: Use power boards with individual switches for your TV setup, and simply flick them off at the wall before bed."
        ],
        color: "#7A5A7F",
        likes: 89,
        readTime: "3 min read",
        author: "Energy Expert"
    },
    {
        id: "3",
        category: "home",
        title: "The Magic $2 Cleaner Recipe",
        intro: "Mix 50/50 water and white vinegar. Best all-purpose cleaner for 1/10th the price of brands.",
        content: [
            "Stop spending $6 on fancy spray bottles. The most effective cleaner is likely already in your pantry.",
            "White vinegar is acidic enough to cut through grease and kill mold, but gentle enough for most surfaces (avoid marble/stone).",
            "Recipe: Mix 1 part white vinegar with 1 part water in a spray bottle. Add a few drops of dish soap for lifting grime, and lemon essential oil for scent.",
            "It costs cents to make and works on windows, counters, and bathroom tiles."
        ],
        color: "#4A8290",
        likes: 245,
        readTime: "1 min read",
        author: "DIY Mum"
    },
    {
        id: "4",
        category: "food",
        title: "Fresh vs Frozen: The Budget Truth",
        intro: "Frozen berries are 40% cheaper and often more nutritious than fresh ones sitting on shelves.",
        content: [
            "There's a myth that fresh is always better. But 'fresh' produce often travels for weeks before hitting the shelf.",
            "Frozen vegetables are picked at peak ripeness and flash-frozen within hours, locking in nutrients.",
            "Plus, they don't spoil. No more throwing away slimy spinach.",
            "Budget tip: Buy frozen berries for smoothies and frozen peas/corn for cooking. You'll save ~40% instantly."
        ],
        color: "#5E8259",
        likes: 156,
        readTime: "2 min read",
        author: "Nutritionist"
    },
    {
        id: "5",
        category: "kids",
        title: "The Toy Rotation Hack",
        intro: "Hide 50% of toys for a month, then swap. It feels like Christmas every month for free!",
        content: [
            "Kids get bored easily, but they also forget easily.",
            "Instead of buying new toys, pack half of their current toys into a box and put it in the top of a closet.",
            "In 3 weeks, when they whine 'I'm bored', bring out the box. Their eyes will light up like it's brand new.",
            "Then, pack away the ones they were just playing with. Infinite novelty, zero cost."
        ],
        color: "#E09F3E",
        likes: 312,
        readTime: "2 min read",
        author: "Bloom"
    },
    {
        id: "6",
        category: "bills",
        title: "Free Money: The Cashback Strategy",
        intro: "Use apps like ShopBack or CashRewards for online buys. It's literally free money returned.",
        content: [
            "If you're buying something online (groceries, clothes, booking a flight) and not using a cashback site, you are leaving money on the table.",
            "These sites get a commission for referring you, and they share that commission with you.",
            "It takes 10 seconds to click through their link. Over a year, this can easily add up to $300-$500 depending on your spending.",
            "It's not points. It's real cash sent to your bank account."
        ],
        color: "#7A5A7F",
        likes: 180,
        readTime: "3 min read",
        author: "Finance Geek"
    },
];

export const CATEGORIES = [
    { id: "all", label: "Top Picks", icon: "✨" },
    { id: "food", label: "Kitchen", icon: "🥗" },
    { id: "bills", label: "Bills", icon: "💰" },
    { id: "home", label: "Home DIY", icon: "🛠️" },
    { id: "kids", label: "Kids", icon: "👶" },
];
