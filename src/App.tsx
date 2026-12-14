import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { paths } from './components/layout/navigation'
import Layout from './components/layout/Layout'
import ScrollToTop from './components/layout/ScrollToTop'
import HealthyDrinks from './nutrition/pages/HealthyDrinks'
import MealPlanner from './nutrition/pages/MealPlanner'
import NutritionGuide from './nutrition/pages/NutritionGuide'
import './nutrition/nutrition.css'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route element={<Layout />}>
          <Route path={paths.home} element={<Navigate to={paths.planner} replace />} />
          <Route path={paths.planner} element={<MealPlanner />} />
          <Route path={paths.guide} element={<NutritionGuide />} />
          <Route path={paths.drinks} element={<HealthyDrinks />} />
          <Route
            path="*"
            element={
              <p role="status" className="mx-auto max-w-7xl p-8 text-body-lg">
                This page is unavailable in this version of FitLife.
              </p>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
