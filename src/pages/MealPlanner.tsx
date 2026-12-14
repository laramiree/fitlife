import { useState } from "react";

import {
  useDayMeals,
  useGroceryList,
  usePlannerDays,
  useWeekSummary,
  useWeeklyPlan,
} from "../hooks/useMealPlannerData";
import { getExtraSnack, TOTAL_MEAL_SLOTS } from "../services/mealPlannerService";
import { Meal, PlannerDay } from "../types";
import Icon from "../components/ui/Icon";
import PlannerHeader from "../components/meal-planner/PlannerHeader";
import PlannerToolbar from "../components/meal-planner/PlannerToolbar";
import DayTabs from "../components/meal-planner/DayTabs";
import MealCard from "../components/meal-planner/MealCard";
import AddMealSlot from "../components/meal-planner/AddMealSlot";
import GroceryChecklist from "../components/meal-planner/GroceryChecklist";
import WeeklyMasterplan from "../components/meal-planner/WeeklyMasterplan";

type ErrorBlockProps = {
  message: string;
};

function ErrorBlock({ message }: ErrorBlockProps) {
  return (
    <div className="rounded-lg bg-error-container text-on-error-container p-space-lg flex items-center gap-space-sm">
      <Icon name="error" className="text-[20px]" />
      <span className="text-body-md">{message}</span>
    </div>
  );
}

function MealSkeleton() {
  return (
    <div className="bg-surface-container-lowest rounded-lg p-space-md md:p-space-lg shadow-card flex flex-col md:flex-row gap-space-md items-center">
      <div className="w-full md:w-48 h-40 md:h-44 rounded-lg bg-surface-container animate-pulse flex-shrink-0" />
      <div className="flex flex-col gap-space-md flex-grow w-full">
        <div className="h-4 w-40 rounded-full bg-surface-container animate-pulse" />
        <div className="h-6 w-2/3 rounded-full bg-surface-container animate-pulse" />
        <div className="h-6 w-full rounded-full bg-surface-container animate-pulse" />
        <div className="h-8 w-1/2 rounded-full bg-surface-container animate-pulse" />
      </div>
    </div>
  );
}

function toColumnHeading(day: PlannerDay): string {
  const dayNumber = day.date.split(" ")[1] ?? "";
  return `${day.label.slice(0, 3)} ${dayNumber}`.trim();
}

