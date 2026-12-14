import Recipecard from "./Recipecard";
import type { Recipes } from "./Recipecard";
type RecipeSectionProps = {
  title: string;
  recipes: Recipes[];
  hasRecipes: boolean;
  error: string;
};
function RecipeSection({
  title,
  recipes,
  hasRecipes,
  error,
}: RecipeSectionProps) {
  return (
    <section className="px-6 py-8">
      <h2 className="mb-5 font-serif text-2xl font-bold">
        {title}
      </h2>
      {error && (  <p className="text-sm text-red-700">{error}</p>
      )}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {hasRecipes && recipes.length === 0 && (
          <p className="col-span-full text-sm text-slate-600">
            No recipes match your search and filters.
          </p>
        )}

        {recipes.map(function (item) {
          return <Recipecard key={item.id} recipe={item} />;
        })}
      </div>
    </section>
  );
}

export default RecipeSection;