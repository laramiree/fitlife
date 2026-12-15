import { useState } from "react";
import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import RecipeCard from "../components/RecipeCard";
import CallToAction from "../components/CallToAction";
import useRecipes from "../hooks/useRecipes";
import { goals, programs } from "../data/siteData";

function Home() {
  const [selectedGoal, setSelectedGoal] = useState("");
  const [water, setWater] = useState(0);
  const [movedToday, setMovedToday] = useState(false);
  const { recipes, loading, error } = useRecipes();

  function resetTracker() {
    setWater(0);
    setMovedToday(false);
  }

  return (
    <>
      <section className="bg-[#203449] text-white">
        <div className="page-container grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
          <div>
            <p className="eyebrow text-emerald-300">
              YOUR EVERYDAY WELLNESS COMPANION
            </p>
            <h1 className="mt-5">
              Transform your life with{" "}
              <span className="text-emerald-400">FitLife.</span>
            </h1>
            <p className="mt-6 max-w-lg text-slate-300">
              Make healthy living a little simpler. Explore fresh meal ideas,
              approachable workouts, and small habits that fit your day.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="btn" href="#goals">
                Start your journey <span aria-hidden="true">↗</span>
              </a>
              <a
                className="btn border-slate-500 bg-transparent text-white hover:bg-slate-700"
                href="#programs"
              >
                Explore programs
              </a>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-3 border-t border-slate-500/40 pt-6">
              <div>
                <p className="text-xl font-bold text-emerald-300">4</p>
                <p className="mt-1 text-xs text-slate-300">Goals to explore</p>
              </div>
              <div>
                <p className="text-xl font-bold text-emerald-300">3</p>
                <p className="mt-1 text-xs text-slate-300">Simple recipes</p>
              </div>
              <div>
                <p className="text-xl font-bold text-emerald-300">1</p>
                <p className="mt-1 text-xs text-slate-300">Step at a time</p>
              </div>
            </div>
          </div>
          <div className="relative pb-5 pl-4">
            <img
              src="/images/hero.jpg"
              alt="A person lifting a barbell in a gym"
              className="h-[370px] w-full rounded-3xl object-cover sm:h-[440px]"
              width="1000"
              height="1200"
              fetchPriority="high"
            />
            <div className="absolute bottom-0 left-0 rounded-2xl border border-white/15 bg-slate-900 px-6 py-4 shadow-lg">
              <span className="text-xs text-emerald-300">
                YOUR DAILY REMINDER
              </span>
              <p className="mt-1 font-bold">Progress starts with showing up.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="goals" className="page-container py-16">
        <SectionTitle
          label="TAILORED TO YOUR EVERYDAY"
          title="Choose your goal"
          text="There is more than one way to feel your best. What would you like to work on?"
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {goals.map((goal) => (
            <article
              key={goal.title}
              className={`card ${selectedGoal === goal.title ? "border-emerald-500 bg-emerald-50" : ""}`}
            >
              <span className="icon-box" aria-hidden="true">
                {goal.icon}
              </span>
              <h3>{goal.title}</h3>
              <p className="muted mb-5 mt-3 text-sm">{goal.text}</p>
              <button
                className="text-link text-sm"
                onClick={() => setSelectedGoal(goal.title)}
                aria-pressed={selectedGoal === goal.title}
              >
                {selectedGoal === goal.title ? "Selected ✓" : "Select goal →"}
              </button>
            </article>
          ))}
        </div>
        <div className="mt-5 min-h-8 text-center text-sm" aria-live="polite">
          {selectedGoal && (
            <p>
              Your goal: <strong>{selectedGoal}</strong>.{" "}
              <Link className="text-link" to="/contact">
                Let’s plan your next step →
              </Link>
            </p>
          )}
        </div>
      </section>

      <section className="bg-white/50 py-14">
        <div className="page-container">
          <SectionTitle
            label="HOW IT WORKS"
            title="Small steps. Real possibilities."
            text="Keep your routine simple enough to come back to tomorrow."
          />
          <div className="grid gap-5 md:grid-cols-3">
            <article className="card">
              <span className="icon-box">01</span>
              <h3>Choose a direction</h3>
              <p className="muted mt-3 text-sm">
                Start with one goal that matters to you and fits your current
                routine.
              </p>
            </article>
            <article className="card">
              <span className="icon-box">02</span>
              <h3>Find your rhythm</h3>
              <p className="muted mt-3 text-sm">
                Try a simple meal idea or a workout at a pace that feels
                comfortable.
              </p>
            </article>
            <article className="card">
              <span className="icon-box">03</span>
              <h3>Keep showing up</h3>
              <p className="muted mt-3 text-sm">
                Notice the little wins. Consistency starts with manageable daily
                actions.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section id="recipes" className="page-container py-16">
        <SectionTitle
          label="NUTRITION & VITALITY"
          title="Fresh ideas for your table"
          text="Everyday ingredients. Simple preparation. Something good to look forward to."
        />
        {loading && (
          <p role="status" className="card text-center">
            Loading recipes…
          </p>
        )}
        {error && (
          <p role="alert" className="notice">
            {error}
          </p>
        )}
        {!loading && !error && recipes.length === 0 && (
          <p className="card text-center">New recipes are coming soon.</p>
        )}
        <div className="grid gap-6 md:grid-cols-3">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>

      <section id="programs" className="bg-white/50 py-16">
        <div className="page-container">
          <SectionTitle
            label="FIND YOUR STARTING POINT"
            title="Move in a way that works for you"
            text="Three simple starting points for building a more active routine."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {programs.map((program, index) => (
              <article
                key={program.name}
                className={`card flex flex-col ${index === 1 ? "border-slate-700 bg-[#203449] text-white" : ""}`}
              >
                <div className="flex flex-wrap justify-between gap-2 text-xs">
                  <span
                    className={
                      index === 1 ? "text-emerald-300" : "text-emerald-700"
                    }
                  >
                    {program.tag}
                  </span>
                  <span>{program.weeks}</span>
                </div>
                <h3 className="mt-5">{program.name}</h3>
                <p
                  className={`mb-5 mt-3 text-sm ${index === 1 ? "text-slate-300" : "muted"}`}
                >
                  {program.text}
                </p>
                <dl className="mt-auto space-y-2 rounded-xl bg-slate-400/10 p-4 text-sm">
                  <div className="flex justify-between gap-3">
                    <dt>Frequency</dt>
                    <dd>{program.frequency}</dd>
                  </div>
                  <div className="flex justify-between gap-3">
                    <dt>Equipment</dt>
                    <dd>{program.equipment}</dd>
                  </div>
                </dl>
                <details className="mt-5 text-sm">
                  <summary
                    className={
                      index === 1 ? "font-bold text-emerald-300" : "text-link"
                    }
                  >
                    View program outline
                  </summary>
                  <p className="mt-3">{program.details}</p>
                  <Link className="mt-3 inline-block underline" to="/contact">
                    Ask about this program →
                  </Link>
                </details>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="tracker" className="page-container py-16">
        <div className="dark-panel grid items-center gap-8 md:grid-cols-2">
          <div>
            <p className="eyebrow text-emerald-300">YOUR DAILY CHECK-IN</p>
            <h2 className="mt-4">
              Little habits,
              <br />a little more progress.
            </h2>
            <p className="mt-5 text-slate-300">
              Take a moment to check in with your day. A short walk or a glass
              of water can be a small win.
            </p>
            <p className="mt-5 text-xs text-slate-400">
              A quick practice tracker. It resets when you leave this page or
              refresh.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <h3 className="text-lg">Today’s small wins</h3>
            <div className="mt-5 flex items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <p className="text-sm text-slate-300">Water log</p>
                <p
                  className="mt-1 text-3xl font-bold text-emerald-300"
                  aria-live="polite"
                >
                  {water}{" "}
                  <span className="text-sm font-normal">glasses logged</span>
                </p>
              </div>
              <button
                className="btn px-4 py-2"
                onClick={() => setWater(water + 1)}
                aria-label="Log one glass of water"
              >
                +1 glass
              </button>
            </div>
            <label className="mb-0 mt-5 flex items-center gap-3 font-normal">
              <input
                type="checkbox"
                checked={movedToday}
                onChange={(e) => setMovedToday(e.target.checked)}
              />
              I made time to move today.
            </label>
            {movedToday && (
              <p role="status" className="mt-3 text-sm text-emerald-300">
                A small win worth celebrating ✓
              </p>
            )}
            <button
              className="mt-5 text-xs text-slate-300 underline"
              onClick={resetTracker}
            >
              Reset check-in
            </button>
          </div>
        </div>
      </section>
      <CallToAction />
    </>
  );
}

export default Home;
