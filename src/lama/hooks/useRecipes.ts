import type { Recipe } from "../types";
import { useEffect, useState } from "react";

function useRecipes() {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadRecipes() {
      try {
        const url =
          import.meta.env.VITE_RECIPES_API_URL || "/data/recipes.json";
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error("Request failed");
        const data = await response.json();
        if (
          !Array.isArray(data) ||
          !data.every(
            (recipe) =>
              recipe.id &&
              recipe.name &&
              recipe.image &&
              recipe.description &&
              Array.isArray(recipe.ingredients) &&
              recipe.instructions,
          )
        )
          throw new Error("Unexpected recipe format");
        setRecipes(data.slice(0, 3));
      } catch {
        if (!controller.signal.aborted)
          setError(
            "Recipes could not load. Please refresh or try again later.",
          );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadRecipes();
    return () => controller.abort();
  }, []);

  return { recipes, loading, error };
}

export default useRecipes;
