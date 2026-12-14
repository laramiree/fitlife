import Recipecard from "../healthy-recipes/Recipecard";
import type { Recipes } from "../healthy-recipes/Recipecard";
type RelatedRecipesProps = {
  recipes: Recipes[];
};
function RelatedRecipes({ recipes }: RelatedRecipesProps) {
  if (recipes.length === 0) {
    return null;
  }
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold">
        You Might Also Like
      </h2>

      <p className="mt-2 text-sm text-slate-600">
        Explore more recipes from FitLife.
      </p>

      <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {recipes.map(function (item) {
          return (
            <Recipecard key={item.id} recipe={item} />
          );
        })}
      </div>
    </section>
  );
}

export default RelatedRecipes;