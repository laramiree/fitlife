import { useEffect, useState } from 'react'
import useWorkouts from '../hooks/useWorkouts'
import FitnessHero from '../components/exercises/FitnessHero'
import HealthPillars from '../components/exercises/HealthPillars'
import WorkoutCategories from '../components/exercises/WorkoutCategories'
import { FeaturedWorkout, PlanInvitation } from '../components/exercises/WorkoutHighlights'
import FitnessGuide from '../components/exercises/FitnessGuide'
import FitnessDialog from '../components/FitnessDialog'
import Assessment from '../components/Assessment'

export default function FitnessExercises() {
  const { workouts, loading, error } = useWorkouts()
  const [assessing, setAssessing] = useState(false)
  const featured = workouts.find((workout) => workout.featured)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  function closeAssessment() {
    setAssessing(false)
  }

  return (
    <main className="fitness w-full bg-surface text-on-surface antialiased min-h-screen">
      <div className="flex flex-col w-full">
        <FitnessHero onAssess={() => setAssessing(true)} />
        <HealthPillars />
        <WorkoutCategories workouts={workouts} loading={loading} error={error} />
        <FeaturedWorkout featured={featured} />
        <PlanInvitation />
        <FitnessGuide />
      </div>
      {assessing && (
        <FitnessDialog onClose={closeAssessment}>
          <Assessment onClose={closeAssessment} />
        </FitnessDialog>
      )}
    </main>
  )
}
