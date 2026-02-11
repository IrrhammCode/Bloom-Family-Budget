export const MOCK_MEAL_PLANS: Record<string, any> = {
    standard: [
        { day: "Monday", breakfast: "Overnight Oats with Banana", lunch: "Leftover Roast Veggie Wraps", dinner: "One-Pot Chicken & Rice", tips: "Cook double rice for tomorrow's fried rice!" },
        { day: "Tuesday", breakfast: "Toast with Peanut Butter", lunch: "Chicken Fried Rice (leftover rice)", dinner: "Budget Beef Stir-Fry", tips: "Use frozen veggies to save $5+" },
        { day: "Wednesday", breakfast: "Scrambled Eggs on Toast", lunch: "Beef Stir-Fry Wraps", dinner: "Pasta Bolognese (big batch)", tips: "Mince goes further with grated veggies" },
        { day: "Thursday", breakfast: "Weetbix with Milk", lunch: "Bolognese Pasta (leftover)", dinner: "Fish Finger Tacos", tips: "Frozen fish fingers are cheaper than fresh fish" },
        { day: "Friday", breakfast: "Banana Pancakes", lunch: "Cheese & Veggie Toasties", dinner: "Homemade Pizza Night", tips: "Make dough from scratch - saves $10 vs takeaway" },
        { day: "Saturday", breakfast: "French Toast", lunch: "Pizza Leftovers", dinner: "Slow Cooker Lamb Stew", tips: "Cheap lamb cuts become tender in slow cooker" },
        { day: "Sunday", breakfast: "Baked Beans on Toast", lunch: "Lamb Stew with Crusty Bread", dinner: "Roast Chicken with Veggies", tips: "Use chicken carcass for Monday's soup!" }
    ],
    vegetarian: [
        { day: "Monday", breakfast: "Oatmeal with Apple", lunch: "Chickpea Salad Sandwich", dinner: "Lentil Bolognese", tips: "Lentils are 1/4 price of mince!" },
        { day: "Tuesday", breakfast: "Yogurt & Muesli", lunch: "Leftover Lentil Bolognese", dinner: "Vegetable Stir-Fry with Tofu", tips: "Press tofu to make it crispy" },
        { day: "Wednesday", breakfast: "Scrambled Eggs on Toast", lunch: "Stir-Fry Wraps", dinner: "Spinach & Ricotta Pasta", tips: "Frozen spinach is cheaper" },
        { day: "Thursday", breakfast: "Banana Smoothie", lunch: "Pasta Salad", dinner: "Bean & Cheese Tacos", tips: "Beans are a great protein source" },
        { day: "Friday", breakfast: "Pancakes", lunch: "Cheese Toasties", dinner: "Veggie Pizza", tips: "Load up on seasonal veggies" },
        { day: "Saturday", breakfast: "French Toast", lunch: "Pizza Leftovers", dinner: "Eggplant Parmigiana", tips: "Buy eggplant in season" },
        { day: "Sunday", breakfast: "Avocado Toast", lunch: "Leftover Parmigiana", dinner: "Roast Vegetable Tray Bake", tips: "Great for clearing the fridge" }
    ],
    vegan: [
        { day: "Monday", breakfast: "Chia Pudding with Berries", lunch: "Hummus & Veggie Wrap", dinner: "Chickpea Curry", tips: "Buy dried chickpeas and soak to save $$" },
        { day: "Tuesday", breakfast: "Avocado Toast", lunch: "Leftover Curry", dinner: "Tofu Stir Fry", tips: "Use seasonal veggies for stir fry" },
        { day: "Wednesday", breakfast: "Smoothie Bowl", lunch: "Stir Fry Noodles", dinner: "Lentil Shepherd's Pie", tips: "Use mashed potato or sweet potato topping" },
        { day: "Thursday", breakfast: "Peanut Butter Toast", lunch: "Shepherd's Pie Leftovers", dinner: "Black Bean Burritos", tips: "Rice and beans is the ultimate budget meal" },
        { day: "Friday", breakfast: "Oat Pancakes", lunch: "Burrito Bowl", dinner: "Vegan Pizza (No Cheese)", tips: "Focus on flavor with herbs instead of fake cheese" },
        { day: "Saturday", breakfast: "Fruit Salad", lunch: "Pizza Leftovers", dinner: "Mushroom Risotto", tips: "Use veggie stock cubes" },
        { day: "Sunday", breakfast: "Tofu Scramble", lunch: "Risotto Arancini", dinner: "Roasted Stuffed Pumpkins", tips: "Whole pumpkins are very cheap in autumn" }
    ],
    gluten_free: [
        { day: "Monday", breakfast: "GF Oats Porridge", lunch: "Rice Cake Salad Stacks", dinner: "Grilled Chicken & Polenta", tips: "Polenta is a cheap GF grain" },
        { day: "Tuesday", breakfast: "Yogurt & Fruit", lunch: "Leftover Chicken Salad", dinner: "Beef & Vegetable Skewers", tips: "Make your own marinade to avoid gluten" },
        { day: "Wednesday", breakfast: "GF Toast with Jam", lunch: "Quinoa Salad", dinner: "Zucchini Noodle Bolognese", tips: "Zucchini is cheaper than GF pasta" },
        { day: "Thursday", breakfast: "Smoothie", lunch: "Leftover Bolognese", dinner: "Shepherd's Pie (Corn Starch)", tips: "Use corn flour for thickening" },
        { day: "Friday", breakfast: "Banana Pancakes (Buckwheat)", lunch: "Soup & GF Bread", dinner: "Fish & Chips (Potato Bake)", tips: "Bake potatoes instead of frying for health" },
        { day: "Saturday", breakfast: "Eggs on GF Toast", lunch: "Leftovers", dinner: "Risotto with Peas", tips: "Arborio rice is naturally GF" },
        { day: "Sunday", breakfast: "Fruit Platter", lunch: "Risotto Cakes", dinner: "Roast Beef & Veggies", tips: "Gravy with corn flour" }
    ],
    quick: [
        { day: "Monday", breakfast: "Smoothie", lunch: "Tuna Sandwich", dinner: "Pesto Pasta (Jar)", tips: "Jar pesto saves prep time" },
        { day: "Tuesday", breakfast: "Cereal", lunch: "Pasta Salad", dinner: "Stir Fry (Pre-cut Veg)", tips: "Frozen veg saves chopping time" },
        { day: "Wednesday", breakfast: "Toast", lunch: "Ham Wrap", dinner: "Omelette", tips: "Eggs are the fastest dinner" },
        { day: "Thursday", breakfast: "Yogurt", lunch: "Cup Soup & Roll", dinner: "Sausages & Mash", tips: "Microwave mash packs are quick" },
        { day: "Friday", breakfast: "Banana", lunch: "Toastie", dinner: "Tacos (Kit)", tips: "Taco kits make dinner in 15 mins" },
        { day: "Saturday", breakfast: "Eggs", lunch: "Taco Salad", dinner: "Burgers", tips: "Pre-made patties save time" },
        { day: "Sunday", breakfast: "Bacon Sandwich", lunch: "Picnic Plate", dinner: "Roast Chicken (Supermarket)", tips: "Buy hot chook for instant dinner" }
    ],
    kids: [
        { day: "Monday", breakfast: "Coco Pops", lunch: "Ham & Cheese Sandwich", dinner: "Spaghetti Bolognese", tips: "Grate carrots into sauce to hide them" },
        { day: "Tuesday", breakfast: "Toast Soldiers", lunch: "Pasta Leftovers", dinner: "Chicken Nuggets (Homemade)", tips: "Breadcrumb your own breast chunks" },
        { day: "Wednesday", breakfast: "Pancakes", lunch: "Nugget Wrap", dinner: "Mac & Cheese with Peas", tips: "Frozen peas add sweetness" },
        { day: "Thursday", breakfast: "Fruit Loops", lunch: "Mac & Cheese", dinner: "Sausage Rolls (Puff Pastry)", tips: "Kids love helping roll these" },
        { day: "Friday", breakfast: "Waffles", lunch: "Sausage Roll", dinner: "Pizza Faces", tips: "Let them decorate their own pizza" },
        { day: "Saturday", breakfast: "Scrambled Eggs", lunch: "Pizza", dinner: "Mild Chicken Curry", tips: "Add apple for sweetness" },
        { day: "Sunday", breakfast: "Bacon & Eggs", lunch: "Curry Puffs", dinner: "Roast Chicken", tips: "Drumsticks are fun to eat" }
    ]
};

