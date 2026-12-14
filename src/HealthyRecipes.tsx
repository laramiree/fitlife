import { useEffect, useState } from "react";
import RecipeSection from "./components/healthy-recipes/Recipesection";
import RecipeHeader from "./components/healthy-recipes/Recipeheader";
import type { Recipes } from "./components/healthy-recipes/Recipecard";

function HealthyRecieps() {
  const [recipes, setrecipes] = useState<Recipes[]>([]);
  const [search, setSearch] = useState("");
  const [selectedMeal, setSelectedMeal] = useState("All Recipes");
  const [selectedDiet, setSelectedDiet] = useState("");
  useEffect(function () {
    async function getrecipes() {
      try {
        const response = await fetch(
          "https://6b1c528e7373e3cd83ec9c78.mockapi.io/recipes"
        );

        if (!response.ok) {
          throw new Error("HTTP error: " + response.status);
        }
        const data = await response.json();
        setrecipes(data);
      } catch (error) {
        console.log("Error", error);
      
      }
    }
    getrecipes();
  }, []);
  const searchText = search.trim().toLowerCase();
  const reciepesShowUp = recipes.filter(function (item) {
    const matchesSearch = (
      item.name + " " + item.description + " " + item.tags
    )
      .toLowerCase()
      .includes(searchText);
    const mealMatched =
      selectedMeal === "All Recipes" ||
      item.mealType === selectedMeal;
    const tagstext = item.tags.toLowerCase();
    let matchedDiedCard = true;
    if (selectedDiet === "Under 30 Mins") {
      matchedDiedCard = item.time < 30;
    } else if (selectedDiet === "Plant-Based") {
      matchedDiedCard =
        tagstext.includes("plant-based") ||
        tagstext.includes("vegan");
    } else if (selectedDiet !== "") {
      matchedDiedCard = tagstext.includes(
        selectedDiet.toLowerCase()
      );
    }
    return matchesSearch && mealMatched && matchedDiedCard;
  });
  function changeDiet(diet: string) {
    if (selectedDiet === diet) {
      setSelectedDiet("");
    } else {
      setSelectedDiet(diet);
    }
  }return (
    <main className="bg-stone-50 text-slate-900">
      <RecipeHeader search={search} onSearchChange={setSearch} selectedMeal={selectedMeal}
        onMealChange={setSelectedMeal}
        selectedDiet={selectedDiet}
        onDietChange={changeDiet}  />
      <RecipeSection
        title={selectedMeal}
        recipes={reciepesShowUp}
        hasRecipes={recipes.length > 0} />
    </main>
  );
}export default HealthyRecieps;