/**
 * Server-compatible mock data (no require() for images)
 * This file can be safely imported by the server-side code.
 */

export const MOCK_MEAL_PLANS: Record<string, any> = {
    standard: {
        weekly_plan: [
            { day: "Monday", breakfast: "Overnight Oats with Banana", lunch: "Leftover Roast Veggie Wraps", dinner: "One-Pot Chicken & Rice", tips: "Cook double rice for tomorrow's fried rice!" },
            { day: "Tuesday", breakfast: "Toast with Peanut Butter", lunch: "Chicken Fried Rice (leftover rice)", dinner: "Budget Beef Stir-Fry", tips: "Use frozen veggies to save $5+" },
            { day: "Wednesday", breakfast: "Scrambled Eggs on Toast", lunch: "Beef Stir-Fry Wraps", dinner: "Pasta Bolognese (big batch)", tips: "Mince goes further with grated veggies" },
            { day: "Thursday", breakfast: "Weetbix with Milk", lunch: "Bolognese Pasta (leftover)", dinner: "Fish Finger Tacos", tips: "Frozen fish fingers are cheaper than fresh fish" },
            { day: "Friday", breakfast: "Banana Pancakes", lunch: "Cheese & Veggie Toasties", dinner: "Homemade Pizza Night", tips: "Make dough from scratch - saves $10 vs takeaway" },
            { day: "Saturday", breakfast: "French Toast", lunch: "Pizza Leftovers", dinner: "Slow Cooker Lamb Stew", tips: "Cheap lamb cuts become tender in slow cooker" },
            { day: "Sunday", breakfast: "Baked Beans on Toast", lunch: "Lamb Stew with Crusty Bread", dinner: "Roast Chicken with Veggies", tips: "Use chicken carcass for Monday's soup!" }
        ],
        shopping_list: [
            { item: "Chicken Breast (1kg)", quantity: "1 pack", estimated_price: 12.00, category: "Meat" },
            { item: "Beef Mince (500g)", quantity: "1 pack", estimated_price: 8.50, category: "Meat" },
            { item: "Lamb Shoulder", quantity: "800g", estimated_price: 14.00, category: "Meat" },
            { item: "Fish Fingers", quantity: "1 box", estimated_price: 5.50, category: "Frozen" },
            { item: "Eggs (dozen)", quantity: "1 carton", estimated_price: 5.00, category: "Dairy" },
            { item: "Milk (2L)", quantity: "2 bottles", estimated_price: 5.40, category: "Dairy" },
            { item: "Cheese Block", quantity: "500g", estimated_price: 6.00, category: "Dairy" },
            { item: "Bread Loaf", quantity: "2 loaves", estimated_price: 4.00, category: "Pantry" },
            { item: "Rice (2kg)", quantity: "1 bag", estimated_price: 4.50, category: "Pantry" },
            { item: "Pasta (500g)", quantity: "2 packs", estimated_price: 3.00, category: "Pantry" },
            { item: "Tinned Tomatoes", quantity: "4 cans", estimated_price: 4.00, category: "Pantry" },
            { item: "Frozen Veggies Mix", quantity: "1kg", estimated_price: 4.50, category: "Frozen" },
            { item: "Bananas", quantity: "1 bunch", estimated_price: 3.50, category: "Produce" },
            { item: "Carrots (1kg)", quantity: "1 bag", estimated_price: 2.00, category: "Produce" },
            { item: "Onions (1kg)", quantity: "1 bag", estimated_price: 2.50, category: "Produce" },
            { item: "Potatoes (2kg)", quantity: "1 bag", estimated_price: 4.00, category: "Produce" }
        ],
        total_estimated_cost: 88.40,
        summary: "This family-friendly meal plan focuses on batch cooking and using leftovers creatively to stretch your budget."
    },
    vegetarian: {
        weekly_plan: [
            { day: "Monday", breakfast: "Oatmeal with Apple", lunch: "Chickpea Salad Sandwich", dinner: "Lentil Bolognese", tips: "Lentils are 1/4 price of mince!" },
            { day: "Tuesday", breakfast: "Yogurt & Muesli", lunch: "Leftover Lentil Bolognese", dinner: "Vegetable Stir-Fry with Tofu", tips: "Press tofu to make it crispy" },
            { day: "Wednesday", breakfast: "Scrambled Eggs on Toast", lunch: "Stir-Fry Wraps", dinner: "Spinach & Ricotta Pasta", tips: "Frozen spinach is cheaper" },
            { day: "Thursday", breakfast: "Banana Smoothie", lunch: "Pasta Salad", dinner: "Bean & Cheese Tacos", tips: "Beans are a great protein source" },
            { day: "Friday", breakfast: "Pancakes", lunch: "Cheese Toasties", dinner: "Veggie Pizza", tips: "Load up on seasonal veggies" },
            { day: "Saturday", breakfast: "French Toast", lunch: "Pizza Leftovers", dinner: "Eggplant Parmigiana", tips: "Buy eggplant in season" },
            { day: "Sunday", breakfast: "Avocado Toast", lunch: "Leftover Parmigiana", dinner: "Roast Vegetable Tray Bake", tips: "Great for clearing the fridge" }
        ],
        shopping_list: [
            { item: "Firm Tofu (450g)", quantity: "2 packs", estimated_price: 7.00, category: "Other" },
            { item: "Red Lentils (500g)", quantity: "1 bag", estimated_price: 3.50, category: "Pantry" },
            { item: "Chickpeas (canned)", quantity: "2 cans", estimated_price: 3.00, category: "Pantry" },
            { item: "Black Beans (canned)", quantity: "2 cans", estimated_price: 3.00, category: "Pantry" },
            { item: "Eggs (dozen)", quantity: "1 carton", estimated_price: 5.00, category: "Dairy" },
            { item: "Greek Yogurt (1kg)", quantity: "1 tub", estimated_price: 6.00, category: "Dairy" },
            { item: "Ricotta Cheese", quantity: "500g", estimated_price: 5.50, category: "Dairy" },
            { item: "Mozzarella", quantity: "250g", estimated_price: 4.50, category: "Dairy" },
            { item: "Frozen Spinach", quantity: "500g", estimated_price: 3.00, category: "Frozen" },
            { item: "Eggplant", quantity: "2 large", estimated_price: 4.00, category: "Produce" },
            { item: "Avocados", quantity: "3 pack", estimated_price: 5.00, category: "Produce" },
            { item: "Mixed Vegetables", quantity: "1kg", estimated_price: 5.00, category: "Produce" },
            { item: "Pasta (500g)", quantity: "2 packs", estimated_price: 3.00, category: "Pantry" },
            { item: "Tortillas (8 pack)", quantity: "2 packs", estimated_price: 6.00, category: "Pantry" },
            { item: "Pizza Bases", quantity: "2 pack", estimated_price: 4.00, category: "Pantry" }
        ],
        total_estimated_cost: 67.50,
        summary: "A nutritious vegetarian plan packed with plant protein from lentils, beans, and tofu. Great for the whole family."
    },
    vegan: {
        weekly_plan: [
            { day: "Monday", breakfast: "Chia Pudding with Berries", lunch: "Hummus & Veggie Wrap", dinner: "Chickpea Curry", tips: "Buy dried chickpeas and soak to save $$" },
            { day: "Tuesday", breakfast: "Avocado Toast", lunch: "Leftover Curry", dinner: "Tofu Stir Fry", tips: "Use seasonal veggies for stir fry" },
            { day: "Wednesday", breakfast: "Smoothie Bowl", lunch: "Stir Fry Noodles", dinner: "Lentil Shepherd's Pie", tips: "Use mashed potato or sweet potato topping" },
            { day: "Thursday", breakfast: "Peanut Butter Toast", lunch: "Shepherd's Pie Leftovers", dinner: "Black Bean Burritos", tips: "Rice and beans is the ultimate budget meal" },
            { day: "Friday", breakfast: "Oat Pancakes", lunch: "Burrito Bowl", dinner: "Vegan Pizza (No Cheese)", tips: "Focus on flavor with herbs instead of fake cheese" },
            { day: "Saturday", breakfast: "Fruit Salad", lunch: "Pizza Leftovers", dinner: "Mushroom Risotto", tips: "Use veggie stock cubes" },
            { day: "Sunday", breakfast: "Tofu Scramble", lunch: "Risotto Arancini", dinner: "Roasted Stuffed Pumpkins", tips: "Whole pumpkins are very cheap in autumn" }
        ],
        shopping_list: [
            { item: "Firm Tofu (450g)", quantity: "3 packs", estimated_price: 10.50, category: "Other" },
            { item: "Chickpeas (dried)", quantity: "500g", estimated_price: 2.50, category: "Pantry" },
            { item: "Red Lentils", quantity: "500g", estimated_price: 3.50, category: "Pantry" },
            { item: "Black Beans (canned)", quantity: "3 cans", estimated_price: 4.50, category: "Pantry" },
            { item: "Arborio Rice", quantity: "500g", estimated_price: 4.00, category: "Pantry" },
            { item: "Oat Milk (1L)", quantity: "2 cartons", estimated_price: 6.00, category: "Other" },
            { item: "Chia Seeds", quantity: "250g", estimated_price: 5.00, category: "Pantry" },
            { item: "Peanut Butter", quantity: "375g", estimated_price: 4.00, category: "Pantry" },
            { item: "Hummus", quantity: "2 tubs", estimated_price: 6.00, category: "Other" },
            { item: "Mushrooms (400g)", quantity: "2 punnets", estimated_price: 6.00, category: "Produce" },
            { item: "Sweet Potatoes", quantity: "1kg", estimated_price: 4.00, category: "Produce" },
            { item: "Butternut Pumpkin", quantity: "1 whole", estimated_price: 4.00, category: "Produce" },
            { item: "Mixed Berries (frozen)", quantity: "500g", estimated_price: 5.00, category: "Frozen" },
            { item: "Coconut Cream", quantity: "2 cans", estimated_price: 4.00, category: "Pantry" }
        ],
        total_estimated_cost: 69.00,
        summary: "A wholesome vegan meal plan featuring plant-based proteins and seasonal produce. Budget-friendly and delicious."
    },
    gluten_free: {
        weekly_plan: [
            { day: "Monday", breakfast: "GF Oats Porridge", lunch: "Rice Cake Salad Stacks", dinner: "Grilled Chicken & Polenta", tips: "Polenta is a cheap GF grain" },
            { day: "Tuesday", breakfast: "Yogurt & Fruit", lunch: "Leftover Chicken Salad", dinner: "Beef & Vegetable Skewers", tips: "Make your own marinade to avoid gluten" },
            { day: "Wednesday", breakfast: "GF Toast with Jam", lunch: "Quinoa Salad", dinner: "Zucchini Noodle Bolognese", tips: "Zucchini is cheaper than GF pasta" },
            { day: "Thursday", breakfast: "Smoothie", lunch: "Leftover Bolognese", dinner: "Shepherd's Pie (Corn Starch)", tips: "Use corn flour for thickening" },
            { day: "Friday", breakfast: "Banana Pancakes (Buckwheat)", lunch: "Soup & GF Bread", dinner: "Fish & Chips (Potato Bake)", tips: "Bake potatoes instead of frying for health" },
            { day: "Saturday", breakfast: "Eggs on GF Toast", lunch: "Leftovers", dinner: "Risotto with Peas", tips: "Arborio rice is naturally GF" },
            { day: "Sunday", breakfast: "Fruit Platter", lunch: "Risotto Cakes", dinner: "Roast Beef & Veggies", tips: "Gravy with corn flour" }
        ],
        shopping_list: [
            { item: "Chicken Thighs (1kg)", quantity: "1 pack", estimated_price: 10.00, category: "Meat" },
            { item: "Beef Rump Steak", quantity: "600g", estimated_price: 15.00, category: "Meat" },
            { item: "Fish Fillets", quantity: "400g", estimated_price: 12.00, category: "Meat" },
            { item: "GF Oats", quantity: "500g", estimated_price: 5.50, category: "Pantry" },
            { item: "Quinoa", quantity: "400g", estimated_price: 6.00, category: "Pantry" },
            { item: "Polenta", quantity: "500g", estimated_price: 3.50, category: "Pantry" },
            { item: "Arborio Rice", quantity: "500g", estimated_price: 4.00, category: "Pantry" },
            { item: "GF Bread", quantity: "1 loaf", estimated_price: 6.50, category: "Pantry" },
            { item: "Corn Flour", quantity: "500g", estimated_price: 2.50, category: "Pantry" },
            { item: "Eggs (dozen)", quantity: "1 carton", estimated_price: 5.00, category: "Dairy" },
            { item: "Greek Yogurt", quantity: "500g", estimated_price: 4.50, category: "Dairy" },
            { item: "Zucchini", quantity: "4 large", estimated_price: 4.00, category: "Produce" },
            { item: "Potatoes (2kg)", quantity: "1 bag", estimated_price: 4.00, category: "Produce" },
            { item: "Frozen Peas", quantity: "500g", estimated_price: 2.50, category: "Frozen" }
        ],
        total_estimated_cost: 85.00,
        summary: "A naturally gluten-free plan using whole foods like rice, quinoa, and fresh produce. No expensive GF substitutes needed."
    },
    quick: {
        weekly_plan: [
            { day: "Monday", breakfast: "Smoothie", lunch: "Tuna Sandwich", dinner: "Pesto Pasta (Jar)", tips: "Jar pesto saves prep time" },
            { day: "Tuesday", breakfast: "Cereal", lunch: "Pasta Salad", dinner: "Stir Fry (Pre-cut Veg)", tips: "Frozen veg saves chopping time" },
            { day: "Wednesday", breakfast: "Toast", lunch: "Ham Wrap", dinner: "Omelette", tips: "Eggs are the fastest dinner" },
            { day: "Thursday", breakfast: "Yogurt", lunch: "Cup Soup & Roll", dinner: "Sausages & Mash", tips: "Microwave mash packs are quick" },
            { day: "Friday", breakfast: "Banana", lunch: "Toastie", dinner: "Tacos (Kit)", tips: "Taco kits make dinner in 15 mins" },
            { day: "Saturday", breakfast: "Eggs", lunch: "Taco Salad", dinner: "Burgers", tips: "Pre-made patties save time" },
            { day: "Sunday", breakfast: "Bacon Sandwich", lunch: "Picnic Plate", dinner: "Roast Chicken (Supermarket)", tips: "Buy hot chook for instant dinner" }
        ],
        shopping_list: [
            { item: "Beef Sausages", quantity: "8 pack", estimated_price: 8.00, category: "Meat" },
            { item: "Bacon Rashers", quantity: "250g", estimated_price: 6.00, category: "Meat" },
            { item: "Ham Slices", quantity: "200g", estimated_price: 4.50, category: "Meat" },
            { item: "Beef Patties", quantity: "4 pack", estimated_price: 8.00, category: "Meat" },
            { item: "Tuna Cans", quantity: "3 cans", estimated_price: 6.00, category: "Pantry" },
            { item: "Pesto Jar", quantity: "1 jar", estimated_price: 4.50, category: "Pantry" },
            { item: "Taco Kit", quantity: "1 box", estimated_price: 6.00, category: "Pantry" },
            { item: "Instant Mash", quantity: "2 packs", estimated_price: 5.00, category: "Pantry" },
            { item: "Cup Soup (6 pack)", quantity: "1 box", estimated_price: 4.00, category: "Pantry" },
            { item: "Bread & Rolls", quantity: "2 packs", estimated_price: 5.00, category: "Pantry" },
            { item: "Eggs (dozen)", quantity: "1 carton", estimated_price: 5.00, category: "Dairy" },
            { item: "Cheese Slices", quantity: "12 pack", estimated_price: 4.00, category: "Dairy" },
            { item: "Frozen Stir-Fry Veg", quantity: "750g", estimated_price: 4.50, category: "Frozen" },
            { item: "Bananas", quantity: "1 bunch", estimated_price: 3.50, category: "Produce" }
        ],
        total_estimated_cost: 74.00,
        summary: "Quick 15-minute meals for busy weeknights. Uses convenience products strategically to save time without blowing the budget."
    },
    kids: {
        weekly_plan: [
            { day: "Monday", breakfast: "Coco Pops", lunch: "Ham & Cheese Sandwich", dinner: "Spaghetti Bolognese", tips: "Grate carrots into sauce to hide them" },
            { day: "Tuesday", breakfast: "Toast Soldiers", lunch: "Pasta Leftovers", dinner: "Chicken Nuggets (Homemade)", tips: "Breadcrumb your own breast chunks" },
            { day: "Wednesday", breakfast: "Pancakes", lunch: "Nugget Wrap", dinner: "Mac & Cheese with Peas", tips: "Frozen peas add sweetness" },
            { day: "Thursday", breakfast: "Fruit Loops", lunch: "Mac & Cheese", dinner: "Sausage Rolls (Puff Pastry)", tips: "Kids love helping roll these" },
            { day: "Friday", breakfast: "Waffles", lunch: "Sausage Roll", dinner: "Pizza Faces", tips: "Let them decorate their own pizza" },
            { day: "Saturday", breakfast: "Scrambled Eggs", lunch: "Pizza", dinner: "Mild Chicken Curry", tips: "Add apple for sweetness" },
            { day: "Sunday", breakfast: "Bacon & Eggs", lunch: "Curry Puffs", dinner: "Roast Chicken", tips: "Drumsticks are fun to eat" }
        ],
        shopping_list: [
            { item: "Chicken Breast (1kg)", quantity: "1 pack", estimated_price: 12.00, category: "Meat" },
            { item: "Beef Mince (500g)", quantity: "1 pack", estimated_price: 8.50, category: "Meat" },
            { item: "Sausage Mince", quantity: "500g", estimated_price: 6.00, category: "Meat" },
            { item: "Bacon", quantity: "250g", estimated_price: 6.00, category: "Meat" },
            { item: "Ham", quantity: "200g", estimated_price: 4.50, category: "Meat" },
            { item: "Eggs (dozen)", quantity: "1 carton", estimated_price: 5.00, category: "Dairy" },
            { item: "Milk (2L)", quantity: "2 bottles", estimated_price: 5.40, category: "Dairy" },
            { item: "Cheese (Block)", quantity: "500g", estimated_price: 6.00, category: "Dairy" },
            { item: "Puff Pastry", quantity: "2 sheets", estimated_price: 5.00, category: "Frozen" },
            { item: "Frozen Peas", quantity: "500g", estimated_price: 2.50, category: "Frozen" },
            { item: "Pasta (500g)", quantity: "2 packs", estimated_price: 3.00, category: "Pantry" },
            { item: "Breadcrumbs", quantity: "300g", estimated_price: 2.50, category: "Pantry" },
            { item: "Pizza Bases", quantity: "2 pack", estimated_price: 4.00, category: "Pantry" },
            { item: "Kid Cereal", quantity: "2 boxes", estimated_price: 8.00, category: "Pantry" },
            { item: "Apples", quantity: "1kg", estimated_price: 4.00, category: "Produce" }
        ],
        total_estimated_cost: 82.40,
        summary: "Kid-approved meals the whole family will love. Features hidden veggies and fun interactive meals like pizza faces."
    }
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
                    { name: "Matte Black Cupboard Handles (20 pack)", original_price: 45, found_price: 24, store_name: "Bunnings", pro_tip: "Trade pack usually 40% cheaper" },
                    { name: "Peel & Stick Backsplash Tiles", original_price: 89, found_price: 55, store_name: "Kmart", pro_tip: "Great specifically for rental properties" },
                ]
            },
            {
                title: "Big Impact",
                items: [
                    { name: "Dulux Renovation Range Cabinet Paint", original_price: 95, found_price: 79, store_name: "Bunnings", pro_tip: "Check the 'mis-tint' section first" },
                    { name: "Kitchen Mixer Tap (Black)", original_price: 150, found_price: 89, store_name: "IKEA", pro_tip: "WELS 4-star rating saves water bills" }
                ]
            }
        ],
        total_original: 379,
        total_found: 247
    },
    bathroom: {
        title: "Spa Sanitary Refresh",
        skill_badge: "Intermediate",
        pro_tip: "Updating taps and shower heads instantly modernizes a bathroom without plumbing work.",
        material_groups: [
            {
                title: "Fixtures",
                items: [
                    { name: "Chrome Basin Mixer Tap", original_price: 120, found_price: 89, store_name: "Bunnings", pro_tip: "Check WELS rating" },
                    { name: "Rainfall Shower Head", original_price: 85, found_price: 45, store_name: "Methven (Sale)", pro_tip: "Easy screw-on installation" }
                ]
            },
            {
                title: "Storage & Styling",
                items: [
                    { name: "Bamboo Bath Caddy", original_price: 45, found_price: 15, store_name: "Kmart", pro_tip: "Budget luxury touch" },
                    { name: "Round Mirror (60cm)", original_price: 80, found_price: 49, store_name: "Target", pro_tip: "Black frame is modern" }
                ]
            }
        ],
        total_original: 330,
        total_found: 198
    },
    living: {
        title: "Living Room Lift",
        skill_badge: "Styling Focus",
        pro_tip: "Lighting and rugs define separate zones in an open plan living area.",
        material_groups: [
            {
                title: "Lighting",
                items: [
                    { name: "Arched Floor Lamp", original_price: 140, found_price: 69, store_name: "Kmart", pro_tip: "Designer look copy" },
                    { name: "Smart Bulbs (Wifi)", original_price: 60, found_price: 35, store_name: "Bunnings", pro_tip: "Dimmable without a dimmer switch" }
                ]
            },
            {
                title: "Textiles",
                items: [
                    { name: "Large Jute Rug (2x3m)", original_price: 199, found_price: 99, store_name: "Target", pro_tip: "Hard wearing for high traffic" },
                    { name: "Velvet Cushion Covers", original_price: 40, found_price: 15, store_name: "IKEA", pro_tip: "Luxe feel for cheap" }
                ]
            }
        ],
        total_original: 439,
        total_found: 218
    },
    bedroom: {
        title: "Serene Bedroom Sanctuary",
        skill_badge: "DIY Decor",
        pro_tip: "Warm lighting and soft textures improve sleep quality.",
        material_groups: [
            {
                title: "Window Treatments",
                items: [
                    { name: "Blockout Curtains", original_price: 120, found_price: 65, store_name: "Spotlight", pro_tip: "Wait for 40% off sale" },
                    { name: "Double Curtain Rod", original_price: 60, found_price: 35, store_name: "IKEA", pro_tip: "Layer sheer and blockout" }
                ]
            },
            {
                title: "Feature Wall",
                items: [
                    { name: "VJ Paneling Sheets", original_price: 150, found_price: 99, store_name: "Bunnings", pro_tip: "Adds texture to boring walls" },
                    { name: "Low-Sheen Interior Paint 4L", original_price: 75, found_price: 58, store_name: "Bunnings", pro_tip: "Washable is best" }
                ]
            }
        ],
        total_original: 405,
        total_found: 257
    },
    laundry: {
        title: "Laundry Organization Hero",
        skill_badge: "Organization",
        pro_tip: "Vertical storage is key in small laundries.",
        material_groups: [
            {
                title: "Storage Solutions",
                items: [
                    { name: "Over-Machine Rack", original_price: 60, found_price: 35, store_name: "Kmart", pro_tip: "No drilling required" },
                    { name: "Floating Shelves (2 pack)", original_price: 50, found_price: 29, store_name: "Bunnings", pro_tip: "Keep detergents high up" }
                ]
            },
            {
                title: "Style & Function",
                items: [
                    { name: "Bamboo Hamper", original_price: 40, found_price: 19, store_name: "Kmart", pro_tip: "Collapsible for space" },
                    { name: "Pull-out Clothes Line", original_price: 45, found_price: 28, store_name: "Bunnings", pro_tip: "Great for wet days" }
                ]
            }
        ],
        total_original: 195,
        total_found: 111
    },
    outdoor: {
        title: "Backyard Oasis",
        skill_badge: "Garden DIY",
        pro_tip: "String lights and potted plants transform concrete slabs into entertaining areas.",
        material_groups: [
            {
                title: "Greenery",
                items: [
                    { name: "Large Terrazzo Pots", original_price: 60, found_price: 29, store_name: "Bunnings", pro_tip: "Lightweight fiberglass is easier to move" },
                    { name: "Potting Mix (Premium)", original_price: 12, found_price: 8, store_name: "Flower Power", pro_tip: "Don't skimp on soil quality" }
                ]
            },
            {
                title: "Entertainment",
                items: [
                    { name: "Solar String Lights (20m)", original_price: 45, found_price: 25, store_name: "Bunnings", pro_tip: "Warm white looks best" },
                    { name: "Outdoor Rug", original_price: 80, found_price: 45, store_name: "Kmart", pro_tip: "Weatherproof material" }
                ]
            }
        ],
        total_original: 197,
        total_found: 107
    },
    nursery: {
        title: "Dreamy Nursery",
        skill_badge: "Safety First",
        pro_tip: "Neutral foundations with colorful accessories allow the room to grow with the child.",
        material_groups: [
            {
                title: "Walls",
                items: [
                    { name: "Removable Wall Decals", original_price: 60, found_price: 35, store_name: "Etsy/Kmart", pro_tip: "Damage free for rentals" },
                    { name: "Floating Bookshelves", original_price: 30, found_price: 15, store_name: "IKEA", pro_tip: "Use spice racks as bookshelves" }
                ]
            },
            {
                title: "Comfort",
                items: [
                    { name: "Blackout Blind (Cellular)", original_price: 110, found_price: 75, store_name: "Blinds Online", pro_tip: "Essential for day naps" },
                    { name: "Soft Shaggy Rug", original_price: 90, found_price: 55, store_name: "Kmart", pro_tip: "Soft for tummy time" }
                ]
            }
        ],
        total_original: 290,
        total_found: 180
    },
    office: {
        title: "Productive Home Office",
        skill_badge: "Setup",
        pro_tip: "Ergonomics first. Don't sacrifice your back for aesthetics.",
        material_groups: [
            {
                title: "Desk Setup",
                items: [
                    { name: "Monitor Riser", original_price: 40, found_price: 19, store_name: "Officeworks", pro_tip: "Storage underneath" },
                    { name: "Desk Pad", original_price: 30, found_price: 15, store_name: "Amazon", pro_tip: "Protects desk surface" }
                ]
            },
            {
                title: "Organization",
                items: [
                    { name: "Cable Management Box", original_price: 25, found_price: 12, store_name: "Kmart", pro_tip: "Hides messy powerboards" },
                    { name: "Pegboard Kit", original_price: 60, found_price: 39, store_name: "IKEA", pro_tip: "SKADIS series is modular" }
                ]
            }
        ],
        total_original: 155,
        total_found: 85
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
        tip: "Switching to an 'Off-Peak' plan and running appliances after 10PM can save 30%.",
        image: require("../assets/images/bill-icons/energy.png")
    },
    mobile: {
        category: "Mobile",
        current_estimated_cost: 69,
        market_offer_cost: 25,
        potential_provider: "Aldi Mobile / Belong",
        savings_per_year: 528,
        action_link: "https://aldimobile.com.au",
        tip: "Most users use less than 15GB. Downgrade to a prepaid plan to curb excess costs.",
        image: require("../assets/images/bill-icons/mobile.png")
    },
    internet: {
        category: "Internet",
        current_estimated_cost: 99,
        market_offer_cost: 69,
        potential_provider: "Superloop / Tangerine",
        savings_per_year: 360,
        action_link: "https://superloop.com",
        tip: "NBN plans change often. Call your provider every 12 months to ask for a 'retention deal'.",
        image: require("../assets/images/bill-icons/internet.png")
    },
    insurance_car: {
        category: "Car Insurance",
        current_estimated_cost: 120,
        market_offer_cost: 95,
        potential_provider: "Budget Direct / Youi",
        savings_per_year: 300,
        action_link: "#",
        tip: "Increasing your excess from $500 to $1000 usually drops your premium significantly.",
        image: require("../assets/images/bill-icons/insurance.png")
    },
    insurance_home: {
        category: "Home Insurance",
        current_estimated_cost: 150,
        market_offer_cost: 125,
        potential_provider: "Woolworths Insurance",
        savings_per_year: 300,
        action_link: "#",
        tip: "Check if you are paying for 'Flood Cover' if you live on a hill.",
        image: require("../assets/images/bill-icons/insurance.png")
    },
    subscription: {
        category: "Subscriptions",
        current_estimated_cost: 60,
        market_offer_cost: 20,
        potential_provider: "Audit",
        savings_per_year: 480,
        action_link: "#",
        tip: "Rotate streaming services monthly instead of keeping all active simultaneously.",
        image: require("../assets/images/bill-icons/mobile.png") // Fallback
    },
    credit_card: {
        category: "Credit Card",
        current_estimated_cost: 50,
        market_offer_cost: 0,
        potential_provider: "Low Rate Card",
        savings_per_year: 600,
        action_link: "#",
        tip: "Switch to a 0% Balance Transfer card to pay off debt without interest.",
        image: require("../assets/images/bill-icons/mobile.png") // Fallback
    }
};