export const MOCK_RENO_PLANS: Record<string, any> = {
    kitchen: {
        title: "Kitchen Refresh Kit",
        skill_badge: "Beginner Friendly",
        pro_tip: "Focus on handles and lighting for the biggest impact with the least effort.",
        material_groups: [
            {
                title: "Quick Wins (Under $100)",
                items: [
                    { name: "Matte Black Cupboard Handles (20 pack)", original_price: 45, found_price: 24, store_name: "Bunnings", pro_tip: "Trade pack usually 40% cheaper", image: require("../assets/images/reno-items/tools.png") },
                    { name: "Peel & Stick Backsplash Tiles", original_price: 89, found_price: 55, store_name: "Kmart", pro_tip: "Great specifically for rental properties", image: require("../assets/images/reno-items/flooring.png") },
                ]
            },
            {
                title: "Big Impact",
                items: [
                    { name: "Dulux Renovation Range Cabinet Paint", original_price: 95, found_price: 79, store_name: "Bunnings", pro_tip: "Check the 'mis-tint' section first", image: require("../assets/images/reno-items/paint.png") },
                    { name: "Kitchen Mixer Tap (Black)", original_price: 150, found_price: 89, store_name: "IKEA", pro_tip: "WELS 4-star rating saves water bills", image: require("../assets/images/reno-items/taps.png") }
                ]
            }
        ],
        total_cost: 297
    },
    bathroom: {
        title: "Spa Sanitary Refresh",
        skill_badge: "Intermediate",
        pro_tip: "Updating taps and shower heads instantly modernizes a bathroom without plumbing work.",
        material_groups: [
            {
                title: "Fixtures",
                items: [
                    { name: "Chrome Basin Mixer Tap", original_price: 120, found_price: 89, store_name: "Bunnings", pro_tip: "Check WELS rating", image: require("../assets/images/reno-items/taps.png") },
                    { name: "Rainfall Shower Head", original_price: 85, found_price: 45, store_name: "Methven (Sale)", pro_tip: "Easy screw-on installation", image: require("../assets/images/reno-items/taps.png") }
                ]
            },
            {
                title: "Storage & Styling",
                items: [
                    { name: "Bamboo Bath Caddy", original_price: 45, found_price: 15, store_name: "Kmart", pro_tip: "Budget luxury touch", image: require("../assets/images/reno-items/lighting.png") },
                    { name: "Round Mirror (60cm)", original_price: 80, found_price: 49, store_name: "Target", pro_tip: "Black frame is modern", image: require("../assets/images/reno-items/lighting.png") }
                ]
            }
        ],
        total_cost: 198
    },
    laundry: {
        title: "Laundry Organization Hero",
        skill_badge: "Organization",
        pro_tip: "Vertical storage is key in small laundries. Use wall brackets for dryers if possible.",
        material_groups: [
            {
                title: "Storage Solutions",
                items: [
                    { name: "Over-Toilet/Machine Rack", original_price: 60, found_price: 35, store_name: "Kmart", pro_tip: "No drilling required", image: require("../assets/images/reno-items/tools.png") },
                    { name: "Floating Shelves (2 pack)", original_price: 50, found_price: 29, store_name: "Bunnings", pro_tip: "Keep detergents high up", image: require("../assets/images/reno-items/tools.png") }
                ]
            },
            {
                title: "Style & Function",
                items: [
                    { name: "Bamboo Hamper", original_price: 40, found_price: 19, store_name: "Kmart", pro_tip: "Collapsible for space", image: require("../assets/images/reno-items/flooring.png") },
                    { name: "Pull-out Clothes Line", original_price: 45, found_price: 28, store_name: "Howard's Storage", pro_tip: "Great for wet days", image: require("../assets/images/reno-items/tools.png") }
                ]
            }
        ],
        total_cost: 111
    },
    living: {
        title: "Living Room Lift",
        skill_badge: "Styling Focus",
        pro_tip: "Lighting and rugs define separate zones in an open plan living area.",
        material_groups: [
            {
                title: "Lighting",
                items: [
                    { name: "Arched Floor Lamp", original_price: 140, found_price: 69, store_name: "Kmart", pro_tip: "Designer look copy", image: require("../assets/images/reno-items/lighting.png") },
                    { name: "Smart Bulbs (Wifi)", original_price: 60, found_price: 35, store_name: "Bunnings", pro_tip: "Dimmable without a dimmer switch", image: require("../assets/images/reno-items/lighting.png") }
                ]
            },
            {
                title: "Textiles",
                items: [
                    { name: "Large Jute Rug (2x3m)", original_price: 199, found_price: 99, store_name: "Target", pro_tip: "Hard wearing for high traffic", image: require("../assets/images/reno-items/flooring.png") },
                    { name: "Velvet Cushion Covers", original_price: 40, found_price: 15, store_name: "IKEA", pro_tip: "Luxe feel for cheap", image: require("../assets/images/reno-items/tools.png") }
                ]
            }
        ],
        total_cost: 218
    },
    bedroom: {
        title: "Serene Bedroom Sanctuary",
        skill_badge: "DIY Decor",
        pro_tip: "Warm lighting and soft textures are improved sleep quality.",
        material_groups: [
            {
                title: "Window Treatments",
                items: [
                    { name: "Blockout Curtains", original_price: 120, found_price: 65, store_name: "Spotlight", pro_tip: "Wait for 40% off sale", image: require("../assets/images/reno-items/paint.png") },
                    { name: "Double Curtain Rod", original_price: 60, found_price: 35, store_name: "IKEA", pro_tip: "Layer sheer and blockout", image: require("../assets/images/reno-items/tools.png") }
                ]
            },
            {
                title: "Feature Wall",
                items: [
                    { name: "VJ Paneling Sheets", original_price: 150, found_price: 99, store_name: "Bunnings", pro_tip: "Adds texture to boring walls", image: require("../assets/images/reno-items/flooring.png") },
                    { name: "Low-Sheen Interior Paint 4L", original_price: 75, found_price: 58, store_name: "Bunnings", pro_tip: "Washable is best", image: require("../assets/images/reno-items/paint.png") }
                ]
            }
        ],
        total_cost: 257
    },
    outdoor: {
        title: "Backyard Oasis",
        skill_badge: "Garden DIY",
        pro_tip: "String lights and potted plants transform concrete slabs into entertaining areas.",
        material_groups: [
            {
                title: "Greenery",
                items: [
                    { name: "Large Terrazzo Pots", original_price: 60, found_price: 29, store_name: "Bunnings", pro_tip: "Lightweight fiberglass is easier to move", image: require("../assets/images/reno-items/flooring.png") },
                    { name: "Potting Mix (Premium)", original_price: 12, found_price: 8, store_name: "Flower Power", pro_tip: "Don't skimp on soil quality", image: require("../assets/images/reno-items/tools.png") }
                ]
            },
            {
                title: "Entertainment",
                items: [
                    { name: "Solar String Lights (20m)", original_price: 45, found_price: 25, store_name: "Bunnings", pro_tip: "Warm white looks best", image: require("../assets/images/reno-items/lighting.png") },
                    { name: "Outdoor Rug", original_price: 80, found_price: 45, store_name: "Kmart", pro_tip: "Weatherproof material", image: require("../assets/images/reno-items/flooring.png") }
                ]
            }
        ],
        total_cost: 107
    },
    nursery: {
        title: "Dreamy Nursery",
        skill_badge: "Safety First",
        pro_tip: "Neutral foundations with colorful accessories allow the room to grow with the child.",
        material_groups: [
            {
                title: "Walls",
                items: [
                    { name: "Removable Wall Decals", original_price: 60, found_price: 35, store_name: "Etsy/Kmart", pro_tip: "Damage free for rentals", image: require("../assets/images/reno-items/paint.png") },
                    { name: "Floating Bookshelves", original_price: 30, found_price: 15, store_name: "IKEA", pro_tip: "Use spice racks as bookshelves", image: require("../assets/images/reno-items/tools.png") }
                ]
            },
            {
                title: "Comfort",
                items: [
                    { name: "Blackout Blind (Cellular)", original_price: 110, found_price: 75, store_name: "Blinds Online", pro_tip: "Essential for day naps", image: require("../assets/images/reno-items/paint.png") },
                    { name: "Soft Shaggy Rug", original_price: 90, found_price: 55, store_name: "Kmart", pro_tip: "Soft for tummy time", image: require("../assets/images/reno-items/flooring.png") }
                ]
            }
        ],
        total_cost: 180
    },
    office: {
        title: "Productive Home Office",
        skill_badge: "Setup",
        pro_tip: "Ergonomics first. Don't sacrifice your back for aesthetics.",
        material_groups: [
            {
                title: "Desk Setup",
                items: [
                    { name: "Monitor Riser", original_price: 40, found_price: 19, store_name: "Officeworks", pro_tip: "Storage underneath", image: require("../assets/images/reno-items/tools.png") },
                    { name: "Desk Pad", original_price: 30, found_price: 15, store_name: "Amazon", pro_tip: "Protects desk surface", image: require("../assets/images/reno-items/flooring.png") }
                ]
            },
            {
                title: "Organization",
                items: [
                    { name: "Cable Management Box", original_price: 25, found_price: 12, store_name: "Kmart", pro_tip: "Hides messy powerboards", image: require("../assets/images/reno-items/tools.png") },
                    { name: "Pegboard Kit", original_price: 60, found_price: 39, store_name: "IKEA", pro_tip: "SKADIS series is modular", image: require("../assets/images/reno-items/tools.png") }
                ]
            }
        ],
        total_cost: 85
    }
};

