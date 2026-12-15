import useRecipeActivity from './food/hooks/useRecipeActivity'
import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import ScrollToTop from './components/layout/ScrollToTop'
import { paths } from './components/layout/navigation'
import HealthyFood from './food/pages/HealthyFood'
import HealthyRecipes from './food/pages/HealthyRecipes'
import RecipeDetails from './food/pages/RecipeDetails'
import './food/food.css'

function App() {
  const { saved, toggleSaved, activity, toggle } = useRecipeActivity()
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path={paths.home} element={<Navigate to={paths.food} replace />} />
          <Route path="/food" element={<Navigate to={paths.food} replace />} />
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
                <h1 className="text-headline-md">This page is unavailable in this version of FitLife.</h1>
                <Link className="text-primary underline" to={paths.food}>
                  Back to Healthy Food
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
