import { useEffect, useState } from "react";
import FoodHeader from "./components/healthy-food/FoodHeader";
import Fats from "./components/healthy-food/Fats";
import Grains from "./components/healthy-food/grains";
import PlateBalance from "./components/healthy-food/PlateBalance";
import Vegetables from "./components/healthy-food/Vegatebles";
import Fruits from "./components/healthy-food/Fruits";
import type { Fruit } from "./components/healthy-food/Fruits";
import Proteins from "./components/healthy-food/proteins";
function HealthyFood() {
  const [search, setSearch] = useState("");
  const [selectedfilter, setselectedfilter] = useState("All foods");
  const [fruits, setFruits] = useState<Fruit[]>([]);
  useEffect(function () {
    async function getFoods() {
      try {
        const response = await fetch("https://6b1c528e7373e3cd83ec9c78.mockapi.io/recipes"
        );
        if (!response.ok) {
          throw new Error("HTTP error: " + response.status);
        }
        const data = await response.json();
        const fruitData = data.filter(function (item: Fruit) {
          return (
            item.recordType === "food" && item.category === "Fruits"  );
        });
        setFruits(fruitData);
      } catch (error) { console.log("Error", error);
      }  }  getFoods(); }, []);
  return (
    <main className="healthy-food-page w-full bg-stone-50 text-slate-900">
      <FoodHeader
        title="The Essential Guide to Whole,"
        description="explore essential food categories curated by registered dietitians to boost baseline vitality,promote deep cellular recovery,and fuel everyday physical conditioning"
        search={search}
        onSearchChange={setSearch}
        selectedfilter={selectedfilter}
        onfilterchange={setselectedfilter}/>
      <PlateBalance />
      < Fruits fruits={fruits} search={search} selectedfilter={selectedfilter}/>
      <Vegetables search={search} selectedfilter={selectedfilter}/>
      <Proteins search={search}    selectedfilter={selectedfilter}  />
      <Grains search={search} selectedfilter={selectedfilter}  />
      <Fats  search={search} selectedfilter={selectedfilter} />
      <section className="food-swaps px-4 py-8 text-left md:px-8">
        <h2 className="font-serif text-2xl font-bold text-slate-900">
          smart food swaps Guide
      </h2>
        <p className="mt-2 text-sm text-slate-600">
          Simple ingredient shifts that exponentially increase nutrient
          density,eliminate metabolic inflammatory triggers,and stabilize
          daily systained energy
        </p>
        <div className="swaps-grid mt-6 grid gap-5 md:grid-cols-3">
          <article className="card-upgrade rounded-xl border border-stone-200 bg-white p-5">
            <h3 className="mb-4 font-bold text-slate-900">
              Carb upgrade
            </h3>
            <div className="swap-before rounded-lg bg-red-50 p-3">
              <h4 className="text-sm font-semibold text-red-800">
                Instead of:White Refined Bread
              </h4>
              <p className="mt-2 text-sm text-slate-600">
                High GI(75+),stripped endosperm, triggers insulin surges
                & mid-afternoon energy drop
              </p>
            </div>
            <p className="my-3 text-center text-xl text-green-700"> ↓</p>
            <div className="swap-after rounded-lg bg-green-50 p-3">
              <h4 className="text-sm font-semibold text-green-800">
                Choose:sprouted sourdough
              </h4>
              <p className="mt-2 text-sm text-slate-600">
                Naturally fermented lactobacillus reduces phytic acid
                lowers GI to approximately 53,easy on digestion
              </p>
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Tip:Look for long ferment(24h+) sourdough starters
            </p>
          </article>
          <article className="card-upgrade rounded-xl border border-stone-200 bg-white p-5">
            <h3 className="mb-4 font-bold text-slate-900">
              Fat & Dressing Upgrade
            </h3>
            <div className="swap-before rounded-lg bg-red-50 p-3">
              <h4 className="text-sm font-semibold text-red-800">
                Instead of:Sugary Botteled Ranch/Dressings
              </h4>
              <p className="mt-2 text-sm text-slate-600">
                Loaded with high Omega-6 soybean oil,corn syrup,
                preservatives,and oxidized fats
              </p>
            </div>
            <p className="my-3 text-center text-xl text-green-700"> ↓</p>
            <div className="swap-after rounded-lg bg-green-50 p-3">
              <h4 className="text-sm font-semibold text-green-800">
                Choose:EVOO & Lemon Emulsion
              </h4>
              <p className="mt-2 text-sm text-slate-600">
                Unrefined cold pressed olive oil,raw citrus sea
                salt,crushed garlic loaded with oleocanthal
              </p>
            </div>
            <p className="mt-4 text-xs text-slate-500">
 Tip:Whisk in i tsp Dijon mustrad for natural enulksion
            </p>
          </article>
          <article className="card-upgrade rounded-xl border border-stone-200 bg-white p-5">
            <h3 className="mb-4 font-bold text-slate-900">
              Hydration Upgrade
            </h3>
            <p className="mb-3 text-xs text-green-800">
              Clean Osmosis
            </p>
            <div className="swap-before rounded-lg bg-red-50 p-3">
              <h4 className="text-sm font-semibold text-red-800">
                Instead of: Sodas & Energy Drinks
              </h4>
              <p className="mt-2 text-sm text-slate-600">
                39g+ liquid high fructose syrup, artificial dyes,
                phosphoric acid bone demineralization.
              </p>
            </div>
            <p className="my-3 text-center text-xl text-green-700"> ↓  </p>
            <div className="swap-after rounded-lg bg-green-50 p-3">
              <h4 className="text-sm font-semibold text-green-800">
                Choose: Electrolyte Botanical Infusion
              </h4>
              <p className="mt-2 text-sm text-slate-600">
                Cold steeped hibiscus, mint, magnesium malate pinch,and
                raw lime providing cellular hydration.
              </p>
            </div>
            <p className="swap-tip mt-4 text-xs text-slate-500">
              Tip: Steep cold in fridge overnight for smooth aromatic
              extract.
            </p>
          </article>
        </div>
      </section>
      <section className="recipe-banner mx-4 my-8 flex flex-col gap-6 rounded-2xl bg-slate-950 p-8 text-left text-white md:mx-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-bold text-green-400">
            FROM GROCERY CART TO KITCHEN COUNTER
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-white">
            Ready to Cook With Whole Foods?
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-300">
            Transform these nutrient-dense staples into mouthwatering,
            chef-curated meals. Every recipe contains verified macro
            distributions, preparation timelines, and dietary tags.
          </p>
        </div>
        <a  href="/recipes"  className="recipe-link shrink-0 self-start rounded-full bg-green-500 px-6 py-3 text-sm font-bold text-slate-950 md:self-auto">
          Browse Healthy Recipes →
        </a>
         </section>
    </main>
  );
}
export default HealthyFood;