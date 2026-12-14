import {
  GroceryItem,
  Meal,
  MealSlotRow,
  PlannerDay,
  WeekSummary,
} from "../types";
import { mockRequest } from "./mockClient";

type MealTemplate = {
  kcal: number;
  protein: number;
  carbs: number;
  fats: number;
  prepMinutes: number;
  tags: string[];
  image: string;
};

const mealLibrary: { [name: string]: MealTemplate } = {
  "Chia Pudding": {
    kcal: 320,
    protein: 24,
    carbs: 32,
    fats: 12,
    prepMinutes: 10,
    tags: ["High Protein", "Gluten-Free"],
    image: "/image/meal-chia-pudding.jpg",
  },
  "Egg Whites & Rye": {
    kcal: 300,
    protein: 26,
    carbs: 30,
    fats: 8,
    prepMinutes: 12,
    tags: ["Lean Protein", "Whole Grain"],
    image: "/image/meal-egg-whites-rye.jpg",
  },
  "Greek Parfait": {
    kcal: 340,
    protein: 22,
    carbs: 36,
    fats: 10,
    prepMinutes: 8,
    tags: ["Probiotic", "Calcium"],
    image: "/image/meal-greek-parfait.jpg",
  },
  "Avocado Toast": {
    kcal: 360,
    protein: 14,
    carbs: 34,
    fats: 19,
    prepMinutes: 10,
    tags: ["Healthy Fats", "Fibre"],
    image: "/image/meal-avocado-toast.jpg",
  },
  "Protein Waffles": {
    kcal: 390,
    protein: 28,
    carbs: 42,
    fats: 11,
    prepMinutes: 15,
    tags: ["High Protein", "Pre-Workout"],
    image: "/image/meal-protein-waffles.jpg",
  },
  "Veggie Frittata": {
    kcal: 330,
    protein: 25,
    carbs: 18,
    fats: 17,
    prepMinutes: 20,
    tags: ["Low Carb", "Micronutrients"],
    image: "/image/meal-veggie-frittata.jpg",
  },
  "Salmon Quinoa": {
    kcal: 520,
    protein: 42,
    carbs: 38,
    fats: 18,
    prepMinutes: 25,
    tags: ["High Protein", "Omega-3"],
    image: "/image/meal-salmon-quinoa.jpg",
  },
  "Turkey Wrap": {
    kcal: 470,
    protein: 38,
    carbs: 40,
    fats: 14,
    prepMinutes: 12,
    tags: ["Lean Protein", "Fibre"],
    image: "/image/meal-turkey-wrap.jpg",
  },
  "Steak & Sweet Potato": {
    kcal: 610,
    protein: 45,
    carbs: 44,
    fats: 24,
    prepMinutes: 30,
    tags: ["Iron Rich", "Glycogen"],
    image: "/image/meal-steak-sweet-potato.jpg",
  },
  "Tuna Nicoise": {
    kcal: 480,
    protein: 40,
    carbs: 26,
    fats: 22,
    prepMinutes: 18,
    tags: ["Omega-3", "Low Carb"],
    image: "/image/meal-tuna-nicoise.jpg",
  },
  "Chicken Rice Bowl": {
    kcal: 550,
    protein: 44,
    carbs: 52,
    fats: 14,
    prepMinutes: 22,
    tags: ["High Protein", "Post-Workout"],
    image: "/image/meal-chicken-rice-bowl.jpg",
  },
  "Lentil Herb Bowl": {
    kcal: 430,
    protein: 26,
    carbs: 54,
    fats: 10,
    prepMinutes: 20,
    tags: ["Plant Protein", "Fibre"],
    image: "/image/meal-lentil-herb-bowl.jpg",
  },
  "Seared Cod": {
    kcal: 440,
    protein: 46,
    carbs: 8,
    fats: 16,
    prepMinutes: 20,
    tags: ["Keto Friendly", "Low Carb"],
    image: "/image/meal-seared-cod.jpg",
  },
  "Grilled Chicken & Asp": {
    kcal: 460,
    protein: 48,
    carbs: 14,
    fats: 18,
    prepMinutes: 24,
    tags: ["Lean Protein", "Low Carb"],
    image: "/image/meal-grilled-chicken-asparagus.jpg",
  },
  "Tofu Stir Fry": {
    kcal: 420,
    protein: 30,
    carbs: 34,
    fats: 18,
    prepMinutes: 18,
    tags: ["Plant Protein", "Vegan"],
    image: "/image/meal-tofu-stir-fry.jpg",
  },
  "Bison Patty Bowl": {
    kcal: 580,
    protein: 48,
    carbs: 36,
    fats: 26,
    prepMinutes: 25,
    tags: ["Iron Rich", "High Protein"],
    image: "/image/meal-bison-patty-bowl.jpg",
  },
  "Turkey Meatballs": {
    kcal: 500,
    protein: 44,
    carbs: 30,
    fats: 20,
    prepMinutes: 28,
    tags: ["Lean Protein", "Meal Prep"],
    image: "/image/meal-turkey-meatballs.jpg",
  },
  "Halibut Skillet": {
    kcal: 450,
    protein: 45,
    carbs: 12,
    fats: 20,
    prepMinutes: 22,
    tags: ["Omega-3", "Low Carb"],
    image: "/image/meal-halibut-skillet.jpg",
  },
  "Matcha Frappé": {
    kcal: 210,
    protein: 20,
    carbs: 12,
    fats: 6,
    prepMinutes: 5,
    tags: ["Recovery", "Antioxidant"],
    image: "/image/meal-matcha-frappe.jpg",
  },
  "Almonds & Whey": {
    kcal: 260,
    protein: 24,
    carbs: 10,
    fats: 14,
    prepMinutes: 2,
    tags: ["Healthy Fats", "Recovery"],
    image: "/image/meal-almonds-whey.jpg",
  },
  "Peanut Butter Bar": {
    kcal: 240,
    protein: 18,
    carbs: 22,
    fats: 11,
    prepMinutes: 3,
    tags: ["Energy", "Fibre"],
    image: "/image/meal-peanut-butter-bar.jpg",
  },
  "Rice Cake & Honey": {
    kcal: 180,
    protein: 6,
    carbs: 34,
    fats: 3,
    prepMinutes: 2,
    tags: ["Quick Carbs", "Pre-Workout"],
    image: "/image/meal-rice-cake-honey.jpg",
  },
  "Electrolyte Crunch": {
    kcal: 170,
    protein: 8,
    carbs: 18,
    fats: 7,
    prepMinutes: 4,
    tags: ["Hydration", "Minerals"],
    image: "/image/meal-electrolyte-crunch.jpg",
  },
  "Casein Mousse": {
    kcal: 220,
    protein: 26,
    carbs: 8,
    fats: 9,
    prepMinutes: 6,
    tags: ["Slow Protein", "Night Recovery"],
    image: "/image/meal-casein-mousse.jpg",
  },
};

