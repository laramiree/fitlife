import { mockRequest } from "./mockClient";
import { GuidePhoto, Pillar, PlateSegment, TimingPhase } from "../types";

const plateSegments: PlateSegment[] = [
  {
    id: "veggies",
    percent: 50,
    title: "50% Veggies & Low-Sugar Fruit",
    tag: "Volume & Fiber",
    description:
      "Cruciferous vegetables (broccoli, cabbage), dark leafy greens (spinach, arugula), and polyphenols from berries. High hydration, micronutrient abundance, minimal insulin demand.",
    color: "#22c55e",
    legendClass: "bg-primary-container",
  },
  {
    id: "protein",
    percent: 25,
    title: "25% Clean Protein Core",
    tag: "Repair Engine",
    description:
      "Wild salmon, free-range chicken breast, grass-fed whey, lentils, and sprouted organic tofu. Stimulates MPS (Muscle Protein Synthesis) via high leucine concentration.",
    color: "#213145",
    legendClass: "bg-inverse-surface",
  },
  {
    id: "carbs",
    percent: 25,
    title: "25% Complex Carbohydrates",
    tag: "Glycogen Reserve",
    description:
      "Sweet potato, quinoa, black rice, and steel-cut oats. Low-glycemic starch clusters that provide gradual cellular energy without systemic glucose spikes.",
    color: "#2eb7f2",
    legendClass: "bg-tertiary-container",
  },
];

const pillars: Pillar[] = [
  {
    id: "pillar-proteins",
    order: 1,
    icon: "fitness_center",
    iconClass: "bg-primary-container/20 text-primary-container",
    title: "Proteins",
    subtitle: "The Body's Building Blocks",
    subtitleClass: "text-primary",
    description:
      "Supplies 9 essential amino acids to drive muscle protein synthesis (MPS), manufacture digestive enzymes, support immune antibodies, and signal high peptide satiety (PYY & GLP-1).",
    metricLabel: "Recommended Active Intake",
    metricValue: "1.6 – 2.2g",
    metricNote: "per kg bodyweight",
    sourcesLabel: "Top Biological Sources:",
    sources:
      "Wild salmon, free-range eggs, pasture chicken breast, Greek yogurt, lentils, sprouted organic tofu.",
  },
  {
    id: "pillar-carbs",
    order: 2,
    icon: "bolt",
    iconClass: "bg-tertiary-container/20 text-tertiary",
    title: "Carbohydrates",
    subtitle: "The Energy Dynamo",
    subtitleClass: "text-tertiary",
    description:
      "Complex starches break down into steady glucose streams to restore intramuscular glycogen, fuel high-output anaerobic thresholds, and sustain cognitive focus without crashing.",
    metricLabel: "Recommended Active Intake",
    metricValue: "40% – 50%",
    metricNote: "daily caloric budget",
    sourcesLabel: "Top Nutrient-Dense Sources:",
    sources:
      "Steel-cut oats, organic quinoa, purple sweet potatoes, wild heirloom rice, fresh wild blueberries.",
  },
  {
    id: "pillar-fats",
    order: 3,
    icon: "favorite",
    iconClass: "bg-secondary-container/50 text-inverse-surface",
    title: "Healthy Fats",
    subtitle: "Hormone & Cellular Health",
    subtitleClass: "text-on-surface-variant",
    description:
      "Lipids form lipid bilayer cell membranes, synthesize steroid hormones (testosterone & estrogen), and facilitate uptake of fat-soluble vitamins (A, D, E, K).",
    metricLabel: "Recommended Active Intake",
    metricValue: "25% – 30%",
    metricNote: "daily caloric budget",
    sourcesLabel: "Top Monounsaturated & Omega-3s:",
    sources:
      "Cold-pressed extra virgin olive oil, Hass avocados, raw walnuts, chia seeds, Atlantic sardines.",
  },
  {
    id: "pillar-fiber",
    order: 4,
    icon: "shield",
    iconClass: "bg-primary-container/20 text-primary-container",
    title: "Dietary Fiber",
    subtitle: "Microbiome & Metabolic Defense",
    subtitleClass: "text-primary",
    description:
      "Prebiotic soluble and insoluble fibers ferment into short-chain fatty acids (butyrate, propionate), reinforcing the gut mucosal barrier and dampening postprandial glucose surges.",
    metricLabel: "Daily Targeted Threshold",
    metricValue: "30g – 38g",
    metricNote: "total dietary fiber",
    sourcesLabel: "High-Fermentable Yield:",
    sources:
      "Black beans, chia seeds, raspberries, steamed Brussels sprouts, freshly ground flaxseeds.",
  },
  {
    id: "pillar-micros",
    order: 5,
    icon: "auto_awesome",
    iconClass: "bg-tertiary-container/20 text-tertiary",
    title: "Vitamins & Minerals",
    subtitle: "Essential Micronutrients",
    subtitleClass: "text-tertiary",
    description:
      "Non-caloric cofactors essential for ATP energy production, neurotransmitter balance, immune phagocytosis, and bone mineral density (D3, K2, Magnesium, Zinc, B-Complex).",
    metricLabel: "Golden Clinical Rule",
    metricValue: "5 Plant Colors",
    metricNote: "consumed per day",
    sourcesLabel: "Micronutrient Powerhouses:",
    sources:
      "Dark leafy greens (Magnesium), pumpkin seeds (Zinc), shellfish (B12 & Iron), citrus (Vitamin C).",
  },
  {
    id: "pillar-hydration",
    order: 6,
    icon: "water",
    iconClass: "bg-surface-container-high/50 text-primary",
    title: "Hydration & Salts",
    subtitle: "Metabolic Fluid Dynamics",
    subtitleClass: "text-primary",
    description:
      "Maintains plasma volume, lubricates joint cartilage, drives waste filtration via kidneys, and regulates sodium-potassium pumps across muscular membranes.",
    metricLabel: "Fluid Consumption Rule",
    metricValue: "35ml / kg",
    metricNote: "+ 500ml per training hour",
    sourcesLabel: "Electrolyte Essentials:",
    sources:
      "High-potassium coconut water, unrefined sea salt pinch, magnesium glycinate, lemon electrolyte water.",
  },
];

