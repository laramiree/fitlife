import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Icon from "../ui/Icon";

type NavItem = {
  label: string;
  to?: string;
  icon: string;
};

type NavGroup = {
  label: string;
  items: NavItem[];
};

/** Same information architecture as the Stitch header, only the three
 *  implemented pages actually navigate — the rest keep the design's placeholders. */
const navGroups: NavGroup[] = [
  {
    label: "Food & Nutrition",
    items: [
      { label: "Healthy Food", icon: "restaurant" },
      { label: "Healthy Recipes", icon: "menu_book" },
      { label: "Weekly Meal Planner", to: "/meal-planner", icon: "calendar_month" },
      { label: "Nutrition Guide", to: "/nutrition-guide", icon: "vital_signs" },
      { label: "Healthy Drinks", to: "/healthy-drinks", icon: "local_cafe" },
    ],
  },
  {
    label: "Fitness",
    items: [
      { label: "Fitness & Exercises", icon: "fitness_center" },
      { label: "Workout Plans", icon: "sports_gymnastics" },
    ],
  },
  {
    label: "Lifestyle",
    items: [
      { label: "Daily Activity Tracker", icon: "directions_run" },
      { label: "Healthy Lifestyle Tips", icon: "eco" },
    ],
  },
  {
    label: "About & Support",
    items: [
      { label: "About Us", icon: "info" },
      { label: "Contact Us", icon: "mail" },
      { label: "FAQ", icon: "help" },
    ],
  },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  const isGroupActive = (group: NavGroup) =>
    group.items.some((item) => item.to && pathname.startsWith(item.to));

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-inverse-surface border-b border-secondary/20">
      <div className="h-20 w-full max-w-[1280px] mx-auto px-gutter-lg flex items-center justify-between gap-gutter">
        <Link to="/meal-planner" className="flex items-center gap-space-xs shrink-0">
          <Icon name="bolt" className="text-primary-container text-headline-md" />
          <span className="text-headline-md font-bold tracking-tight text-on-primary">
            Fit<span className="text-primary-container">Life</span>
          </span>
        </Link>

        <nav className="hidden xl:flex items-center gap-1">
          <NavLink
            to="/meal-planner"
            className="px-3 py-2 text-label-lg text-slate-300 hover:text-white transition-colors"
          >
            Home
          </NavLink>

          {navGroups.map((group) => (
            <div key={group.label} className="relative group">
              <button
                type="button"
                className={`px-4 py-2 text-label-lg rounded-full flex items-center gap-1.5 transition-colors ${
                  isGroupActive(group)
                    ? "bg-primary-container text-white shadow-sm"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {group.label}
                <Icon name="expand_more" className="text-[16px]" />
              </button>

              <div className="absolute left-0 top-full pt-2 hidden group-hover:block z-50 min-w-[220px]">
                <div className="bg-slate-900 border border-slate-800 rounded-lg shadow-float p-1 flex flex-col gap-1">
                  {group.items.map((item) =>
                    item.to ? (
                      <NavLink
                        key={item.label}
                        to={item.to}
                        className={({ isActive }) =>
                          `px-3 py-2 rounded text-label-md flex items-center gap-2 transition-colors ${
                            isActive
                              ? "bg-emerald-500/20 text-white font-semibold"
                              : "text-slate-300 hover:text-white hover:bg-slate-800"
                          }`
                        }
                      >
                        <Icon name={item.icon} className="text-[16px] text-emerald-500" />
                        {item.label}
                      </NavLink>
                    ) : (
                      <span
                        key={item.label}
                        className="px-3 py-2 rounded text-label-md text-slate-300 flex items-center gap-2"
                      >
                        <Icon name={item.icon} className="text-[16px] text-emerald-500" />
                        {item.label}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          ))}
        </nav>

        <div className="hidden xl:flex items-center gap-space-md shrink-0">
          <button
            type="button"
            className="bg-primary-container text-on-primary text-label-lg rounded-full px-gutter py-space-sm hover:brightness-110 active:scale-95 transition-all shadow-sm"
          >
            Get Started
          </button>
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center relative">
            <Icon name="person" className="text-on-primary text-[18px]" />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-primary-container border-2 border-inverse-surface" />
          </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label="Toggle navigation"
          className="xl:hidden text-on-primary p-2"
        >
          <Icon name={mobileOpen ? "close" : "menu"} className="text-[26px]" />
        </button>
      </div>

      {mobileOpen && (
        <div className="xl:hidden bg-inverse-surface border-t border-secondary/20 px-gutter py-space-md flex flex-col gap-space-md max-h-[70vh] overflow-y-auto">
          {navGroups.map((group) => (
            <div key={group.label} className="flex flex-col gap-space-xs">
              <span className="text-label-md uppercase tracking-wider text-slate-400">
                {group.label}
              </span>
              {group.items.map((item) =>
                item.to ? (
                  <NavLink
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-2 text-label-lg ${
                        isActive ? "text-primary-container font-semibold" : "text-slate-300"
                      }`
                    }
                  >
                    <Icon name={item.icon} className="text-[16px]" />
                    {item.label}
                  </NavLink>
                ) : (
                  <span
                    key={item.label}
                    className="flex items-center gap-2 text-label-lg text-slate-300"
                  >
                    <Icon name={item.icon} className="text-[16px]" />
                    {item.label}
                  </span>
                )
              )}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;
