import { Link } from "react-router-dom";

function CallToAction({
  title = "Start your healthier journey today",
}: {
  title?: string;
}) {
  return (
    <section className="page-container py-12">
      <div className="dark-panel text-center">
        <p className="eyebrow text-emerald-300">A LITTLE PROGRESS, EVERY DAY</p>
        <h2 className="mt-3">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-300">
          Make room for balanced meals, movement you enjoy, and habits that fit
          your life.
        </p>
        <Link className="btn mt-6" to="/contact">
          Let’s get started <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}

export default CallToAction;
