import HealthyFood from "./Healthyfood";
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import FitnessExercises from './fitness/pages/FitnessExercises'
import WorkoutPlans from './fitness/pages/WorkoutPlans'
import WorkoutDetails from './fitness/pages/WorkoutDetails'
import './fitness/fitness.css'
import './App.css'
export default function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/fitness" element={<FitnessExercises />} />
        <Route path="/fitness/plans" element={<WorkoutPlans />} />
        <Route path="/fitness/workouts/:id" element={<WorkoutDetails />} />
        <Route path="*" element={<HealthyFood />} />
      </Routes>
    </BrowserRouter>
  )
}
