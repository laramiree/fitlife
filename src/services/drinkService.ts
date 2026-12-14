import {
  Drink,
  DrinkCategory,
  DrinkProtocol,
  FeaturedDrink,
} from "../types";
import { mockRequest } from "./mockClient";

export type DrinkRecipe = {
  name: string;
  prepTime: string;
  kcalText: string;
  ingredients: string[];
  method: string;
};

export type DrinkDetail = Drink & {
  prepTime: string;
  metaLabel: string;
  metaLabelClass: string;
  topChipText: string;
  topChipClass: string;
  topChipSide: "left" | "right";
  badgeIcon: string;
  badgeClass: string;
  formulation: string;
  layout: "grid" | "row";
  recipe: DrinkRecipe;
};

export type DrinkSectionDetail = {
  id: string;
  title: string;
  subtitle: string;
  eyebrow: string;
  eyebrowIcon: string;
  drinks: DrinkDetail[];
};

export type ProtocolDetail = DrinkProtocol & {
  note: string;
};

export type FeaturedDrinkDetail = FeaturedDrink & {
  recipe: DrinkRecipe;
};

const categories: DrinkCategory[] = [
  { id: "all", label: "All Drinks (16)", icon: "apps" },
  { id: "juices", label: "Natural Fruit Juices", icon: "blender" },
  { id: "smoothies", label: "Healthy Smoothies", icon: "nutrition" },
  { id: "infused-waters", label: "Fruit-Infused Water", icon: "opacity" },
  { id: "tonics", label: "Refreshing Herbal Tonics", icon: "local_cafe" },
];

const featuredDrink: FeaturedDrinkDetail = {
  name: "Matcha Mint Chlorophyll Cooler",
  tagline: "Clinical Grade Hydration",
  description:
    "An antioxidant powerhouse crafted with ceremonial grade Uji matcha, crisp cold-pressed cucumber juice, garden spearmint, tart Persian lime, and pure raw coconut water. Designed to accelerate cellular detoxification and sustain serene focus without caffeine jitters.",
  image: "/image/drink-matcha-mint-cooler.jpg",
  kcal: 45,
  protein: 2,
  carbs: 6,
  fats: 1,
  highlights: [
    "Ceremonial Uji Matcha",
    "Cucumber Extract",
    "Garden Mint",
    "Raw Coconut Water",
  ],
  recipe: {
    name: "Matcha Mint Chlorophyll Cooler",
    prepTime: "5 Mins",
    kcalText: "45 kcal",
    ingredients: [
      "1.5 tsp Ceremonial Grade Uji Matcha",
      "100ml Cold-Pressed Cucumber Juice",
      "6-8 Fresh Spearmint Leaves",
      "Juice of 1 fresh Key Lime",
      "200ml Raw Organic Coconut Water",
      "Handful of ice cubes",
    ],
    method:
      "Whisk ceremonial matcha in 30ml warm water until frothy. In a shaker, muddle mint with lime juice and cucumber extract. Add coconut water and ice. Strain into a tall glass, float the frothy matcha on top, and garnish with lime wheels.",
  },
};