const mealSlots = [
  { id: "breakfast", slot: "Meal 1 · Breakfast", time: "8:00 AM" },
  { id: "lunch", slot: "Meal 2 · Lunch", time: "12:30 PM" },
  { id: "dinner", slot: "Meal 3 · Evening Dinner", time: "7:00 PM" },
  { id: "snack", slot: "Meal 4 · Post-Workout Snack", time: "4:00 PM" },
];

export const TOTAL_MEAL_SLOTS = mealSlots.length;

const weeklyMenu: string[][] = [
  ["Chia Pudding", "Salmon Quinoa", "Seared Cod", "Matcha Frappé"],
  ["Egg Whites & Rye", "Turkey Wrap", "Grilled Chicken & Asp", "Almonds & Whey"],
  ["Chia Pudding", "Salmon Quinoa", "Seared Cod", "Matcha Frappé"],
  ["Greek Parfait", "Steak & Sweet Potato", "Tofu Stir Fry", "Peanut Butter Bar"],
  ["Avocado Toast", "Tuna Nicoise", "Bison Patty Bowl", "Rice Cake & Honey"],
  ["Protein Waffles", "Chicken Rice Bowl", "Turkey Meatballs", "Electrolyte Crunch"],
  ["Veggie Frittata", "Lentil Herb Bowl", "Halibut Skillet", "Casein Mousse"],
];

const dayStats = [
  { kcal: 2080, protein: 162, completed: true },
  { kcal: 2110, protein: 158, completed: true },
  { kcal: 2050, protein: 165, completed: true },
  { kcal: 2140, protein: 155, completed: true },
  { kcal: 2090, protein: 160, completed: true },
  { kcal: 2200, protein: 150, completed: false },
  { kcal: 1980, protein: 148, completed: false },
];

const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const WEEK_START = new Date(2025, 9, 20);

function buildWeekDates(weekOffset: number): Date[] {
  const dates: Date[] = [];

  for (let index = 0; index < 7; index = index + 1) {
    const date = new Date(WEEK_START);
    date.setDate(WEEK_START.getDate() + weekOffset * 7 + index);
    dates.push(date);
  }

  return dates;
}

const MONTH_LABELS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatShortDate(date: Date): string {
  return `${MONTH_LABELS[date.getMonth()]} ${date.getDate()}`;
}

function formatWeekRange(weekOffset: number): string {
  const dates = buildWeekDates(weekOffset);
  return `${formatShortDate(dates[0])} - ${formatShortDate(dates[6])}, ${dates[6].getFullYear()}`;
}

