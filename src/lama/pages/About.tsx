import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import CallToAction from "../components/CallToAction";
import { pillars, team } from "../data/siteData";

function About() {
  return (
    <>
      <section className="bg-[#111b2d] text-white">
        <div className="page-container py-16 text-center md:py-20">
          <p className="eyebrow text-emerald-300">WHO WE ARE & WHY WE EXIST</p>
          <h1 className="mx-auto mt-5 max-w-4xl">
            Helping every body build a{" "}
            <span className="text-emerald-400">healthier, stronger life.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-slate-300">
            We bring food, movement, and everyday habits together in one
            welcoming place.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl bg-white/5 px-3 py-5"
              >
                <p className="font-bold text-emerald-300">{pillar.icon}</p>
                <p className="mt-2 text-sm">{pillar.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="page-container grid gap-6 py-14 md:grid-cols-2">
        <article className="card border-t-4 border-t-emerald-300">
          <p className="eyebrow">OUR FOUNDATION</p>
          <h2 className="mt-4">Our mission</h2>
          <p className="muted mt-5">
            Make healthy habits feel more practical and approachable for
            students and busy people.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            <li>✓ Clear meal and movement ideas.</li>
            <li>✓ Options for different starting points.</li>
            <li>✓ Small changes that fit real routines.</li>
          </ul>
        </article>
        <article className="card border-t-4 border-t-sky-300">
          <p className="eyebrow">OUR DIRECTION</p>
          <h2 className="mt-4">Our vision</h2>
          <p className="muted mt-5">
            A future where taking care of yourself feels enjoyable, flexible,
            and possible in everyday life.
          </p>
          <ul className="mt-6 space-y-3 text-sm">
            <li>✓ Progress at your own pace.</li>
            <li>✓ A balanced approach to food and fitness.</li>
            <li>✓ Encouragement to keep learning.</li>
          </ul>
        </article>
      </section>

      <section className="bg-[#eef3ff] py-14">
        <div className="page-container">
          <SectionTitle
            label="OUR APPROACH"
            title="Four pillars. One everyday routine."
            text="The different parts of wellbeing work together."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar) => (
              <article className="card" key={pillar.title}>
                <span className="icon-box">{pillar.icon}</span>
                <h3>{pillar.title}</h3>
                <p className="muted mt-4 text-sm">{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="page-container py-16">
        <SectionTitle
          label="FOOD + MOVEMENT"
          title="Better together, every day"
          text="Make time for both nourishment and activity, in a way that suits you."
        />
        <div className="grid gap-6 md:grid-cols-2">
          <article className="card overflow-hidden p-0">
            <img
              src="/images/veggie-bowl.jpg"
              alt="A colorful bowl of fresh vegetables"
              className="h-64 w-full object-cover"
              loading="lazy"
              width="700"
              height="460"
            />
            <div className="p-7">
              <p className="eyebrow">NOURISH YOUR DAY</p>
              <h3 className="mt-3">Why nutrition matters</h3>
              <p className="muted mt-4">
                Varied meals help supply the energy and nutrients our bodies
                need. Start with simple ingredients and foods you enjoy.
              </p>
              <Link
                className="text-link mt-5 inline-block text-sm"
                to="/#recipes"
              >
                Find a fresh idea →
              </Link>
            </div>
          </article>
          <article className="card overflow-hidden p-0">
            <img
              src="/images/movement.jpg"
              alt="A gym with strength training equipment"
              className="h-64 w-full object-cover"
              loading="lazy"
              width="700"
              height="460"
            />
            <div className="p-7">
              <p className="eyebrow">MAKE ROOM TO MOVE</p>
              <h3 className="mt-3">Why movement matters</h3>
              <p className="muted mt-4">
                Regular activity supports everyday fitness. Walking, stretching,
                and strength exercises can all be part of a routine.
              </p>
              <Link
                className="text-link mt-5 inline-block text-sm"
                to="/#programs"
              >
                Explore movement ideas →
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-[#eef3ff] py-14">
        <div className="page-container">
          <SectionTitle
            label="PEOPLE BEHIND THE IDEA"
            title="A friendlier approach to wellbeing"
            text="Meet the example wellness team in our FitLife concept."
          />
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {team.map((person) => (
              <article className="card text-center" key={person.name}>
                <img
                  src={person.image}
                  alt={`${person.name}, example team member`}
                  className="mx-auto h-24 w-24 rounded-full object-cover"
                  loading="lazy"
                  width="120"
                  height="120"
                />
                <p className="mt-4 text-xs text-emerald-700">{person.role}</p>
                <h3 className="mt-2">{person.name}</h3>
              </article>
            ))}
          </div>
          <p className="muted mt-5 text-center text-xs">
            Sample names and stock photos for a university project.
          </p>
        </div>
      </section>
      <CallToAction title="Join the movement, one step at a time" />
    </>
  );
}

export default About;
