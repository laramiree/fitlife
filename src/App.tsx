import { useState } from 'react'
import useRecipeActivity from './food/hooks/useRecipeActivity'
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import ScrollToTop from './components/layout/ScrollToTop'
import { paths } from './components/layout/navigation'
import HealthyFood from './food/pages/HealthyFood'
import HealthyRecipes from './food/pages/HealthyRecipes'
import RecipeDetails from './food/pages/RecipeDetails'
import useHomeProgress from './lama/hooks/useHomeProgress'
import Home from './lama/pages/Home'
import About from './lama/pages/About'
import Contact from './lama/pages/Contact'
import MealPlanner from './nutrition/pages/MealPlanner'
import NutritionGuide from './nutrition/pages/NutritionGuide'
import HealthyDrinks from './nutrition/pages/HealthyDrinks'
import usePlannerSession from './nutrition/hooks/usePlannerSession'
import FitnessExercises from './fitness/pages/FitnessExercises'
import WorkoutPlans from './fitness/pages/WorkoutPlans'
import WorkoutDetails from './fitness/pages/WorkoutDetails'
import './fitness/fitness.css'
import './nutrition/nutrition.css'
import './lama/styles.css'
import './food/food.css'

function App() {
  const [bookmarks, setBookmarks] = useState<string[]>([])
  const progress = useHomeProgress()
  const session = usePlannerSession()
  const { saved, toggleSaved, activity, toggle } = useRecipeActivity(session.planned)
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route
            path={paths.home}
            element={<Home progress={progress} saved={saved} toggleSaved={toggleSaved} />}
          />
          <Route path={paths.about} element={<About />} />
          <Route path="/about" element={<Navigate to={paths.about} replace />} />
          <Route path={paths.contact} element={<Contact />} />
          <Route path="/food" element={<Navigate to={paths.food} replace />} />
          <Route path={paths.planner} element={<MealPlanner session={session} />} />
          <Route path={paths.guide} element={<NutritionGuide onTargets={session.setTargets} />} />
          <Route path={paths.drinks} element={<HealthyDrinks />} />
          <Route path={paths.fitness} element={<FitnessExercises />} />
          <Route path={paths.plans} element={<WorkoutPlans />} />
          <Route
            path={paths.fitness + '/workouts/:id'}
            element={<WorkoutDetails bookmarks={bookmarks} setBookmarks={setBookmarks} />}
          />
          <Route path={paths.food} element={<HealthyFood />} />
          <Route path={paths.recipes} element={<HealthyRecipes saved={saved} toggleSaved={toggleSaved} />} />
          <Route
            path={paths.recipes + '/:id'}
            element={
              <RecipeDetails activity={activity} toggle={toggle} saved={saved} toggleSaved={toggleSaved} />
            }
          />
          <Route
            path="*"
            element={
              <div className="p-10 text-center">
                <h1 className="text-headline-md">Page not found</h1>
                <Link className="text-primary underline" to={paths.home}>
                  Back to Home
                </Link>
              </div>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
export default App
