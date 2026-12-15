import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import HomeHero from '../components/home/HomeHero'
import Goals from '../components/home/Goals'
import HowItWorks from '../components/home/HowItWorks'
import Recipes from '../components/home/Recipes'
import Programs from '../components/home/Programs'
import MealPreview from '../components/home/MealPreview'
import Journey from '../components/home/Journey'
import useHome from '../hooks/useHome'

import type { Favorites } from '../../food/types/catalog'
import type { HomeProgress } from '../hooks/useHomeProgress'

export default function Home({ saved, toggleSaved, progress }: Favorites & { progress: HomeProgress }) {
  const { recipes, programs, status } = useHome()
  const { hash } = useLocation()
  useEffect(() => {
    if (hash && status !== 'Loading') document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash, status])
  return (
    <div className="lama-page flex flex-col w-full">
      <title>Home | FitLife</title>
      <HomeHero />
      <Goals progress={progress} />
      <HowItWorks />
      <Recipes recipes={recipes} status={status} saved={saved} toggleSaved={toggleSaved} />
      <Programs progress={progress} programs={programs} status={status} />
      <MealPreview progress={progress} />
      <Journey />
    </div>
  )
}
