import type { RecipeDetailsData } from "./RecipeDetailsHeader.tsx";
type RecipePreparationProps = {
  recipe: RecipeDetailsData;
  completed: boolean;
  onCompletedChange: () => void;
};

function RecipePreparation({
  recipe,
  completed,
  onCompletedChange,
}: RecipePreparationProps) {
  return (
    <section className="mt-8">
      <div className="rounded-2xl bg-green-50 p-5">
        <h2 className="text-sm font-bold text-green-900">
          COOKING TIP
        </h2>

        <p className="mt-2 text-sm leading-7 text-green-900">
          Pat the salmon dry before seasoning. Place it
          skin-side down in the heated pan and turn it carefully
          when the skin is crisp. Finish cooking until cooked
          through.
        </p>
      </div>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-3">
        <section className="rounded-2xl bg-white p-5">
          <h2 className="text-xl font-bold">
            Ingredients
          </h2>

          <p className="mt-2 text-xs text-slate-500">
            For {recipe.servings} servings
          </p>

          <p className="mt-3 text-sm leading-6 text-slate-600">
            Check off each ingredient as you prepare it.
          </p>

          <ul className="mt-5 space-y-4">
            {recipe.ingredients.map(function (ingredient) {
              return (
                <li key={ingredient}>
                  <label className="flex items-start gap-3 text-sm leading-6">
                    <input
                      type="checkbox"
                      className="mt-1 h-4 w-4 accent-green-600"
                    />

                    <span>{ingredient}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="rounded-2xl bg-white p-5 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold">
              Preparation Instructions
            </h2>

            <p className="text-xs text-slate-500">
              {recipe.instructions.length} steps
            </p>
          </div>

          <ol className="mt-6 space-y-6">
            {recipe.instructions.map(function (instruction, index) {
              return (
                <li key={index} className="flex items-start gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-500 font-bold text-white">
                    {index + 1}
                  </span>

                  <p className="text-sm leading-7 text-slate-600">
                    {instruction}
                  </p>
                </li>
              );
            })}
          </ol>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-stone-100 p-4">
            <p className="text-sm text-slate-600">
              Preparation and cooking:{" "}
              {recipe.prepTime + recipe.cookTime} mins
            </p>

            <button
              type="button"
              className="rounded-full bg-green-600 px-5 py-2 text-sm font-bold text-white"
              onClick={onCompletedChange}
            >
              {completed
                ? "✓ Recipe Completed"
                : "Mark Recipe Completed"}
            </button>
          </div>
        </section>
      </div>
    </section>
  );
}

export default RecipePreparation;