import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="page-container grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-2">
          <Link className="logo text-white" to="/">
            <span aria-hidden="true">ϟ</span> FitLife
          </Link>
          <p className="mt-4 max-w-sm text-sm">
            Balanced nutrition, simple workouts, and small steps toward a
            healthier everyday.
          </p>
          <p className="mt-4 text-xs text-slate-400">
            A university web project. General wellness information.
          </p>
        </div>
        <div>
          <h2 className="footer-title">Explore</h2>
          <Link className="footer-link" to="/">
            Home
          </Link>
          <Link className="footer-link" to="/#recipes">
            Healthy recipes
          </Link>
          <Link className="footer-link" to="/#programs">
            Workout programs
          </Link>
          <Link className="footer-link" to="/#tracker">
            Daily habits
          </Link>
        </div>
        <div>
          <h2 className="footer-title">About & support</h2>
          <Link className="footer-link" to="/about">
            About us
          </Link>
          <Link className="footer-link" to="/contact">
            Contact us
          </Link>
          <Link className="footer-link" to="/contact#faq">
            Common questions
          </Link>
        </div>
      </div>
      <div className="page-container border-t border-slate-700 py-5 text-xs">
        © {new Date().getFullYear()} FitLife · Built for our web course.
      </div>
    </footer>
  );
}

export default Footer;