const drinkSections: DrinkSectionDetail[] = [
  {
    id: "juices",
    eyebrow: "Pure Cold-Pressed & Raw",
    eyebrowIcon: "vital_signs",
    title: "Natural Fruit Juices",
    subtitle:
      "Hydraulic pressed at 4°C to safeguard fragile live enzymes, micro-nutrients, and natural phytonutrients.",
    drinks: [
      {
        id: "juice-1",
        name: "Sunrise Citrus Vitamin-C Boost",
        category: "juices",
        description:
          "Rich in bioflavonoids and immune enzymes, blending tart grapefruit with Peruvian ginger and turmeric root.",
        image: "/image/drink-sunrise-citrus.jpg",
        kcal: 110,
        protein: 2,
        carbs: 24,
        fats: 0,
        badge: "Immunity Boost",
        prepTime: "5 Mins Prep",
        metaLabel: "Cold-Pressed",
        metaLabelClass: "",
        topChipText: "110 kcal",
        topChipClass:
          "bg-surface-container-lowest/90 backdrop-blur text-on-surface",
        topChipSide: "right",
        badgeIcon: "bolt",
        badgeClass: "bg-primary/20 backdrop-blur text-primary",
        formulation:
          "Ruby red grapefruit, naval orange, turmeric root, ginger, lemon.",
        layout: "grid",
        recipe: {
          name: "Sunrise Citrus Vitamin-C Boost",
          prepTime: "5 Mins",
          kcalText: "110 kcal",
          ingredients: [
            "1 Ruby Red Grapefruit",
            "2 Navel Oranges",
            "1-inch fresh Turmeric Root",
            "1-inch fresh Ginger Root",
            "1/2 Meyer Lemon",
          ],
          method:
            "Peel grapefruit and oranges, leaving light pith for bioflavonoids. Run roots and citrus through a slow masticating juicer. Stir gently and drink within 20 minutes for maximum enzymatic activity.",
        },
      },
      {
        id: "juice-2",
        name: "Golden Pineapple Anti-Inflammatory Elixir",
        category: "juices",
        description:
          "High concentration of active bromelain paired with piperine to accelerate post-workout connective tissue repair.",
        image: "/image/drink-golden-pineapple.jpg",
        kcal: 125,
        protein: 1,
        carbs: 30,
        fats: 0,
        badge: "Joint Recovery",
        prepTime: "6 Mins Prep",
        metaLabel: "Anti-Inflammatory",
        metaLabelClass: "",
        topChipText: "125 kcal",
        topChipClass:
          "bg-surface-container-lowest/90 backdrop-blur text-on-surface",
        topChipSide: "right",
        badgeIcon: "healing",
        badgeClass: "bg-tertiary/20 backdrop-blur text-tertiary",
        formulation:
          "Fresh pineapple, ginger root, turmeric, black pepper pinch, coconut water.",
        layout: "grid",
        recipe: {
          name: "Golden Pineapple Anti-Inflammatory Elixir",
          prepTime: "6 Mins",
          kcalText: "125 kcal",
          ingredients: [
            "2 cups diced Fresh Pineapple",
            "1.5 inch Ginger Root",
            "1 inch fresh Turmeric",
            "100ml Pure Coconut Water",
            "Pinch cracked Tellicherry Black Pepper",
          ],
          method:
            "Cold-press the pineapple, turmeric, and ginger into a glass pitcher. Whisk in raw coconut water. Dust the top with freshly cracked black pepper to multiply curcumin absorption up to 2000%.",
        },
      },
      {
        id: "juice-3",
        name: "Green Vitality Cold-Pressed Detox",
        category: "juices",
        description:
          "Deep cellular alkalizer rich in bioavailable chlorophyll, organic potassium, and electrolytes.",
        image: "/image/drink-green-vitality.jpg",
        kcal: 85,
        protein: 3,
        carbs: 18,
        fats: 0,
        badge: "Deep Detox",
        prepTime: "7 Mins Prep",
        metaLabel: "Alkalizing",
        metaLabelClass: "",
        topChipText: "85 kcal",
        topChipClass:
          "bg-surface-container-lowest/90 backdrop-blur text-on-surface",
        topChipSide: "right",
        badgeIcon: "spa",
        badgeClass: "bg-primary/20 backdrop-blur text-primary",
        formulation:
          "Green apple, celery, cucumber, kale, lemon, fresh ginger.",
        layout: "grid",
        recipe: {
          name: "Green Vitality Cold-Pressed Detox",
          prepTime: "7 Mins",
          kcalText: "85 kcal",
          ingredients: [
            "1 crisp Granny Smith Apple",
            "4 stalks organic Celery",
            "1 whole English Cucumber",
            "2 cups Dino Kale leaves",
            "1/2 peeled Lemon",
            "1/2-inch fresh Ginger",
          ],
          method:
            "Feed kale leaves compressed between celery and cucumber stalks through cold press. Juicer handles ginger and lemon next. Pour over crystal clear ice cubes.",
        },
      },
    ],
  },
  {
    id: "smoothies",
    eyebrow: "Macro-Balanced & Dense",
    eyebrowIcon: "fitness_center",
    title: "Healthy Smoothies",
    subtitle:
      "Engineered with high protein ratios, essential medium-chain triglycerides, and sustained glycogen replenishment.",
    drinks: [
      {
        id: "smoothie-1",
        name: "Superfood Wild Berry Protein Smoothie",
        category: "smoothies",
        description:
          "Loaded with anthocyanins for deep microvascular repair and slow-burning plant amino acids.",
        image: "/image/drink-wild-berry-protein.jpg",
        kcal: 280,
        protein: 26,
        carbs: 32,
        fats: 8,
        badge: "Antioxidant Shield",
        prepTime: "5 Mins Prep",
        metaLabel: "280 kcal",
        metaLabelClass: "font-bold text-on-surface",
        topChipText: "26g Protein",
        topChipClass: "bg-inverse-surface text-on-primary",
        topChipSide: "right",
        badgeIcon: "shield",
        badgeClass: "bg-primary-container text-on-primary-container",
        formulation:
          "Wild blueberries, acai puree, almond milk, plant protein, chia seeds.",
        layout: "grid",
        recipe: {
          name: "Superfood Wild Berry Protein Smoothie",
          prepTime: "5 Mins",
          kcalText: "280 kcal | 26g Protein",
          ingredients: [
            "1 cup frozen Wild Blueberries",
            "1 pack unsweetened Acai Puree",
            "1 scoop Fermented Pea/Rice Protein",
            "250ml unsweetened Almond Milk",
            "1 tbsp activated Chia Seeds",
          ],
          method:
            "Combine almond milk, plant protein powder, acai puree, and frozen blueberries in a high-speed blender. Blend for 60 seconds until silky smooth. Top with whole chia seeds.",
        },
      },
      {
        id: "smoothie-2",
        name: "Creamy Tropical Mango Collagen Shake",
        category: "smoothies",
        description:
          "Features marine collagen peptides and Greek yogurt to support skin, tendon, and hair elasticity.",
        image: "/image/drink-mango-collagen.jpg",
        kcal: 310,
        protein: 24,
        carbs: 38,
        fats: 9,
        badge: "Glow & Joints",
        prepTime: "5 Mins Prep",
        metaLabel: "310 kcal",
        metaLabelClass: "font-bold text-on-surface",
        topChipText: "24g Protein",
        topChipClass: "bg-inverse-surface text-on-primary",
        topChipSide: "right",
        badgeIcon: "auto_awesome",
        badgeClass:
          "bg-tertiary-container/30 text-on-tertiary-container",
        formulation:
          "Ripe mango, Greek yogurt, coconut milk, marine collagen peptides, flaxseed.",
        layout: "grid",
        recipe: {
          name: "Creamy Tropical Mango Collagen Shake",
          prepTime: "5 Mins",
          kcalText: "310 kcal | 24g Protein",
          ingredients: [
            "1 ripe Alphonso Mango diced",
            "150g authentic 0% Greek Yogurt",
            "12g Hydrolyzed Marine Collagen",
            "100ml light Coconut Milk",
            "1 tbsp Golden Flaxseeds",
          ],
          method:
            "Blend mango chunks with cold Greek yogurt and coconut milk. Pulse in collagen peptides on low speed to maintain peptide integrity. Sprinkle ground flaxseeds on surface.",
        },
      },
      {
        id: "smoothie-3",
        name: "Spiced Cacao & Peanut Butter Fuel",
        category: "smoothies",
        description:
          "Unprocessed Peruvian raw cacao fused with natural single-ingredient peanut butter for sustained power.",
        image: "/image/drink-cacao-peanut-butter.jpg",
        kcal: 350,
        protein: 28,
        carbs: 40,
        fats: 12,
        badge: "Sustained Fuel",
        prepTime: "6 Mins Prep",
        metaLabel: "350 kcal",
        metaLabelClass: "font-bold text-on-surface",
        topChipText: "28g Protein",
        topChipClass: "bg-inverse-surface text-on-primary",
        topChipSide: "right",
        badgeIcon: "speed",
        badgeClass: "bg-surface-container-high text-on-surface",
        formulation:
          "Raw Peruvian cacao, natural peanut butter, frozen banana, oats, pea protein.",
        layout: "grid",
        recipe: {
          name: "Spiced Cacao & Peanut Butter Fuel",
          prepTime: "6 Mins",
          kcalText: "350 kcal | 28g Protein",
          ingredients: [
            "2 tbsp raw Peruvian Cacao Powder",
            "1.5 tbsp pure Peanut Butter",
            "1 frozen Banana",
            "30g Rolled Oats",
            "1 scoop Plant Protein",
            "250ml Oat Milk",
          ],
          method:
            "Grind oats into a fine flour in the blender cup first. Add banana, raw cacao, peanut butter, oat milk, and protein powder. Blend until thick and velvety like a dessert shake.",
        },
      },
    ],
  },
  {
    id: "infused-waters",
    eyebrow: "Zero Sugar Electrolytes",
    eyebrowIcon: "water",
    title: "Fruit-Infused Waters",
    subtitle:
      "Passive cold extraction draws natural minerals, aromatic oils, and trace botanicals without calories or sucrose.",
    drinks: [
      {
        id: "water-1",
        name: "Cucumber Lime & Fresh Mint Quencher",
        category: "infused-waters",
        description:
          "Ultra-hydrating and cellular cooling. Ideal for all-day desk hydration and metabolic replenishment.",
        image: "/image/drink-cucumber-lime-mint.jpg",
        kcal: 12,
        protein: 0,
        carbs: 3,
        fats: 0,
        badge: "Cooling Hydration",
        prepTime: "3 Mins Prep",
        metaLabel: "Zero Sugar",
        metaLabelClass: "",
        topChipText: "12 kcal",
        topChipClass:
          "bg-surface-container-lowest/90 backdrop-blur text-on-surface",
        topChipSide: "right",
        badgeIcon: "ac_unit",
        badgeClass: "bg-primary/20 backdrop-blur text-primary",
        formulation:
          "Cucumber ribbons, key lime slices, spearmint leaves, filtered spring water.",
        layout: "grid",
        recipe: {
          name: "Cucumber Lime & Fresh Mint Quencher",
          prepTime: "3 Mins Prep + 2hr Chill",
          kcalText: "12 kcal",
          ingredients: [
            "1 Persian Cucumber shaved into ribbons",
            "2 Key Limes sliced paper thin",
            "10 fresh Spearmint leaves smacked gently",
            "1 Litre cold natural Artesian Spring Water",
          ],
          method:
            "Use a mandoline to shave cucumber ribbons. Lightly clap mint leaves between palms to wake aromatic oils. Place ingredients in glass infusion jug and refrigerate 2 hours.",
        },
      },
      {
        id: "water-2",
        name: "Strawberry Basil & Himalayan Salt Hydrator",
        category: "infused-waters",
        description:
          "Micro-dose of 84 trace minerals from pink salt to prevent cellular dehydration and cramping during workouts.",
        image: "/image/drink-strawberry-basil.jpg",
        kcal: 18,
        protein: 1,
        carbs: 4,
        fats: 0,
        badge: "Electrolyte Salt",
        prepTime: "4 Mins Prep",
        metaLabel: "Sparkling Base",
        metaLabelClass: "",
        topChipText: "18 kcal",
        topChipClass:
          "bg-surface-container-lowest/90 backdrop-blur text-on-surface",
        topChipSide: "right",
        badgeIcon: "favorite",
        badgeClass: "bg-error-container text-on-error-container",
        formulation:
          "Ripe strawberries, sweet basil, pinch mineral salt, sparkling spring water.",
        layout: "grid",
        recipe: {
          name: "Strawberry Basil & Himalayan Salt Hydrator",
          prepTime: "4 Mins",
          kcalText: "18 kcal",
          ingredients: [
            "6 ripe Strawberries sliced lengthwise",
            "4 large Italian Sweet Basil leaves",
            "1/8 tsp Pink Himalayan Mineral Salt",
            "750ml Sparkling Spring Water",
          ],
          method:
            "Gently muddle strawberries with basil and salt in the bottom of a wide glass carafe. Top with chilled sparkling spring water and allow to bloom for 15 minutes before sipping.",
        },
      },
      {
        id: "water-3",
        name: "Watermelon Rosemary Cold Infusion",
        category: "infused-waters",
        description:
          "Naturally rich in L-citrulline for cardiovascular flow and blood pressure regulation.",
        image: "/image/drink-watermelon-rosemary.jpg",
        kcal: 25,
        protein: 1,
        carbs: 6,
        fats: 0,
        badge: "Nitric Oxide Flow",
        prepTime: "5 Mins Prep",
        metaLabel: "L-Citrulline",
        metaLabelClass: "",
        topChipText: "25 kcal",
        topChipClass:
          "bg-surface-container-lowest/90 backdrop-blur text-on-surface",
        topChipSide: "right",
        badgeIcon: "sync_alt",
        badgeClass: "bg-primary/20 backdrop-blur text-primary",
        formulation:
          "Fresh watermelon cubes, rosemary sprig, lime juice, filtered ice water.",
        layout: "grid",
        recipe: {
          name: "Watermelon Rosemary Cold Infusion",
          prepTime: "5 Mins",
          kcalText: "25 kcal",
          ingredients: [
            "1.5 cups seedless Watermelon cubes",
            "1 fresh organic Rosemary sprig",
            "Fresh lime juice from 1 lime",
            "800ml filtered ice water",
          ],
          method:
            "Lightly press watermelon to release sweet juices into pitcher without pulping. Roll rosemary sprig between palms to release carnosic acid oils. Stir in lime and ice water.",
        },
      },
    ],
  },
  {
    id: "tonics",
    eyebrow: "Microbial & Adaptogenic",
    eyebrowIcon: "science",
    title: "Homemade Refreshing Tonics & Teas",
    subtitle:
      "Formulated with natural prebiotics, organic fermented kefir cultures, and cardiovascular-enhancing botanicals.",
    drinks: [
      {
        id: "tonic-1",
        name: "Sparkling Hibiscus Rosehip Iced Tea",
        category: "tonics",
        description:
          "Clinically recognized for supporting arterial relaxation and healthy blood pressure while providing bioavailable Vitamin C.",
        image: "/image/drink-hibiscus-rosehip-tea.jpg",
        kcal: 15,
        protein: 0,
        carbs: 3,
        fats: 0,
        badge: "",
        prepTime: "5 Mins Prep",
        metaLabel: "Herbal Elixir",
        metaLabelClass: "text-primary font-bold",
        topChipText: "15 kcal",
        topChipClass:
          "bg-surface-container-lowest/90 backdrop-blur text-on-surface",
        topChipSide: "left",
        badgeIcon: "",
        badgeClass: "",
        formulation:
          "Brewed organic hibiscus flowers, rosehips, fresh mint, splash of sparkling water.",
        layout: "row",
        recipe: {
          name: "Sparkling Hibiscus Rosehip Iced Tea",
          prepTime: "5 Mins Brew + Chill",
          kcalText: "15 kcal",
          ingredients: [
            "2 tbsp organic dried Hibiscus calyces",
            "1 tbsp crushed wild Rosehips",
            "4 Fresh Spearmint sprigs",
            "150ml Sparkling mineral water",
            "Ice blocks",
          ],
          method:
            "Steep hibiscus and rosehips in 300ml 90°C water for 8 minutes. Strain and chill rapidly. Pour over ice, garnish with spearmint, and top with chilled sparkling water for a fizzy tart bite.",
        },
      },
      {
        id: "tonic-2",
        name: "Ginger Turmeric Fermented Kefir Spritzer",
        category: "tonics",
        description:
          "Delivers billions of active beneficial bacteria colonies to restore the gut lining and boost micronutrient absorption.",
        image: "/image/drink-ginger-turmeric-kefir.jpg",
        kcal: 40,
        protein: 2,
        carbs: 8,
        fats: 0,
        badge: "",
        prepTime: "4 Mins Prep",
        metaLabel: "Probiotic Live Cultures",
        metaLabelClass: "text-tertiary font-bold",
        topChipText: "40 kcal",
        topChipClass:
          "bg-surface-container-lowest/90 backdrop-blur text-on-surface",
        topChipSide: "left",
        badgeIcon: "",
        badgeClass: "",
        formulation:
          "Water kefir base, cold-pressed ginger, turmeric, lemon, raw honey drop.",
        layout: "row",
        recipe: {
          name: "Ginger Turmeric Fermented Kefir Spritzer",
          prepTime: "4 Mins",
          kcalText: "40 kcal",
          ingredients: [
            "200ml live unflavored Water Kefir",
            "1 tbsp cold-pressed fresh Ginger juice",
            "1/2 tsp fresh Turmeric juice",
            "Juice of 1/2 Lemon",
            "1/2 tsp raw unheated wildflower Honey",
          ],
          method:
            "Stir raw honey into lemon juice and pressed root juices until dissolved. Gently combine with fermented water kefir to preserve carbonation and live symbiotic probiotic colonies.",
        },
      },
    ],
  },
];

