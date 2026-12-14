import { Link } from "react-router-dom";
import Icon from "../ui/Icon";

const exploreLinks = [
  { label: "Healthy Food", to: "/meal-planner" },
  { label: "Recipes", to: "/meal-planner" },
  { label: "Meal Planner", to: "/meal-planner" },
  { label: "Nutrition Guide", to: "/nutrition-guide" },
  { label: "Healthy Drinks", to: "/healthy-drinks" },
  { label: "Workouts", to: "/meal-planner" },
];

const companyLinks = ["About Us", "Careers", "Community", "Press"];
const supportLinks = ["Help Center", "Contact Us", "Privacy Policy", "Terms of Service"];

function Footer() {
  return (
    <footer className="w-full bg-inverse-surface text-secondary-fixed-dim border-t border-secondary/20">
      <div className="w-full max-w-[1280px] mx-auto px-gutter-lg pt-margin-lg pb-margin">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-gutter-lg pb-margin-lg">
          <div className="lg:col-span-2 flex flex-col gap-space-md">
            <Link to="/meal-planner" className="flex items-center gap-space-xs">
              <Icon name="bolt" className="text-primary-container text-headline-md" />
              <span className="text-headline-md font-bold tracking-tight text-on-primary">
                Fit<span className="text-primary-container">Life</span>
              </span>
            </Link>
            <p className="text-body-md max-w-sm">
              Empowering healthier lives through balanced nutrition, science-backed training, and
              habit tracking.
            </p>
          </div>

          <div className="flex flex-col gap-space-sm">
            <h3 className="text-label-lg text-on-primary uppercase tracking-wider">Explore</h3>
            <ul className="flex flex-col gap-space-xs text-body-sm">
              {exploreLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="hover:text-on-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-space-sm">
            <h3 className="text-label-lg text-on-primary uppercase tracking-wider">Company</h3>
            <ul className="flex flex-col gap-space-xs text-body-sm">
              {companyLinks.map((label) => (
                <li key={label}>
                  <span className="hover:text-on-primary transition-colors">{label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-space-sm">
            <h3 className="text-label-lg text-on-primary uppercase tracking-wider">Support</h3>
            <ul className="flex flex-col gap-space-xs text-body-sm">
              {supportLinks.map((label) => (
                <li key={label}>
                  <span className="hover:text-on-primary transition-colors">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-margin border-t border-secondary/20">
          <p className="text-body-sm">
            © 2025 FitLife Technologies Inc. All rights reserved. Empowering everyday physical
            conditioning.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
