import { useState } from "react";

import {
  useDrinkCategories,
  useDrinkSections,
  useFeaturedDrink,
  useProtocols,
} from "../hooks/useDrinksData";
import { DrinkRecipe } from "../services/drinkService";
import DrinksHero from "../components/healthy-drinks/DrinksHero";
import FeaturedDrinkCard from "../components/healthy-drinks/FeaturedDrinkCard";
import DrinkSectionBlock from "../components/healthy-drinks/DrinkSectionBlock";
import ProtocolCard from "../components/healthy-drinks/ProtocolCard";
import DrinksCta from "../components/healthy-drinks/DrinksCta";
import RecipeModal from "../components/healthy-drinks/RecipeModal";
import Icon from "../components/ui/Icon";

function sectionsFor(category: string): string[] {
  if (category === "all") {
    return ["juices", "smoothies", "infused-waters", "tonics"];
  }
  return [category];
}

type ErrorBlockProps = {
  message: string;
};

function ErrorBlock({ message }: ErrorBlockProps) {
  return (
    <div className="rounded-lg bg-error-container text-on-error-container p-space-lg flex items-center gap-space-sm">
      <Icon name="error" className="text-[20px]" />
      <span className="font-body-md text-body-md">{message}</span>
    </div>
  );
}

function DrinksSkeleton() {
  return (
    <div className="flex flex-col gap-margin-lg">
      {[0, 1].map((row) => (
        <div key={row} className="flex flex-col gap-space-lg">
          <div className="h-8 w-64 rounded-full bg-surface-container animate-pulse" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {[0, 1, 2].map((card) => (
              <div
                key={card}
                className="bg-surface-container-lowest rounded-lg shadow-sm overflow-hidden"
              >
                <div className="h-56 w-full bg-surface-container animate-pulse" />
                <div className="p-space-lg flex flex-col gap-space-md">
                  <div className="h-4 w-1/2 rounded-full bg-surface-container animate-pulse" />
                  <div className="h-5 w-3/4 rounded-full bg-surface-container animate-pulse" />
                  <div className="h-16 w-full rounded-2xl bg-surface-container animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function HealthyDrinks() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeRecipe, setActiveRecipe] = useState<DrinkRecipe | null>(null);

  const categoriesQuery = useDrinkCategories();
  const featuredQuery = useFeaturedDrink();
  const sectionsQuery = useDrinkSections();
  const protocolsQuery = useProtocols();

  const allowedSections = sectionsFor(activeCategory);
  const visibleSections = (sectionsQuery.data ?? []).filter((section) =>
    allowedSections.includes(section.id)
  );

  return (
    <main className="w-full bg-surface min-h-[calc(100vh-20rem)]">
      <div className="flex flex-col w-full">
        <DrinksHero
          categories={categoriesQuery.data ?? []}
          activeCategoryId={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {featuredQuery.data && (
          <section className="w-full max-w-[1280px] mx-auto px-gutter-lg pb-margin-lg">
            <FeaturedDrinkCard
              drink={featuredQuery.data}
              onViewRecipe={() => {
                if (featuredQuery.data) setActiveRecipe(featuredQuery.data.recipe);
              }}
            />
          </section>
        )}

        <section className="w-full max-w-[1280px] mx-auto px-gutter-lg pb-margin-lg flex flex-col gap-margin-lg">
          {sectionsQuery.loading && <DrinksSkeleton />}
          {sectionsQuery.error && <ErrorBlock message={sectionsQuery.error} />}
          {!sectionsQuery.loading &&
            !sectionsQuery.error &&
            visibleSections.map((section) => (
              <DrinkSectionBlock
                key={section.id}
                section={section}
                onViewRecipe={(drink) => setActiveRecipe(drink.recipe)}
              />
            ))}
        </section>

        {protocolsQuery.data && (
          <section className="w-full max-w-[1280px] mx-auto px-gutter-lg pb-margin-lg">
            <div className="bg-surface-container-low rounded-lg p-space-lg lg:p-margin-lg">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-md mb-space-lg">
                <div className="flex flex-col gap-space-xs">
                  <span className="font-label-lg text-label-lg text-primary uppercase tracking-wider flex items-center gap-space-xs">
                    <Icon name="biotech" className="text-[18px]" />
                    FitLife Science Hub
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface">
                    Extraction &amp; Storage Protocols
                  </h2>
                </div>
                <div className="flex items-center gap-space-xs">
                  <span className="px-space-md py-space-xs rounded-full bg-surface-container font-label-md text-label-md text-secondary">
                    Updated for 2025 Standards
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
                {protocolsQuery.data.map((protocol) => (
                  <ProtocolCard key={protocol.id} protocol={protocol} />
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="w-full max-w-[1280px] mx-auto px-gutter-lg pb-margin-lg">
          <DrinksCta />
        </section>
      </div>

      {activeRecipe && (
        <RecipeModal recipe={activeRecipe} onClose={() => setActiveRecipe(null)} />
      )}
    </main>
  );
}

export default HealthyDrinks;
