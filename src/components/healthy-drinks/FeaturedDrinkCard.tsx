import { FeaturedDrinkDetail } from "../../services/drinkService";
import Icon from "../ui/Icon";

type Props = {
  drink: FeaturedDrinkDetail;
  onViewRecipe: () => void;
};

function FeaturedDrinkCard({ drink, onViewRecipe }: Props) {
  return (
    <div className="relative bg-inverse-surface rounded-lg overflow-hidden shadow-xl text-on-primary">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px]">
        <div className="lg:col-span-6 relative min-h-[320px] lg:min-h-full">
          <img
            src={drink.image}
            alt={drink.name}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface via-inverse-surface/30 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-inverse-surface" />

          <div className="absolute top-space-lg left-space-lg flex flex-wrap gap-space-xs">
            <span className="px-space-md py-space-xs rounded-full bg-primary-container text-on-primary-container font-label-lg text-label-lg font-bold shadow-md flex items-center gap-space-xs">
              <Icon name="stars" className="text-[16px]" />
              Signature Spotlight
            </span>
            <span className="px-space-md py-space-xs rounded-full bg-inverse-surface/80 backdrop-blur text-on-primary font-label-md text-label-md">
              Ceremonial Uji Grade
            </span>
          </div>

          <div className="absolute bottom-space-lg left-space-lg right-space-lg flex items-center justify-between text-on-primary text-body-sm bg-inverse-surface/60 backdrop-blur p-space-sm rounded-lg lg:hidden">
            <span className="flex items-center gap-1">
              <Icon name="timer" className="text-[18px] text-primary-container" />
              5 Mins
            </span>
            <span className="flex items-center gap-1">
              <Icon
                name="local_fire_department"
                className="text-[18px] text-primary-container"
              />
              45 Kcal
            </span>
            <span className="flex items-center gap-1">
              <Icon
                name="check_circle"
                className="text-[18px] text-primary-container"
              />
              0g Sugar
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 p-space-lg lg:p-margin-lg flex flex-col justify-between gap-space-lg">
          <div className="flex flex-col gap-space-md">
            <div className="flex items-center gap-space-xs text-primary-fixed font-label-lg text-label-lg tracking-wider uppercase">
              <Icon name="verified" className="text-[18px]" />
              {drink.tagline}
            </div>

            <h2 className="font-headline-lg text-headline-lg text-on-primary tracking-tight">
              {drink.name}
            </h2>

            <p className="font-body-md text-body-md text-secondary-fixed-dim leading-relaxed">
              {drink.description}
            </p>

            <div className="grid grid-cols-3 gap-space-sm pt-space-xs">
              <div className="bg-on-primary/10 rounded-2xl p-space-sm flex flex-col items-center justify-center text-center">
                <Icon
                  name="schedule"
                  className="text-primary-container text-headline-sm"
                />
                <span className="font-headline-sm text-headline-sm font-bold text-on-primary mt-1">
                  5 min
                </span>
                <span className="font-label-md text-label-md text-secondary-fixed-dim">
                  Quick Prep
                </span>
              </div>
              <div className="bg-on-primary/10 rounded-2xl p-space-sm flex flex-col items-center justify-center text-center">
                <Icon
                  name="local_fire_department"
                  className="text-primary-container text-headline-sm"
                />
                <span className="font-headline-sm text-headline-sm font-bold text-on-primary mt-1">
                  {drink.kcal} kcal
                </span>
                <span className="font-label-md text-label-md text-secondary-fixed-dim">
                  Calorie Light
                </span>
              </div>
              <div className="bg-on-primary/10 rounded-2xl p-space-sm flex flex-col items-center justify-center text-center">
                <Icon
                  name="no_food"
                  className="text-primary-container text-headline-sm"
                />
                <span className="font-headline-sm text-headline-sm font-bold text-on-primary mt-1">
                  0g
                </span>
                <span className="font-label-md text-label-md text-secondary-fixed-dim">
                  Added Sugar
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-space-xs pt-space-xs">
              <span className="font-label-md text-label-md text-secondary-fixed-dim">
                Formulation:
              </span>
              {drink.highlights.map((item) => (
                <span
                  key={item}
                  className="px-space-sm py-space-xs rounded-full bg-on-primary/15 text-on-primary font-body-sm text-body-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-space-md pt-space-sm">
            <button
              type="button"
              onClick={onViewRecipe}
              className="bg-primary-container text-on-primary font-label-lg text-label-lg rounded-full px-gutter py-space-md hover:brightness-110 active:scale-95 transition-all shadow-md flex items-center gap-space-xs"
            >
              <Icon name="menu_book" className="text-[20px]" />
              View Preparation Guide
            </button>
            <button
              type="button"
              className="bg-on-primary/10 hover:bg-on-primary/20 text-on-primary font-label-lg text-label-lg rounded-full px-gutter py-space-md transition-all flex items-center gap-space-xs"
            >
              <Icon name="shopping_bag" className="text-[20px]" />
              Order Recipe Pack ($8.50)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FeaturedDrinkCard;
