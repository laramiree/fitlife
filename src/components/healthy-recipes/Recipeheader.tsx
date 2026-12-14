type RecipeHeaderProps = {
  search: string;
  onSearchChange: (text: string) => void;
  selectedMeal: string;
  onMealChange: (meal: string) => void;
  selectedDiet: string;
  onDietChange: (diet: string) => void;
};
function RecipeHeader({
  search,
  onSearchChange,
  selectedMeal,
  onMealChange,
  selectedDiet,
  onDietChange,
}: RecipeHeaderProps) {
  function colorthebutton(meal: string) {
    if (selectedMeal === meal) {
      return "rounded-full bg-green-500 px-4 py-2 text-sm text-slate-950";
    }

    return "rounded-full bg-slate-700 px-4 py-2 text-sm text-white";
  }

  function colorDietButton(diet: string) {
    if (selectedDiet === diet) {
      return "rounded-full bg-green-500 px-4 py-2 text-sm text-slate-950";
    }

    return "rounded-full bg-slate-700 px-4 py-2 text-sm text-white";
  }

  return (
    <header className="bg-slate-950 px-6 py-10 text-left text-white">
      <p className="text-xs font-bold text-green-400">
        KITCHEN LAB & MEAL PREP
      </p>

      <h1 className="mt-3 font-serif text-3xl font-bold text-white">
        Delicious,Chef-Crafted Recipes For Every Goal
      </h1>

      <p className="mt-3 text-sm leading-6 text-slate-300">
        Discover 1,200+ dietatian-approved meals engineered for
        vitality,fast preperation, and unmatched flavor
      </p>

      <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-slate-800 p-4 lg:flex-row lg:items-center">
        <input
          id="search"
          type="search"
          placeholder="Search ingredients or recieps...."
          className="min-w-0 w-full rounded-full border border-slate-600 bg-slate-900 px-4 py-3 text-sm text-white placeholder:text-slate-400 lg:flex-1"
          value={search}
          onChange={function (event) {
        onSearchChange(event.target.value);
          }} />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={colorthebutton("All Recipes")}
            onClick={function () {
              onMealChange("All Recipes"); }}  >
            All Recipes
          </button>
          <button
            type="button"
            className={colorthebutton("Breakfast")}
            onClick={function () {
              onMealChange("Breakfast");
            }}
          >
            Breakfast
          </button>

          <button
            type="button"
            className={colorthebutton("Lunch")}
            onClick={function () {
              onMealChange("Lunch");
            }}
          >
            Lunch
          </button>

          <button
            type="button"
            className={colorthebutton("Dinner")}
            onClick={function () {
              onMealChange("Dinner");
            }}
          >
            Dinner
          </button>
          <button
            type="button"
            className={colorthebutton("Snacks & Desserts")}
            onClick={function () {
              onMealChange("Snacks & Desserts");  }} >
            Snacks & Desserts
          </button>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <p className="text-sm">Dietary Targets:</p>
        <button
          type="button"
          className={colorDietButton("High Protein")}
          onClick={function () {
            onDietChange("High Protein");  }} >
          High Protein
        </button>
        <button
          type="button"
          className={colorDietButton("Keto")}
          onClick={function () {
            onDietChange("Keto");
          }}  >
          Keto
        </button>
        <button
          type="button"
          className={colorDietButton("Plant-Based")}
          onClick={function () {
            onDietChange("Plant-Based"); }} >
          Plant-Based
        </button>
        <button type="button" className={colorDietButton("Under 30 Mins")}
          onClick={function () {
            onDietChange("Under 30 Mins");  }}>
          Under 30 Mins
        </button>
        <button
          type="button"
          className={colorDietButton("Gluten-Free")}
          onClick={function () {
            onDietChange("Gluten-Free");
          }} >
          Gluten-Free
        </button>
      </div>
    </header>
  );
}
export default RecipeHeader;