export const MOCK_BILLS_TIPS: Record<string, any> = {
    energy: {
        category: "Energy",
        current_estimated_cost: 220,
        market_offer_cost: 165,
        potential_provider: "Ovo Energy / Red Energy",
        savings_per_year: 660,
        action_link: "https://www.energymadeeasy.gov.au",
        tip: "Switching to an 'Off-Peak' plan and running appliances after 10PM can save 30%."
    },
    mobile: {
        category: "Mobile",
        current_estimated_cost: 69,
        market_offer_cost: 25,
        potential_provider: "Aldi Mobile / Belong",
        savings_per_year: 528,
        action_link: "https://aldimobile.com.au",
        tip: "Most users use less than 15GB. Downgrade to a prepaid plan to curb excess costs."
    },
    internet: {
        category: "Internet",
        current_estimated_cost: 99,
        market_offer_cost: 69,
        potential_provider: "Superloop / Tangerine",
        savings_per_year: 360,
        action_link: "https://superloop.com",
        tip: "NBN plans change often. Call your provider every 12 months to ask for a 'retention deal'."
    },
    insurance_car: {
        category: "Car Insurance",
        current_estimated_cost: 120,
        market_offer_cost: 95,
        potential_provider: "Budget Direct / Youi",
        savings_per_year: 300,
        action_link: "#",
        tip: "Increasing your excess from $500 to $1000 usually drops your premium significantly."
    },
    insurance_home: {
        category: "Home Insurance",
        current_estimated_cost: 150,
        market_offer_cost: 125,
        potential_provider: "Woolworths Insurance",
        savings_per_year: 300,
        action_link: "#",
        tip: "Check if you are paying for 'Flood Cover' if you live on a hill."
    },
    subscription: {
        category: "Subscriptions",
        current_estimated_cost: 60,
        market_offer_cost: 20,
        potential_provider: "Audit",
        savings_per_year: 480,
        action_link: "#",
        tip: "Rotate streaming services monthly instead of keeping all active simultaneously."
    },
    credit_card: {
        category: "Credit Card",
        current_estimated_cost: 50,
        market_offer_cost: 0,
        potential_provider: "Low Rate Card",
        savings_per_year: 600,
        action_link: "#",
        tip: "Switch to a 0% Balance Transfer card to pay off debt without interest."
    }
};

