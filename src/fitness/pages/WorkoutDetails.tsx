import { Link, useParams } from 'react-router-dom'
import useWorkouts from '../hooks/useWorkouts'
import WorkoutSession from '../components/details/WorkoutSession'
import { WarmUp, MainCircuit, CoolDown, SafetyRules } from '../components/details/WorkoutSteps'
import WorkoutRecommendations from '../components/details/WorkoutRecommendations'

type Props = {
  bookmarks: string[]
  setBookmarks: (ids: string[]) => void
}

export default function WorkoutDetails({ bookmarks, setBookmarks }: Props) {
  const { id } = useParams()
  const { workouts, loading, error } = useWorkouts()

  const workout = workouts.find((item) => item.id === id)
  if (loading)
    return (
      <div className="fitness p-8" role="status">
        Loading workout…
      </div>
    )
  if (error || !workout)
    return (
      <div className="fitness p-8">
        <p role="alert">{error ? 'Could not load workouts.' : 'Workout not found.'}</p>
        <Link className="text-primary" to="/fitness">
          Back to Fitness & Exercises
        </Link>
      </div>
    )

  const saved = bookmarks.includes(workout.id)
  const recommendations = workouts.filter((item) => item.id !== id && item.calories > 0).slice(0, 3)

  function toggleSave() {
    if (!id) return
    if (saved) setBookmarks(bookmarks.filter((value) => value !== id))
    else setBookmarks([...bookmarks, id])
  }

  return (
    <div className="fitness w-full bg-surface text-on-surface antialiased min-h-screen">
      <title>{workout.title + ' | FitLife'}</title>
      <div className="flex flex-col w-full">
        <div
          key={workout.id}
          className="w-full max-w-[1280px] mx-auto px-gutter-sm sm:px-gutter md:px-gutter-lg py-margin md:py-margin-lg flex flex-col gap-margin md:gap-margin-lg"
        >
          <WorkoutSession workout={workout} saved={saved} toggleSave={toggleSave} />
          <WarmUp workout={workout} />
          <MainCircuit workout={workout} />
          <CoolDown workout={workout} />
          <SafetyRules />
          <WorkoutRecommendations recommendations={recommendations} />
        </div>
      </div>
    </div>
  )
}