function MealPlanner() {
  const [weekOffset, setWeekOffset] = useState(0);
  const [selectedDay, setSelectedDay] = useState(0);
  const [toggledIds, setToggledIds] = useState<string[]>([]);
  const [checkedGrocery, setCheckedGrocery] = useState<string[]>([]);
  const [groceryToken, setGroceryToken] = useState(0);
  const [extraMeals, setExtraMeals] = useState<Meal[]>([]);

  const summaryQuery = useWeekSummary(weekOffset);
  const daysQuery = usePlannerDays(weekOffset);
  const mealsQuery = useDayMeals(selectedDay);
  const groceryQuery = useGroceryList(groceryToken);
  const planQuery = useWeeklyPlan();

  const days = daysQuery.data ?? [];
  const groceryItems = groceryQuery.data ?? [];
  const meals = [...(mealsQuery.data ?? []), ...extraMeals];
  const activeDayLabel = days[selectedDay]?.label ?? "Day";
  const dayHeadings = days.map(toColumnHeading);

  function handleSelectDay(index: number) {
    setSelectedDay(index);
    setExtraMeals([]);
  }

  function handleToggleLogged(meal: Meal) {
    setToggledIds((previous) =>
      previous.includes(meal.id)
        ? previous.filter((id) => id !== meal.id)
        : [...previous, meal.id]
    );
  }

  function isMealLogged(meal: Meal) {
    return toggledIds.includes(meal.id) ? !meal.logged : meal.logged;
  }

  function handleToggleGrocery(id: string) {
    setCheckedGrocery((previous) =>
      previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id]
    );
  }

  function handleSelectAllGrocery() {
    setCheckedGrocery((previous) =>
      previous.length === groceryItems.length ? [] : groceryItems.map((item) => item.id)
    );
  }

  function handleGenerateGrocery() {
    setCheckedGrocery([]);
    setGroceryToken((token) => token + 1);
  }

  function handleClearWeek() {
    setToggledIds([]);
    setCheckedGrocery([]);
    setExtraMeals([]);
    setSelectedDay(0);
  }

  async function handleAddMeal() {
    const snack = await getExtraSnack();
    setExtraMeals((previous) => [...previous, snack]);
  }

  return (
    <div className="w-full max-w-[1280px] mx-auto px-gutter-sm md:px-gutter lg:px-gutter-lg py-space-xl flex flex-col gap-space-xl">
      {summaryQuery.error && <ErrorBlock message={summaryQuery.error} />}

      {summaryQuery.loading && (
        <div className="h-64 rounded-lg bg-surface-container-lowest shadow-card animate-pulse" />
      )}

      {summaryQuery.data && (
        <PlannerHeader
          range={summaryQuery.data.range}
          onPreviousWeek={() => setWeekOffset((offset) => offset - 1)}
          onNextWeek={() => setWeekOffset((offset) => offset + 1)}
        >
          <PlannerToolbar
            summary={summaryQuery.data}
            onGenerateGrocery={handleGenerateGrocery}
            onClearWeek={handleClearWeek}
          />
        </PlannerHeader>
      )}

      {daysQuery.error && <ErrorBlock message={daysQuery.error} />}

      {daysQuery.loading && (
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-space-sm">
          {[0, 1, 2, 3, 4, 5, 6].map((index) => (
            <div
              key={index}
              className="h-32 rounded-lg bg-surface-container-lowest shadow-card animate-pulse"
            />
          ))}
        </div>
      )}

      {days.length > 0 && (
        <DayTabs days={days} selectedIndex={selectedDay} onSelect={handleSelectDay} />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
        <div className="lg:col-span-8 flex flex-col gap-space-lg">
          <div className="flex flex-wrap items-center justify-between gap-space-sm">
            <div className="flex items-center gap-space-xs">
              <span className="w-3 h-3 rounded-full bg-primary-container" />
              <h3 className="text-headline-md text-on-surface">
                {activeDayLabel} Schedule &amp; Slots
              </h3>
            </div>
            <span className="text-label-lg text-secondary">
              {meals.length} of {TOTAL_MEAL_SLOTS} Meals Planned
            </span>
          </div>

          <div className="flex flex-col gap-space-md">
            {mealsQuery.error && <ErrorBlock message={mealsQuery.error} />}

            {mealsQuery.loading &&
              [0, 1, 2, 3].map((index) => <MealSkeleton key={index} />)}

            {!mealsQuery.loading &&
              meals.map((meal) => (
                <MealCard
                  key={meal.id}
                  meal={meal}
                  logged={isMealLogged(meal)}
                  onToggleLogged={() => handleToggleLogged(meal)}
                />
              ))}

            <AddMealSlot onAdd={handleAddMeal} />
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-space-lg">
          {groceryQuery.error && <ErrorBlock message={groceryQuery.error} />}

          {groceryQuery.loading && (
            <div className="h-96 rounded-lg bg-surface-container-lowest shadow-card animate-pulse" />
          )}

          {groceryQuery.data && (
            <GroceryChecklist
              items={groceryItems}
              checkedIds={checkedGrocery}
              onToggle={handleToggleGrocery}
              onSelectAll={handleSelectAllGrocery}
            />
          )}
        </div>
      </div>

      {planQuery.error && <ErrorBlock message={planQuery.error} />}

      {planQuery.loading && (
        <div className="h-72 rounded-lg bg-surface-container-lowest shadow-card animate-pulse" />
      )}

      {planQuery.data && (
        <WeeklyMasterplan
          rows={planQuery.data}
          dayHeadings={dayHeadings}
          range={summaryQuery.data?.range ?? ""}
        />
      )}
    </div>
  );
}

export default MealPlanner;
