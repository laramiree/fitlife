import Icon from "../ui/Icon";

function DrinksCta() {
  return (
    <div className="relative bg-inverse-surface rounded-lg p-space-lg lg:p-margin-lg overflow-hidden text-on-primary shadow-xl">
      <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-primary-container/20 blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center relative z-10">
        <div className="lg:col-span-8 flex flex-col gap-space-sm">
          <span className="inline-flex items-center gap-space-xs text-primary-container font-label-lg text-label-lg uppercase tracking-wider">
            <Icon name="chevron_forward" className="text-[18px]" />
            Complete Nutrition Architecture
          </span>
          <h2 className="font-headline-lg text-headline-lg text-on-primary tracking-tight">
            Pair Your Drinks with FitLife Meal Plans
          </h2>
          <p className="font-body-md text-body-md text-secondary-fixed-dim max-w-xl">
            Beverages perform best when synchronized with whole food nutrition.
            Sync these hydration recipes directly to your FitLife Weekly Meal
            Planner for real-time calorie and hydration tracking.
          </p>
        </div>

        <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-space-md">
          <button
            type="button"
            className="w-full sm:w-auto text-center bg-primary-container text-on-primary font-label-lg text-label-lg rounded-full px-gutter py-space-md hover:brightness-110 active:scale-95 transition-all shadow-md flex items-center justify-center gap-space-xs"
          >
            <Icon name="calendar_month" className="text-[20px]" />
            Open Weekly Meal Planner
          </button>
          <span className="text-secondary-fixed-dim font-label-md text-label-md">
            Seamless auto-sync to your calorie diary
          </span>
        </div>
      </div>
    </div>
  );
}

export default DrinksCta;
