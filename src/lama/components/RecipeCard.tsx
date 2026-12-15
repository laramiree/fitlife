import type { Recipe } from "../types";

function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <article className="card overflow-hidden p-0">
      <div className="relative">
        <img
          className="h-52 w-full object-cover"
          src={recipe.image}
          alt={recipe.name}
          loading="lazy"
          width="700"
          height="460"
        />
        <span className="absolute left-4 top-4 rounded-full bg-slate-900 px-3 py-1 text-xs text-white">
          {recipe.tag}
        </span>
        <span className="absolute bottom-3 right-3 rounded-full bg-white px-3 py-1 text-xs">
          {recipe.minutes} min
        </span>
      </div>
      <div className="p-6">
        <h3>{recipe.name}</h3>
        <p className="muted mt-3 text-sm">{recipe.description}</p>
        <details className="mt-5 border-t border-slate-100 pt-4 text-sm">
          <summary className="text-link">View simple recipe</summary>
          <h4 className="mt-4 font-bold">Ingredients</h4>
          <ul className="mt-2 list-inside list-disc space-y-1">
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient}>{ingredient}</li>
            ))}
          </ul>
          <p className="mt-3">{recipe.instructions}</p>
        </details>
      </div>
    </article>
  );
}

export default RecipeCard;
