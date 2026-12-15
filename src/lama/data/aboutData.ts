import { paths } from '../../components/layout/navigation'
import marcus from '../assets/marcus.jpg'
import elena from '../assets/elena.jpg'
import david from '../assets/david.jpg'
import sophia from '../assets/sophia.png'

export const team = [
  {
    key: 'marcus',
    role: 'Chief Medical Officer',
    name: 'Dr. Marcus Vance, MD',
    description: 'Cardiothoracic Physician & Preventive Health Researcher, Johns Hopkins',
    image: marcus,
    badge: 'bg-surface-container-high text-on-surface',
  },
  {
    key: 'elena',
    role: 'Lead Sports Dietitian',
    name: 'Elena Rostova, MS, RD',
    description: 'Olympic Performance Consultant & Clinical Sports Nutritionist, CSSD',
    image: elena,
    badge: 'bg-primary-container/20 text-primary-fixed-dim',
  },
  {
    key: 'david',
    role: 'Master Strength Coach',
    name: 'David K. Osei, CSCS*D',
    description: 'Former collegiate strength director and functional biomechanics developer',
    image: david,
    badge: 'bg-surface-container-high text-on-surface',
  },
  {
    key: 'sophia',
    role: 'Behavioral Psychologist',
    name: 'Dr. Sophia Chen, PhD',
    description: 'Habit Formation Author & Cognitive Behaviorist specializing in adherence',
    image: sophia,
    badge: 'bg-tertiary-container/20 text-tertiary',
  },
]
export const pillars = [
  {
    icon: 'restaurant_menu',
    title: 'Science-Backed Nutrition',
    text: 'Eliminating restrictive crash diets through structured macronutrient education, anti-inflammatory whole foods, and sustainable metabolic flexibility.',
    label: 'Learn protocols',
    to: paths.guide,
  },
  {
    icon: 'fitness_center',
    title: 'Inclusive Functional Fitness',
    text: 'Progressive strength and conditioning designed for living rooms, local gyms, or hotel suites—scaled for beginner mobility through advanced athlete peak loads.',
    label: 'View progressions',
    to: paths.plans,
  },
  {
    icon: 'monitoring',
    title: 'Habit Automation & Tracking',
    text: 'Smart metabolic telemetry, intuitive macro logs, and streak gamification engineered to turn deliberate effort into effortless neurological habit loops.',
    label: 'Explore trackers',
    to: '/#tracker',
  },
  {
    icon: 'groups',
    title: 'Supportive Community Culture',
    text: 'High-empathy peer pods, seasonal challenges, and direct weekly coaching Q&As create zero-judgment momentum that prevents mid-journey dropouts.',
    label: 'Join circles',
    to: paths.contact,
  },
]
