import {Link} from "react-router"
export type Recipes = {
  id: string;
  name: string;
  image: string;
  description: string;
  mealType: string;
  time: number;
  difficulty: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  tags: string;
};
type RecipeCardProps = {
  recipe: Recipes;
};

function Recipecard({ recipe }: RecipeCardProps) {
  const tags = recipe.tags.split(",");

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white text-left">
      <div className="relative">
        <img   src={recipe.image}
          alt={recipe.name}
          className="h-52 w-full object-cover" />

        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {tags.map(function (tag, index) {
            let tagColor = "bg-white text-slate-800";
            if (index === 0) {
              tagColor = "bg-green-500 text-white";
            }
            return (
              <span  key={tag} className={
                  "rounded-full px-3 py-1 text-xs font-bold " +
                  tagColor } >
                {tag.trim()}
              </span>
            );
          })}
        </div>
        <p className="absolute bottom-3 left-3 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
          {recipe.time} mins · {recipe.difficulty}
        </p>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-serif text-xl font-bold text-slate-900">
          {recipe.name}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">
          {recipe.description}
        </p>
        <div className="mt-5 grid grid-cols-4 gap-2 rounded-xl bg-stone-100 px-2 py-3 text-center text-xs">
          <div>
            <p className="text-slate-500">Cals</p>
            <p className="mt-1 font-bold text-slate-900">
              {recipe.calories}
            </p>
          </div>
          <div>
            <p className="text-slate-500">Protein</p>
            <p className="mt-1 font-bold text-green-800">
              {recipe.protein}g
            </p>
          </div>
          <div>
            <p className="text-slate-500">Carbs</p>
            <p className="mt-1 font-bold text-slate-900">
              {recipe.carbs}g
            </p>
          </div>

          <div>
            <p className="text-slate-500">Fats</p>
            <p className="mt-1 font-bold text-slate-900">
              {recipe.fats}g
            </p>
          </div>
        </div>
        <a
          href={"/recipes/" + recipe.id}
          className="mt-3 block rounded-full bg-green-500 px-4 py-3 text-center text-sm font-bold text-slate-950 hover:bg-green-400" >
          View Recipe →
        </a>
{recipe.id === "4" && (
  <Link to="/recipes/4" className="mt-4 block rounded-full bg-green-500 px-4 py-3 text-center text-sm font-bold text-slate-950" >
    View Recipe →
  </Link>
)}
      </div>
    </article>
  );
}

export default Recipecard;