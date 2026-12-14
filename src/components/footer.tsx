import { Link } from "react-router";
function Footer() {
  return (
    <footer className="bg-slate-950 px-4 py-10 text-left text-white md:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2">
        <div>
          <Link to="/" className="text-2xl font-bold">
            <span className="text-green-400">ϟ</span> FitLife
          </Link>

          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-300">
            Explore whole foods, discover healthy recipes, and
            build everyday habits that support your goals.
          </p>
        </div>

        <div className="md:justify-self-end">
          <h2 className="font-bold">Food & Nutrition</h2>

          <div className="mt-4 flex flex-col items-start gap-3 text-sm text-slate-300">
            <Link to="/food" className="hover:text-green-400">
              Healthy Food
            </Link>

            <Link to="/recipes" className="hover:text-green-400">
              Healthy Recipes
            </Link>
          </div>
        </div>
      </div>

      <p className="mx-auto mt-8 max-w-7xl border-t border-slate-700 pt-5 text-sm text-slate-400">
        © FitLife. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;