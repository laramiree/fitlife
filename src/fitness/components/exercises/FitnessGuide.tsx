import { Link } from 'react-router-dom'
import FAQItem from '../FAQItem'

const tips = [
  {
    number: '01',
    title: 'Lock in the Same Daily Time Window',
    text: 'Anchor exercise to an existing ritual (e.g. immediately after morning coffee or before your evening shower) to eliminate decision fatigue.',
  },
  {
    number: '02',
    title: 'Prioritize Showing Up Over Intensity',
    text: 'On low-energy days, complete a gentle 10-minute mobility sequence instead of skipping altogether. The neural pathway remains primed.',
  },
  {
    number: '03',
    title: 'Progressive Overload Through Tiny Increments',
    text: 'Add one repetition, 5 seconds of time under tension, or 1% more depth per week. Compounded micro-gains prevent overuse strains.',
  },
  {
    number: '04',
    title: 'Celebrate Recovery with Equal Respect',
    text: 'Muscle protein synthesis and neurological adaptations occur during deep sleep and resting states, not while you sweat.',
  },
]

const questions = [
  {
    question: 'How many days per week should a beginner train?',
    answer:
      'We suggest starting with 3 non-consecutive days (e.g., Monday, Wednesday, Friday) of 20 to 30-minute balanced full-body sessions. This allows optimal tendon recovery while cultivating habit cadence.',
  },
  {
    question: 'Do I need gym equipment to see tangible body recomposition?',
    answer:
      'No. Calisthenics leverages mechanical leverage variations, isometric pauses, and tempo modulation to generate significant muscular mechanical tension equal to medium barbell work.',
  },
  {
    question: 'What is the difference between flexibility and mobility?',
    answer:
      'Flexibility is the passive length of a relaxed muscle tendon unit, whereas mobility is your active neurological ability to express strength and control through a full joint range.',
  },
  {
    question: 'Should I do cardio before or after resistance workouts?',
    answer:
      'If your primary goal is strength and posture, perform resistance work first while your glycogen stores and nervous system are freshest. Perform cardio afterward or during separate sessions.',
  },
]

export default function FitnessGuide() {
  return (
    <section className="w-full py-margin-lg bg-surface-container-low">
      <div className="max-w-[1280px] mx-auto px-gutter-sm sm:px-gutter md:px-gutter-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
          <div className="lg:col-span-6 flex flex-col gap-space-md">
            <div>
              <span className="text-label-md uppercase tracking-wider text-primary font-bold">
                Habit Formation
              </span>
              <h2 className="text-headline-lg-mobile sm:text-headline-lg font-bold text-on-surface mt-1">
                4 Rules for Lasting Consistency
              </h2>
              <p className="text-body-md text-on-surface-variant mt-1">
                Motivation initiates action, but environmental design and predictable systems sustain
                long-term physiological change.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {tips.map((tip) => (
                <div
                  key={tip.number}
                  className="bg-surface-container-lowest p-4 rounded-2xl shadow-sm flex items-start gap-4"
                >
                  <div className="w-9 h-9 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center font-bold text-label-lg flex-shrink-0">
                    {tip.number}
                  </div>
                  <div>
                    <h3 className="text-label-lg font-bold text-on-surface">{tip.title}</h3>
                    <p className="text-body-sm text-on-surface-variant mt-0.5">{tip.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col gap-space-md">
            <div>
              <span className="text-label-md uppercase tracking-wider text-tertiary font-bold">
                Frequently Asked Questions
              </span>
              <h2 className="text-headline-lg-mobile sm:text-headline-lg font-bold text-on-surface mt-1">
                Common Questions Answered
              </h2>
              <p className="text-body-md text-on-surface-variant mt-1">
                Have doubts on starting your routine? Check our most frequent training questions.
              </p>
            </div>
            <div className="flex flex-col gap-3" id="fitness-faq-group">
              {questions.map((item, index) => (
                <FAQItem
                  key={item.question}
                  question={item.question}
                  answer={item.answer}
                  initiallyOpen={index === 0}
                />
              ))}
            </div>
            <div className="pt-2">
              <Link
                className="inline-flex items-center gap-1.5 text-primary hover:text-on-primary-container text-label-lg font-semibold"
                to="/fitness/plans"
              >
                <span>Explore Workout Plans</span>
                <span className="material-symbols-outlined text-[16px]!">arrow_forward</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
