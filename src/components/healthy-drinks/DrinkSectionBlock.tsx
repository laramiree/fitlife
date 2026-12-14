import { DrinkDetail, DrinkSectionDetail } from "../../services/drinkService";
import DrinkCard from "./DrinkCard";
import Icon from "../ui/Icon";

type Props = {
  section: DrinkSectionDetail;
  onViewRecipe: (drink: DrinkDetail) => void;
};

function DrinkSectionBlock({ section, onViewRecipe }: Props) {
  const isTonics = section.id === "tonics";

  return (
    <div className="drink-category-block flex flex-col gap-space-lg">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm pb-space-sm">
        <div>
          <div className="flex items-center gap-space-xs text-primary font-label-lg text-label-lg uppercase tracking-wider">
            <Icon name={section.eyebrowIcon} className="text-[18px]" />
            {section.eyebrow}
          </div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">
            {section.title}
          </h2>
        </div>
        <p className="font-body-md text-body-md text-secondary max-w-md">
          {section.subtitle}
        </p>
      </div>

      <div
        className={`grid grid-cols-1 gap-gutter ${
          isTonics ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {section.drinks.map((drink) => (
          <DrinkCard key={drink.id} drink={drink} onViewRecipe={() => onViewRecipe(drink)} />
        ))}
      </div>
    </div>
  );
}

export default DrinkSectionBlock;