export const MOCK_CHAT_RESPONSES: Record<string, string[]> = {
    food: [
        "Batch cooking is your best friend! Try roasting a whole chicken on Sunday - use the meat for sandwiches on Monday, and boil the bones for soup on Tuesday.",
        "Frozen veggies are just as nutritious as fresh ones and often half the price. Plus, no waste!",
        "If you buy bulk rice or pasta, store it in airtight containers. It lasts forever and brings the cost per meal down to cents.",
        "Try 'Meat-Free Mondays'. Lentils and beans are fantastic protein sources that cost a fraction of beef or chicken."
    ],
    home: [
        "Unplug appliances at the wall when not in use. Standby power can account for up to 10% of your electricity bill.",
        "For renovations, painting is the highest ROI activity. A fresh coat of white paint can make a room look brand new for under $100.",
        "Check your water temperature settings. Lowering your hot water system by just a few degrees can save significantly on heating costs.",
        "Draft stoppers on doors are a cheap way to keep heat in during winter and out during summer."
    ],
    shopping: [
        "Always check the unit price (e.g., price per 100g) on shelf labels, not just the final sticker price.",
        "Aldi's 'Special Buys' aisle is great, but stick to a list! It's easy to buy things you don't need.",
        "Generic brands for flour, sugar, and milk are usually produced in the exact same factories as the name brands.",
        "Shop late in the day for 'mark downs' on meat and bakery items that need to be sold that day."
    ],
    investing: [
        "The best investment you can make is paying off high-interest debt (like credit cards) first.",
        "Micro-investing apps like Raiz or Spaceship are great for beginners because you can start with just $5.",
        "Compound interest is magic. Even $20 a week into a good super fund or ETF adds up massively over 20 years.",
        "Emergency fund first! Aim to have $1000 in a separate account before you start investing in shares."
    ],
    tips: [
        "Review your subscriptions monthly. Do you really need Netflix, Stan, AND Disney+ all at once? Rotate them!",
        "Meal planning stops impulse takeaway orders. If you know what's for dinner, you won't panic buy pizza.",
        "Drink water! It's free, healthy, and cutting out soft drinks saves a huge amount from the weekly shop."
    ],
    default: [
        "I'm here to help you save money and stress less! Ask me about budget recipes, bill savings, or renovation tips.",
        "That's a great question. While I look into the specifics, remember that small consistent savings add up to big results.",
        "I'd love to help with that. Could you tell me a bit more about your current budget for this?"
    ]
};
