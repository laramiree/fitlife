import { BrowserRouter, Routes, Route } from "react-router";
import HealthyFood from "./Healthyfood";
import HealthyRecipes from "./HealthyRecipes";
import RecipeDetails from "./recipe-details";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import "./App.css";
function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen w-full min-w-0 flex-col bg-stone-50">
        <Navbar />
        <div className="min-w-0 flex-1">
          <Routes>
            <Route path="/" element={<HealthyFood />} />
            <Route path="/food" element={<HealthyFood />} />
            <Route
              path="/recipes"
              element={<HealthyRecipes />} />
            <Route
              path="/recipes/4"
              element={<RecipeDetails />}   />
            <Route
              path="*"
              element={<p className="px-4 py-16 text-center text-slate-700">
                  Page not found. </p> }    />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
export default App;