function createMeal(dayIndex: number, slotIndex: number, dishName: string): Meal {
  const dish = mealLibrary[dishName];
  const slot = mealSlots[slotIndex];

  return {
    id: `day-${dayIndex}-${slot.id}`,
    slot: slot.slot,
    name: dishName,
    time: slot.time,
    prepMinutes: dish.prepMinutes,
    kcal: dish.kcal,
    protein: dish.protein,
    carbs: dish.carbs,
    fats: dish.fats,
    tags: dish.tags,
    image: dish.image,
    logged: slotIndex < 2,
  };
}

export function getWeekSummary(weekOffset: number): Promise<WeekSummary> {
  return mockRequest<WeekSummary>({
    range: formatWeekRange(weekOffset),
    matchedPercent: 99,
    budgetOffset: -20,
    targets: [
      { id: "kcal", label: "kcal", current: 2080, target: 2100, unit: "kcal" },
      { id: "protein", label: "P", current: 162, target: 160, unit: "g" },
      { id: "carbs", label: "C", current: 196, target: 200, unit: "g" },
      { id: "fats", label: "F", current: 62, target: 65, unit: "g" },
    ],
    macroSplit: [
      { id: "protein", label: "Protein", percent: 38, colorClass: "bg-primary-container" },
      { id: "carbs", label: "Carbs", percent: 44, colorClass: "bg-tertiary-container" },
      { id: "fats", label: "Fats", percent: 17, colorClass: "bg-secondary" },
    ],
  });
}

export function getPlannerDays(weekOffset: number): Promise<PlannerDay[]> {
  const dates = buildWeekDates(weekOffset);

  return mockRequest<PlannerDay[]>(
    dayNames.map((label, index) => ({
      id: `day-${index}`,
      label,
      date: formatShortDate(dates[index]),
      kcal: dayStats[index].kcal,
      protein: dayStats[index].protein,
      completed: dayStats[index].completed,
    }))
  );
}

export function getMealsForDay(dayIndex: number): Promise<Meal[]> {
  const dishes = weeklyMenu[dayIndex] ?? weeklyMenu[0];

  return mockRequest<Meal[]>(
    dishes.map((dishName, slotIndex) => createMeal(dayIndex, slotIndex, dishName))
  );
}

export function getGroceryList(): Promise<GroceryItem[]> {
  return mockRequest<GroceryItem[]>([
    { id: "g1", name: "Wild Alaskan Salmon", amount: "12 oz" },
    { id: "g2", name: "Organic Black Chia Seeds", amount: "150 g" },
    { id: "g3", name: "Fresh Atlantic Cod", amount: "14 oz" },
    { id: "g4", name: "Tri-Color Organic Quinoa", amount: "1 Cup" },
    { id: "g5", name: "Unsweetened Almond Milk", amount: "1 Liter" },
    { id: "g6", name: "Authentic Greek Feta", amount: "75 g" },
    { id: "g7", name: "Ceremonial Matcha Powder", amount: "30 g" },
    { id: "g8", name: "Fresh Green Asparagus", amount: "1 Bunch" },
    { id: "g9", name: "Whey / Plant Isolate Vanilla", amount: "2 Scoops" },
    { id: "g10", name: "Organic Fresh Raspberries", amount: "1 Punnet" },
  ]);
}

export function getWeeklyPlan(): Promise<MealSlotRow[]> {
  const slotMeta = [
    { id: "breakfast", slot: "B-Fast", colorClass: "bg-primary", borderClass: "border-primary-container" },
    { id: "lunch", slot: "Lunch", colorClass: "bg-tertiary-container", borderClass: "border-tertiary-container" },
    { id: "dinner", slot: "Dinner", colorClass: "bg-secondary", borderClass: "border-primary" },
    { id: "snack", slot: "Snack", colorClass: "bg-primary-fixed-dim", borderClass: "border-primary-container" },
  ];

  return mockRequest<MealSlotRow[]>(
    slotMeta.map((meta, slotIndex) => ({
      ...meta,
      meals: weeklyMenu.map((day) => day[slotIndex]),
    }))
  );
}

export function generateSmartPlan(): Promise<{ message: string }> {
  return mockRequest({ message: "Plan Synchronized!" }, 900);
}

export function getExtraSnack(): Promise<Meal> {
  return mockRequest<Meal>(
    {
      id: `extra-${Date.now()}`,
      slot: "Extra · Supplement",
      name: "Electrolyte & Amino Blend",
      time: "5:30 PM",
      prepMinutes: 3,
      kcal: 90,
      protein: 12,
      carbs: 6,
      fats: 6,
      tags: ["Hydration", "Recovery"],
      image: "/image/meal-electrolyte-amino.jpg",
      logged: false,
    },
    400
  );
}