export const MOCK_CHAT_RESPONSES: Record<string, string[]> = {
    food: [
        "That's a great question! Here is a budget-friendly strategy for your meals:\n\n1. **Shop Smart**: Buy a whole chicken (~$12) instead of breast fillets ($14/kg). It's cheaper per kilo and gives you more options.\n2. **Batch Cook**: Roast it on Sunday for a lovely dinner.\n3. **Leftovers**: Use the cold meat for sandwiches on Monday and boil the frame for a nutritious soup stock.\n\n*Estimated Savings: $15 per week!*",
        "I love helping with grocery budgets! Here is a quick win:\n\n**Frozen vs Fresh**\nDid you know frozen mixed veggies are often half the price of fresh ones? They are flash-frozen, so they keep all their nutrients!\n\n**Try this:**\n- Swap fresh broccoli for frozen ($4 vs $2)\n- Swap fresh berries for frozen ($7 vs $5)\n\n*It saves about $10 per shop!*",
        "Let's talk about pantry staples! Buying in bulk is the secret weapon.\n\n**Top Tips:**\n1. **Rice & Pasta**: Buy the 5kg bags. The per-unit price is usually 40% cheaper than small boxes.\n2. **Storage**: Keep them in airtight containers to keep them fresh for months.\n3. **Unit Pricing**: Always check the yellow label for 'price per 100g' to find the real deal.\n\n*Small changes add up to big savings!*",
        "Meat-Free Mondays are a fantastic way to save! \n\n**Why switch?**\n- **Cost**: Lentils and beans cost a fraction of beef mince.\n- **Health**: They are packed with fiber and protein.\n\n**Recipe Idea:**\nTry a Lentil Shepherd's Pie! Use 2 cans of brown lentils (~$2.50) instead of 500g mince (~$9). It tastes delicious and is super hearty."
    ],
    home: [
        "Reducing energy bills is easier than you think! Here is my top tip:\n\n**The Vampire Power Check** 🧛\nStandby power can account for 10% of your bill! Check these appliances:\n- TV & Gaming Consoles\n- Microwave\n- Washing Machine\n\n**Action:** Unplug them at the wall when not in use. It sounds small, but it saves ~$100 a year!",
        "Renovating on a budget? **Painting is your best friend.**\n\n- **ROI**: A fresh coat of 'Lexicon Quarter' white paint makes a room look brand new and cleaner.\n- **Cost**: Under $100 for a room.\n- **Value**: Can increase perceived value by thousands.\n\n*Pro Tip: Wash walls with sugar soap first for the best finish!*",
        "Let's look at your hot water system. \n\n**Did you know?**\nHeating water accounts for 25% of the average energy bill. \n\n**Quick Fix:**\nCheck the temperature setting. Lowering it from 70°C to 60°C is perfectly safe and stops you paying to overheat water just to cool it down again!",
        "Draft proofing is the cheapest way to improve comfort.\n\n**The Gap Hunt:**\n- Check under doors (use a snake draft stopper)\n- Check around windows (use weather seal tape)\n\n**Result:**\nKeeps heat IN during winter and OUT during summer, saving your aircon bill."
    ],
    shopping: [
        "Smart shopping is all about the **Unit Price**. \n\nNext time you are at Coles or Woolies, look closely at the shelf label:\n\n- **Price**: The big number you pay.\n- **Unit Price**: The small number (e.g., $1.50 per 100g).\n\n*Example:* A big block of cheese might cost more upfront, but be half the price per kilo compared to sliced cheese!",
        "Let's talk about 'Special Buys'!\n\n**The Trap:**\nAldi's middle aisle is tempting, but do you *need* a laminator today?\n\n**The Strategy:**\n1. Make a list BEFORE you leave the house.\n2. Stick to the list like glue.\n3. If you see a 'bargain', wait 24 hours. if you still want it, go back.\n\n*This rule stops 90% of impulse buys!*",
        "Brand names vs Generic brands - let's bust a myth! \n\n**Fact:**\nBasics like flour, sugar, milk, and pasta are often made in the **exact same factory**.\n\n**The Switch:**\n- Swap 'Name Brand' Flour ($4) for 'Store Brand' ($1.20).\n- The quality is identical for baking!\n\n*Give it a try this week!*",
        "Timing is everything! \n\n**The Markdown Window:**\nSupermarkets usually mark down meat and bakery items late in the afternoon/evening.\n\n- **Look for:** Yellow or Orange stickers.\n- **Action:** Buy discounted meat and freeze it immediately. It's perfectly safe and costs up to 70% less!"
    ],
    investing: [
        "Before investing, let's look at **Debt Recycling** (the simple version!).\n\n**Priority #1:**\nHigh-interest debt (like Credit Cards @ 20% interest) destroys wealth. \n\n**The Rule:**\nPay off any debt with interest > 7% *before* investing in shares. It's a guaranteed 'return' of 20% by not paying that interest!",
        "Investing doesn't need thousands of dollars anymore.\n\n**Micro-Investing:**\nApps like Raiz or Spaceship let you start with just $5.\n\n- **Round Ups**: They round up your coffee purchase to the nearest dollar and invest the cents.\n- **Consistency**: It's not about timing the market, it's about time IN the market.\n\n*It's a great way to dip your toe in!*",
        "Let's talk about the magic of **Compound Interest**.\n\nImagine planting a tree:\n- **Year 1**: It's a tiny sapling.\n- **Year 10**: It provides shade.\n- **Year 30**: It's a massive ecosystem.\n\n**Money is the same.** Even $20 a week, compounding at 7% over 20 years, grows into a huge sum. The best time to start was yesterday, the second best time is today!",
        "Do you have an **Emergency Fund**?\n\n**What is it?**\n$1,000 - $5,000 sitting in a separate bank account.\n\n**Why?**\nIt stops you using a credit card when the car breaks down or the washing machine dies. It is your financial safety net. Build this *before* buying shares!"
    ],
    tips: [
        "Here is a quick subscription audit for you!\n\n**Check:**\nDo you have Netflix, Stan, Disney+, AND Prime?\n\n**Strategy:**\nRotate them! \n- Month 1: Watch everything on Netflix.\n- Month 2: Cancel Netflix, get Disney+.\n\n*You save $40/month and actually watch more because you are focused!*",
        "Meal Planning is the #1 stress reducer for mums.\n\n**The Panic Cycle:**\nIt's 5pm, kids are hungry, fridge is empty -> Order Takeaway ($50).\n\n**The Plan:**\nSpend 10 mins on Sunday writing a list. Even a loose plan stops the panic and saves that $50!",
        "Water is your wallet's best friend! 💧\n\n**The Habit:**\nCutting out soft drinks and juice does two things:\n1. **Health**: Reduces sugar.\n2. **Wealth**: Saves ~$15 a week for a family.\n\n*Challenge: Try a 'Water Only' week and put the savings in a jar!*"
    ],
    default: [
        "I'm here to help you save money and stress less! \n\n**I can help with:**\n- 🥦 **Food**: Budget meal plans & grocery tips.\n- 🏠 **Home**: Renovation ideas & bill slashing.\n- 🛍️ **Shopping**: Finding the best deals.\n\n*What's on your mind today?*",
        "That's a great question. While I look into the specifics for you, remember:\n\n**Small Steps = Big Results.**\n\nYou don't need to change everything overnight. Pick one small habit (like meal planning or checking unit prices) and master that first. \n\n*How can I help you take that first step?*",
        "I'd love to help with that! \n\nTo give you the best advice, could you tell me a little more?\n- What is your rough budget?\n- What is your main goal right now?\n\n*The more I know, the better I can help!*"
    ]
};
