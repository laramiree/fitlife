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
export default function Home({ saved, toggleSaved }: Favorites) {
  const { recipes, programs, status } = useHome()
  const { hash } = useLocation()
  useEffect(() => {
    if (hash && status !== 'Loading') document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash, status])
  return (
    <div className="lama-page flex flex-col w-full">
      <title>Home | FitLife</title>
      <HomeHero />
      <Goals />
      <HowItWorks />
      <Recipes recipes={recipes} status={status} saved={saved} toggleSaved={toggleSaved} />
      <Programs programs={programs} status={status} />
      <MealPreview />
      <Journey />
    </div>
  )
}
