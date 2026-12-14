import { DrinkRecipe } from "../../services/drinkService";
import Icon from "../ui/Icon";

type Props = {
  recipe: DrinkRecipe;
  onClose: () => void;
};

function RecipeModal({ recipe, onClose }: Props) {
  return (
    <div
      className="fixed inset-0 z-50 bg-inverse-surface/80 backdrop-blur-sm flex items-center justify-center p-gutter"
      onClick={onClose}
    >
      <div
        className="bg-surface-container-lowest rounded-lg max-w-lg w-full p-space-lg lg:p-margin flex flex-col gap-space-md shadow-float relative max-h-[90vh] overflow-y-auto"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div className="flex flex-col">
            <span className="text-primary font-label-lg text-label-lg uppercase tracking-wider flex items-center gap-1">
              <Icon name="menu_book" className="text-[16px]" />
              FitLife Recipe Card
            </span>
            <h3 className="font-headline-md text-headline-md text-on-surface">{recipe.name}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-secondary hover:text-on-surface hover:bg-surface-container-high transition-colors"
          >
            <Icon name="close" className="text-[18px]" />
          </button>
        </div>

        <div className="flex items-center gap-space-md py-space-xs border-y border-outline-variant/30 text-body-sm text-secondary">
          <span className="flex items-center gap-1">
            <Icon name="timer" className="text-[16px] text-primary" />
            {recipe.prepTime}
          </span>
          <span className="flex items-center gap-1">
            <Icon name="local_fire_department" className="text-[16px] text-primary" />
            {recipe.kcalText}
          </span>
          <span className="flex items-center gap-1">
            <Icon name="verified" className="text-[16px] text-primary" />
            Cold Extraction
          </span>
        </div>

        <div className="flex flex-col gap-space-xs">
          <h4 className="font-label-lg text-label-lg text-on-surface uppercase tracking-wide">
            Key Ingredients
          </h4>
          <ul className="list-disc list-inside space-y-1 font-body-sm text-body-sm text-on-surface-variant bg-surface-container p-space-sm rounded-2xl">
            {recipe.ingredients.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-space-xs">
          <h4 className="font-label-lg text-label-lg text-on-surface uppercase tracking-wide">
            Step-by-Step Method
          </h4>
          <p className="font-body-sm text-body-sm text-secondary leading-relaxed bg-surface-container-low p-space-sm rounded-2xl">
            {recipe.method}
          </p>
        </div>

        <div className="flex items-center gap-space-sm pt-space-xs">
          <button
            type="button"
            onClick={onClose}
            className="w-full bg-primary-container text-on-primary font-label-lg text-label-lg rounded-full py-space-sm hover:brightness-110 active:scale-95 transition-all text-center"
          >
            Got It, Let's Prepare!
          </button>
        </div>
      </div>
    </div>
  );
}

export default RecipeModal;
