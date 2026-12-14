import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { paths } from './components/layout/navigation'
import Layout from './components/layout/Layout'
import ScrollToTop from './components/layout/ScrollToTop'
import HealthyFood from './Healthyfood'
import FitnessExercises from './fitness/pages/FitnessExercises'
import WorkoutPlans from './fitness/pages/WorkoutPlans'
import WorkoutDetails from './fitness/pages/WorkoutDetails'
import './fitness/fitness.css'
import './App.css'
import './components/layout/layout.css'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path={paths.home} element={<HealthyFood />} />
        <Route path={paths.food} element={<HealthyFood />} />
        <Route element={<Layout />}>
          <Route path={paths.fitness} element={<FitnessExercises />} />
          <Route path={paths.plans} element={<WorkoutPlans />} />
          <Route path={`${paths.fitness}/workouts/:id`} element={<WorkoutDetails />} />
        </Route>
        <Route path="*" element={<p role="status">This page is unavailable in this version of FitLife.</p>} />
      </Routes>
    </BrowserRouter>
  )
}
