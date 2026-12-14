import { DrinkDetail } from "../../services/drinkService";
import Icon from "../ui/Icon";

type Props = {
  drink: DrinkDetail;
  onViewRecipe: () => void;
};

function DrinkCard({ drink, onViewRecipe }: Props) {
  const isRow = drink.layout === "row";

  return (
    <article
      className={`drink-card bg-surface-container-lowest rounded-lg shadow-sm hover:shadow-md transition-all overflow-hidden group ${
        isRow ? "flex flex-col lg:flex-row" : "flex flex-col"
      }`}
    >
      <div
        className={`relative overflow-hidden ${
          isRow ? "lg:w-2/5 min-h-[240px]" : "h-56 w-full"
        }`}
      >
        <img
          src={drink.image}
          alt={drink.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        <div
          className={`absolute top-space-sm px-space-sm py-space-xs rounded-full font-label-md text-label-md font-bold ${drink.topChipClass} ${
            drink.topChipSide === "left" ? "left-space-sm" : "right-space-sm"
          }`}
        >
          {drink.topChipText}
        </div>

        {drink.badge && (
          <div
            className={`absolute bottom-space-sm left-space-sm px-space-sm py-space-xs rounded-full font-label-md text-label-md font-bold flex items-center gap-1 ${drink.badgeClass}`}
          >
            <Icon name={drink.badgeIcon} className="text-[14px]" />
            {drink.badge}
          </div>
        )}
      </div>

      <div className="p-space-lg flex flex-1 flex-col justify-between gap-space-md">
        <div className="flex flex-col gap-space-xs">
          <div className="flex items-center justify-between text-secondary font-label-md text-label-md">
            <span className="flex items-center gap-1">
              <Icon name="timer" className="text-[16px] text-primary" />
              {drink.prepTime}
            </span>
            <span className={drink.metaLabelClass}>{drink.metaLabel}</span>
          </div>

          <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface group-hover:text-primary transition-colors">
            {drink.name}
          </h3>

          <p className="font-body-sm text-body-sm text-secondary line-clamp-2">
            {drink.description}
          </p>

          {isRow && (
            <div className="p-space-sm rounded-2xl bg-surface-container text-on-surface-variant font-body-sm text-body-sm mt-space-xs">
              <span className="font-bold">Formulation:</span>{" "}
              {drink.formulation}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-space-sm">
          {!isRow && (
            <div className="p-space-sm rounded-2xl bg-surface-container text-on-surface-variant font-body-sm text-body-sm">
              <span className="font-bold">Formulation:</span>{" "}
              {drink.formulation}
            </div>
          )}

          <button
            type="button"
            onClick={onViewRecipe}
            className="w-full py-space-sm rounded-full bg-surface-container hover:bg-primary-container hover:text-on-primary text-on-surface font-label-lg text-label-lg transition-all flex items-center justify-center gap-space-xs"
          >
            <span>View Recipe &amp; Macros</span>
            <Icon name="chevron_right" className="text-[18px]" />
          </button>
        </div>
      </div>
    </article>
  );
}

export default DrinkCard;
