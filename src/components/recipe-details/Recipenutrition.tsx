import type { RecipeDetailsData } from "./RecipeDetailsHeader.tsx";
type RecipeNutritionProps = {
  recipe: RecipeDetailsData;
};
function RecipeNutrition({ recipe }: RecipeNutritionProps) {
  return (
    <div className="mt-8 grid gap-6 lg:grid-cols-3">
      <section className="lg:col-span-2">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="h-64 w-full rounded-2xl object-cover md:h-96"
        />

        <div className="mt-5 rounded-2xl bg-white p-5">
          <h2 className="text-xl font-bold">
            Macro Summary Per Serving
          </h2>

          <div className="mt-5 grid grid-cols-2 gap-4 text-center md:grid-cols-4">
            <div className="rounded-xl bg-stone-100 p-3">
              <p className="text-2xl font-bold">
                {recipe.calories}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Calories
              </p>
            </div>

            <div className="rounded-xl bg-stone-100 p-3">
              <p className="text-2xl font-bold text-green-700">
                {recipe.protein}g
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Protein
              </p>
            </div>

            <div className="rounded-xl bg-stone-100 p-3">
              <p className="text-2xl font-bold">
                {recipe.carbs}g
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Carbs
              </p>
            </div>

            <div className="rounded-xl bg-stone-100 p-3">
              <p className="text-2xl font-bold">
                {recipe.fats}g
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Fats
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl bg-white p-6">
        <h2 className="text-xl font-bold">
          Dietitian Macro Profile
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Values per serving
        </p>

        <div className="mx-auto mt-8 flex h-44 w-44 flex-col items-center justify-center rounded-full border-8 border-green-500">
          <p className="text-4xl font-bold">
            {recipe.calories}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            TOTAL KCAL
          </p>
        </div>

        <div className="mt-8 space-y-4">
          <div className="flex justify-between border-b border-stone-200 pb-3 text-sm">
            <p className="font-semibold text-green-700">
              Protein
            </p>
            <p>{recipe.protein}g</p>
          </div>

          <div className="flex justify-between border-b border-stone-200 pb-3 text-sm">
            <p className="font-semibold text-sky-700">
              Carbohydrates
            </p>
            <p>{recipe.carbs}g</p>
          </div>

          <div className="flex justify-between border-b border-stone-200 pb-3 text-sm">
            <p className="font-semibold text-slate-700">
              Fats
            </p>
            <p>{recipe.fats}g</p>
          </div>
        </div>
      </section>
    </div>
  );
}
export default RecipeNutrition;