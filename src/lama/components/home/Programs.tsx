import type { HomeProgress } from '../../hooks/useHomeProgress'
import type { Program } from '../../types/home'
import ProgramCard from './ProgramCard'
import PageStatus from '../PageStatus'
import SectionTitle from '../SectionTitle'

export default function Programs({
  programs,
  status,
  progress,
}: {
  progress: HomeProgress
  programs: Program[]
  status: string
}) {
  return (
    <section className="w-full bg-surface py-space-xl" id="programs">
      <div className="max-w-7xl mx-auto px-gutter-lg max-[389px]:px-5">
        <SectionTitle
          label="ENGINEERED FOR EVERY FITNESS LEVEL"
          title="Signature Workout Programs"
          text="From gym novices to seasoned powerlifters, discover structured progressive routines that eliminate guesswork."
        />
        <PageStatus status={status} count={programs.length} label="programs" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-space-lg">
          {programs.map((item) => (
            <ProgramCard
              key={item.id}
              program={item}
              completed={progress.sessions[item.id] ?? []}
              setCompleted={(items) => progress.setCompleted(item.id, items)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