const timingPhases: TimingPhase[] = [
  {
    id: "phase-morning",
    order: 1,
    window: "07:00 – 09:00 AM",
    title: "Morning Prime",
    focus: "Hydration & Fast Protein",
    focusClass: "text-primary",
    description:
      "Drink 500ml water with a pinch of sea salt. Consume 30g+ of protein to halt overnight muscle catabolism and stabilize dopamine levels.",
    example: "Eggs + Avocado + Green Tea",
  },
  {
    id: "phase-midday",
    order: 2,
    window: "12:30 – 02:00 PM",
    title: "Midday Fuel",
    focus: "Sustained Carbohydrates",
    focusClass: "text-tertiary",
    description:
      "Balanced 50/25/25 plate. Integrate dense fibrous vegetables and low-GI complex grains to eliminate afternoon cognitive slump.",
    example: "Quinoa Bowl + Wild Salmon",
  },
  {
    id: "phase-periworkout",
    order: 3,
    window: "Peri-Workout",
    title: "Anabolic Window",
    focus: "Pre/Post Workout Nutrients",
    focusClass: "text-primary",
    description:
      "Fast-digesting carbs 45m before exertion. 25-40g leucine-rich protein within 90 minutes post-session to initiate tissue supercompensation.",
    example: "Whey Isolate + Banana",
  },
  {
    id: "phase-evening",
    order: 4,
    window: "06:30 – 08:30 PM",
    title: "Glycemic Calm",
    focus: "Magnesium & Slow Digestion",
    focusClass: "text-secondary",
    description:
      "Lean protein paired with fiber-heavy vegetables and healthy fats. Avoid refined sugar to optimize nocturnal human growth hormone (HGH).",
    example: "Steamed Greens + Turkey Breast",
  },
];

const guidePhotos: GuidePhoto[] = [
  {
    id: "photo-whole-food",
    caption: "Micro-Nutrient Rich Wholeness",
    image: "/image/nutrition-1.jpg",
  },
  {
    id: "photo-satiety",
    caption: "Sustained Cellular Satiety",
    image: "/image/nutrition-2.jpg",
  },
  {
    id: "photo-hydration",
    caption: "Osmotic Cellular Hydration",
    image: "/image/nutrition-3.jpg",
  },
];

export function getPlateSegments(): Promise<PlateSegment[]> {
  return mockRequest(plateSegments);
}

export function getPillars(): Promise<Pillar[]> {
  return mockRequest(pillars);
}

export function getTimingPhases(): Promise<TimingPhase[]> {
  return mockRequest(timingPhases);
}

export function getGuidePhotos(): Promise<GuidePhoto[]> {
  return mockRequest(guidePhotos);
}
