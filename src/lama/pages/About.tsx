import AboutHero from '../components/about/AboutHero'
import MissionVision from '../components/about/MissionVision'
import HealthPillars from '../components/about/HealthPillars'
import Vitality from '../components/about/Vitality'
import Team from '../components/about/Team'
import AboutCta from '../components/about/AboutCta'
export default function About() {
  return (
    <div className="lama-page flex flex-col w-full">
      <title>About Us | FitLife</title>
      <AboutHero />
      <MissionVision />
      <HealthPillars />
      <Vitality />
      <Team />
      <AboutCta />
    </div>
  )
}
