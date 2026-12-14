
import {Link} from "react-router"
export type RecipeDetailsData = {
  id: string;
  name: string;
  description: string;
  image: string;
  tags: string;
  difficulty: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  prepTime: number;
  cookTime: number;
  servings: number;
  ingredients: string[];
  instructions: string[];
};
type RecipeDetailsHeaderProps = {
  recipe: RecipeDetailsData;
  saved: boolean;
  onSaveChange: () => void;
};

function RecipeDetailsHeader({
  recipe,
  saved,
  onSaveChange,
}: RecipeDetailsHeaderProps) {
  function printRecipe() {
    window.print(); }
  return (
    <header>
  <Link to="/recipes" className="mb-4 inline-block text-sm font-semibold text-green-700"> 
      Back to Recipes </Link>
  <div className="flex flex-wrap items-center justify-between gap-4">
  <p className="text-sm text-slate-600">
          Healthy Recipes / {recipe.name}
        </p>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className="rounded-full border border-stone-300 px-4 py-2 text-sm"
            onClick={onSaveChange}>
            {saved ? "♥ Saved" : "♡ Save to Favorites"}
          </button>
          <button
            type="button"
            className="rounded-full border border-stone-300 px-4 py-2 text-sm"
            onClick={printRecipe}>
            Print Recipe
          </button>
        </div>
      </div>
      <p className="mt-5 text-xs font-semibold text-green-800">
        {recipe.tags}
      </p>
      <div className="mt-4 rounded-3xl bg-slate-950 p-6 md:p-8">
        <h1 className="text-3xl font-bold text-green-500 md:text-4xl">
          {recipe.name}
        </h1>
        <p className="mt-4 text-sm leading-7 text-slate-300">
          {recipe.description}
        </p>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-xl bg-white p-4">
          <p className="text-xs text-slate-500">PREP TIME</p>
          <p className="mt-1 font-bold">
            {recipe.prepTime} mins
         </p>
        </div>
        <div className="rounded-xl bg-white p-4">
          <p className="text-xs text-slate-500">COOK TIME</p>
          <p className="mt-1 font-bold">
            {recipe.cookTime} mins
        </p>
          <p className="mt-1 text-xs text-slate-500">
            {recipe.prepTime + recipe.cookTime} mins total
        </p>
        </div>
        <div className="rounded-xl bg-white p-4">
          <p className="text-xs text-slate-500">DIFFICULTY</p>
          <p className="mt-1 font-bold">
            {recipe.difficulty}
         </p>
         </div>
         <div className="rounded-xl bg-white p-4">
          <p className="text-xs text-slate-500">PORTIONS</p>
          <p className="mt-1 font-bold">
            {recipe.servings} servings
          </p>
        </div>
      </div>
    </header> );}
export default RecipeDetailsHeader;