import { useEffect, useState } from "react";
import RecipeDetailsHeader from "./components/recipe-details/RecipeDetailsHeader";
import RecipeNutrition from "./components/recipe-details/Recipenutrition";
import RecipePreparation from "./components/recipe-details/Recipesprep";
import RelatedRecipes from "./components/recipe-details/relatedrecipes";

import type { RecipeDetailsData } from "./components/recipe-details/RecipeDetailsHeader";
import type { Recipes } from "./components/healthy-recipes/Recipecard";

function RecipeDetails() {
  const [recipe, setRecipe] = useState<RecipeDetailsData | null>(null);
  const [relatedRecipes, setRelatedRecipes] = useState<Recipes[]>([]);
  const [saved, setSaved] = useState(false);
  const [completed, setCompleted] = useState(false);

  useEffect(function () {
    async function getRecipes() {
      try {
        const response = await fetch(
          "https://6b1c528e7373e3cd83ec9c78.mockapi.io/recipes"
        );

        if (!response.ok) {
          throw new Error("HTTP error: " + response.status);
        }

        const data = await response.json();

        const salmon = data.filter(function (item: Recipes) {
          return item.id === "4";
        });

        setRecipe(salmon[0]);

        const suggestions = data.filter(function (item: Recipes) {
          return (
            item.id === "5" ||
            item.id === "7" ||
            item.id === "10"
          );
        });

        setRelatedRecipes(suggestions);
      } catch (error) {
        console.log("Error", error);
      }
    }

    getRecipes();
  }, []);

  function changeSaved() {
    setSaved(!saved);
  }

  function changeCompleted() {
    setCompleted(!completed);
  }

  if (!recipe) {
    return null;
  }

  return (
    <main className="bg-stone-50 px-4 py-8 text-left text-slate-900 md:px-8">
      <div className="mx-auto max-w-6xl">
        <RecipeDetailsHeader
          recipe={recipe}
          saved={saved}
          onSaveChange={changeSaved}
        />

        <RecipeNutrition recipe={recipe} />

        <RecipePreparation
          recipe={recipe}
          completed={completed}
          onCompletedChange={changeCompleted}
        />

        <RelatedRecipes recipes={relatedRecipes} />
      </div>
    </main>
  );
}

export default RecipeDetails;