const protocols: ProtocolDetail[] = [
  {
    id: "shelf-life",
    icon: "hourglass_top",
    title: "Shelf-Life Strict Windows",
    description:
      "Cold-pressed raw juices must be consumed within 48 hours to protect ascorbic acid and bromelain from oxidative degradation. Infused waters peak between 12 and 24 hours.",
    note: "Keep chilled under 4°C",
  },
  {
    id: "amber-glass",
    icon: "wine_bar",
    title: "Amber Glass vs. Polymers",
    description:
      "Always store acidic citrus and turmeric juices in borosilicate glass or dark amber containers. Plastic leaching occurs rapidly when exposed to organic citrus terpene oils.",
    note: "Zero Microplastic Risk",
  },
  {
    id: "low-rpm",
    icon: "rotate_right",
    title: "Low RPM Mastication",
    description:
      "Centrifugal juicers spin at 12,000 RPM generating thermal enzyme destruction. Use slow single-auger presses operating at 40-60 RPM to preserve 98% of micronutrient density.",
    note: "Enzymatic Retention",
  },
];

export function getCategories(): Promise<DrinkCategory[]> {
  return mockRequest(categories);
}

export function getFeaturedDrink(): Promise<FeaturedDrinkDetail> {
  return mockRequest(featuredDrink);
}

export function getDrinkSections(): Promise<DrinkSectionDetail[]> {
  return mockRequest(drinkSections);
}

export function getProtocols(): Promise<ProtocolDetail[]> {
  return mockRequest(protocols);
}
