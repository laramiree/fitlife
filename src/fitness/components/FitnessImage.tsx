import accelerator from '../assets/accelerator.jpg'
import athletic from '../assets/athletic.jpg'
import balance from '../assets/balance.png'
import beginner from '../assets/beginner.jpg'
import bridge from '../assets/bridge.jpg'
import cardio from '../assets/cardio.jpg'
import core from '../assets/core.jpg'
import cover from '../assets/cover.jpg'
import deadbug from '../assets/deadbug.jpg'
import featured from '../assets/featured.jpg'
import foundations from '../assets/foundations.png'
import home from '../assets/home.jpg'
import mobility from '../assets/mobility.jpg'
import posture from '../assets/posture.jpg'
import pushup from '../assets/pushup.jpg'
import routine from '../assets/routine.jpg'
import squat from '../assets/squat.jpg'
import strength from '../assets/strength.jpg'
import stretching from '../assets/stretching.png'
import walk from '../assets/walk.jpg'

const photos: { [name: string]: string } = {
  accelerator,
  athletic,
  balance,
  beginner,
  bridge,
  cardio,
  core,
  cover,
  deadbug,
  featured,
  foundations,
  home,
  mobility,
  posture,
  pushup,
  routine,
  squat,
  strength,
  stretching,
  walk,
}

interface ImageProps {
  name: string
  alt: string
  className: string
}

export default function FitnessImage({ name, alt, className }: ImageProps) {
  const image = photos[name] || foundations
  return <img src={image} alt={alt} className={className} />
}
