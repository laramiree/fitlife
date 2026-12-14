import { DrinkCategory } from "../../types";
import Icon from "../ui/Icon";

type Props = {
  categories: DrinkCategory[];
  activeCategoryId: string;
  onCategoryChange: (id: string) => void;
};

function DrinksHero({ categories, activeCategoryId, onCategoryChange }: Props) {
  return (
    <div className="relative w-full overflow-hidden bg-surface py-margin-lg">
      <div className="absolute -top-32 -left-20 w-96 h-96 rounded-full bg-primary-container/10 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full bg-tertiary-container/10 blur-3xl pointer-events-none" />

      <div className="w-full max-w-[1280px] mx-auto px-gutter-lg flex flex-col gap-space-lg relative z-10">
        <div className="flex items-center gap-space-sm">
          <span className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-primary/10 text-primary font-label-lg text-label-lg tracking-wider uppercase">
            <Icon name="water_drop" className="text-[16px]" />
            REFRESHING &amp; CELLULAR NOURISHMENT
          </span>
          <span className="hidden md:inline-flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-surface-container text-secondary font-label-md text-label-md">
            <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse" />
            Cold-Extraction Certified
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-end">
          <div className="lg:col-span-8 flex flex-col gap-space-sm">
            <h1 className="font-display text-display text-on-surface tracking-tight">
              Nourish Every Cell with Pure,{" "}
              <span className="text-primary">Vitalizing Drinks</span>
            </h1>
            <p className="font-body-lg text-body-lg text-secondary max-w-2xl">
              Explore 100% natural cold-pressed juices, protein-packed
              smoothies, electrolyte-infused waters, and therapeutic herbal
              elixirs engineered without refined sugars.
            </p>
          </div>

          <div className="lg:col-span-4 flex items-center justify-start lg:justify-end gap-space-md">
            <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex items-center gap-space-md">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Icon name="eco" />
              </div>
              <div className="flex flex-col">
                <span className="font-headline-sm text-headline-sm font-bold text-on-surface">
                  0g
                </span>
                <span className="font-label-md text-label-md text-secondary">
                  Added Cane Sugar
                </span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-space-md rounded-lg shadow-sm flex items-center gap-space-md">
              <div className="w-12 h-12 rounded-full bg-tertiary-container/20 flex items-center justify-center text-tertiary">
                <Icon name="bolt" />
              </div>
              <div className="flex flex-col">
                <span className="font-headline-sm text-headline-sm font-bold text-on-surface">
                  100%
                </span>
                <span className="font-label-md text-label-md text-secondary">
                  Bio-Available
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-space-md">
          <div className="flex items-center gap-space-xs overflow-x-auto pb-space-xs no-scrollbar">
            {categories.map((category) => {
              const isActive = category.id === activeCategoryId;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => onCategoryChange(category.id)}
                  className={`drink-filter-btn px-gutter py-space-sm rounded-full font-label-lg text-label-lg transition-all active:scale-95 flex items-center gap-space-xs whitespace-nowrap ${
                    isActive
                      ? "bg-inverse-surface text-on-primary shadow-sm hover:brightness-110"
                      : "bg-surface-container text-secondary hover:bg-surface-container-high hover:text-on-surface"
                  }`}
                >
                  <Icon name={category.icon} className="text-[18px]" />
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default DrinksHero;
