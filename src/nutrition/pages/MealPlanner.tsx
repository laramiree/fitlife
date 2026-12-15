import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import type { Planner, Recipe } from '../types/nutrition'
import useNutrition from '../hooks/useNutrition'
import usePlanner from '../hooks/usePlanner'
import PageStatus from '../components/PageStatus'
import RecipeModal from '../components/RecipeModal'
import PlannerHeader from '../components/meal-planner/PlannerHeader'
import PlannerToolbar from '../components/meal-planner/PlannerToolbar'
import DayTabs from '../components/meal-planner/DayTabs'
import MealCard from '../components/meal-planner/MealCard'
import MealPicker from '../components/meal-planner/MealPicker'
import AddMealSlot from '../components/meal-planner/AddMealSlot'
import GroceryChecklist from '../components/meal-planner/GroceryChecklist'
import WeeklyMasterplan from '../components/meal-planner/WeeklyMasterplan'

import type { PlannerSession } from '../hooks/usePlannerSession'
import AddRecipe from '../components/meal-planner/AddRecipe'
import { paths } from '../../components/layout/navigation'

export default function MealPlanner({ session }: { session: PlannerSession }) {
  const { data, status, retry } = useNutrition('mealPlanner')
  if (data?.type !== 'mealPlanner') return <PageStatus status={status} retry={retry} />
  return <Schedule plan={data} session={session} />
}

function Schedule({ plan, session }: { plan: Planner; session: PlannerSession }) {
  const { state } = useLocation()
  const navigate = useNavigate()
  const targets = session.targets ?? plan.targets
  const planner = usePlanner(plan, targets, session)
  function closeAddition() {
    navigate(paths.planner, { replace: true })
  }
  const { day, days, selected, range } = planner
  const [picker, setPicker] = useState<number | null>(null)
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [generate, setGenerate] = useState(false)
  const today = days[selected]
  const meals = day.entries.map((entry) => entry.meal)
  return (
    <div className="w-full max-w-[1280px] mx-auto px-gutter-sm md:px-gutter lg:px-gutter-lg py-space-xl flex flex-col gap-space-xl">
      <title>Meal Planner | FitLife</title>
      {(state?.recipe || state?.drink) && (
        <AddRecipe
          portions={state.portions}
          recipe={state.recipe}
          drink={state.drink}
          days={days}
          selected={selected}
          onSelect={planner.setSelected}
          slots={plan.slots}
          meals={meals}
          onClose={closeAddition}
          onAdd={(meal) => {
            planner.chooseMeal(meal, meals.length)
            closeAddition()
          }}
        />
      )}
      <PlannerHeader range={range} onPreviousWeek={planner.previous} onNextWeek={planner.next}>
        <PlannerToolbar
          key={range}
          totals={today}
          targets={targets}
          onGenerate={planner.generatePlan}
          onClearWeek={planner.clearWeek}
          onGenerateGrocery={() => setGenerate(true)}
        />
      </PlannerHeader>
      <DayTabs days={days} selectedIndex={selected} onSelect={planner.setSelected} />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
        <section className="lg:col-span-8 flex flex-col gap-space-lg">
          <div className="flex flex-wrap gap-2 items-center justify-between">
            <h3 className="text-headline-sm sm:text-headline-md flex items-center gap-space-xs">
              <span className="size-3 shrink-0 rounded-full bg-primary-container" />
              {today.label} Schedule &amp; Slots
            </h3>
            <span className="text-label-lg text-secondary">
              {meals.length} of {Math.max(meals.length, plan.menu[selected].length)} Meals Planned
            </span>
          </div>
          <div className="flex flex-col gap-space-md">
            {day.entries.map(({ meal, logged }, index) => (
              <MealCard
                key={index}
                meal={meal}
                slot={plan.slots[meal.slot]}
                logged={logged}
                onToggleLogged={() => planner.toggleLogged(index)}
                onChange={() => setPicker(index)}
                onRecipe={setRecipe}
              />
            ))}
            <AddMealSlot onAdd={() => setPicker(meals.length)} />
          </div>
        </section>
        <aside className="lg:col-span-4 lg:sticky lg:top-24">
          <GroceryChecklist
            meals={meals}
            day={today.label}
            checked={day.checked}
            onCheck={(checked) => planner.updateDay({ ...day, checked })}
            generate={generate}
            onClose={() => setGenerate(false)}
          />
        </aside>
      </div>
      <WeeklyMasterplan
        rows={planner.rows}
        dayHeadings={days.map((d) => d.label.slice(0, 3) + ' ' + d.date.split(' ')[1])}
        range={range.split(',')[0]}
        selected={selected}
        onSelect={planner.setSelected}
      />
      {picker !== null && (
        <MealPicker
          plan={plan}
          current={meals[picker]}
          onClose={() => setPicker(null)}
          onChoose={(meal) => {
            planner.chooseMeal(meal, picker)
            setPicker(null)
          }}
          onRemove={() => {
            planner.removeMeal(picker)
            setPicker(null)
          }}
        />
      )}
      {recipe && <RecipeModal recipe={recipe} onClose={() => setRecipe(null)} />}
    </div>
  )
}
