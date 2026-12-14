import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import ScrollToTop from "./components/layout/ScrollToTop";
import HealthyDrinks from "./pages/HealthyDrinks";
import MealPlanner from "./pages/MealPlanner";
import NutritionGuide from "./pages/NutritionGuide";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Navigate to="/meal-planner" replace />} />
          <Route path="/meal-planner" element={<MealPlanner />} />
          <Route path="/nutrition-guide" element={<NutritionGuide />} />
          <Route path="/healthy-drinks" element={<HealthyDrinks />} />
          <Route path="*" element={<Navigate to="/meal-planner" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
