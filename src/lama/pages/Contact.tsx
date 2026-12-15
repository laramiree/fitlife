import { Link } from 'react-router-dom'
import { paths } from '../../components/layout/navigation'
import Icon from '../../components/ui/Icon'
import ContactForm from '../components/contact/ContactForm'
import ContactInfo from '../components/contact/ContactInfo'
import trainerImage from '../assets/trainer.png'
import dietitianImage from '../assets/dietitian.jpg'
import mentorImage from '../assets/mentor.jpg'
export default function Contact() {
  return (
    <div className="lama-page flex flex-col w-full">
      <title>Contact Us | FitLife</title>
      <div className="relative overflow-hidden bg-surface py-space-xl">
        <div className="absolute -top-32 -left-20 w-96 h-96 rounded-full bg-primary-container/10 blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/2 -right-32 w-80 h-80 rounded-full bg-tertiary-container/10 blur-3xl pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-gutter-lg max-[389px]:px-5 relative">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-space-xl">
            <div className="inline-flex items-center gap-space-xs px-margin py-space-xs rounded-full bg-surface-container-high text-primary text-label-md tracking-wider uppercase mb-space-md shadow-xs">
              <Icon name="forum" className="text-sm! text-primary-container filled" />
              <span>GET IN TOUCH</span>
            </div>
            <h1 className="text-display max-[389px]:text-display-mobile text-on-surface mb-space-md tracking-tight">
              Connect With Our <span className="text-primary-container">Wellness Team</span>
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Have questions about our workout routines, nutrition guides, or meal plans? We’re here to help
              you succeed on your journey.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-space-md mt-space-lg p-space-sm bg-surface-container-lowest rounded-full shadow-xs">
              <div className="flex -space-x-2 pl-space-xs">
                <img src={trainerImage} alt="Fitness coach" className="w-8 h-8 rounded-full object-cover" />
                <img src={dietitianImage} alt="Dietitian" className="w-8 h-8 rounded-full object-cover" />
                <img src={mentorImage} alt="Wellness mentor" className="w-8 h-8 rounded-full object-cover" />
              </div>
              <span className="text-label-md text-on-surface-variant pr-space-xs">
                Reviewed directly by certified trainers &amp; registered dietitians
              </span>
              <span className="inline-flex items-center gap-1 text-primary-container text-label-md bg-surface-container-low px-space-md py-space-xs rounded-full">
                <span className="w-2 h-2 rounded-full bg-primary-container animate-pulse"></span> 98% response
                rate within 12h
              </span>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
            <ContactForm /> <ContactInfo />
          </div>
          <div className="mt-space-xl p-space-lg sm:p-space-xl bg-[#0F172A] rounded-lg shadow-xl text-inverse-on-surface relative overflow-hidden">
            <div className="absolute -right-10 -bottom-10 w-64 h-64 rounded-full bg-primary-container/10 blur-2xl pointer-events-none"></div>
            <div className="flex flex-col md:flex-row items-center justify-between gap-space-lg relative z-10">
              <div className="flex items-center gap-space-md">
                <div className="w-14 h-14 rounded-full bg-surface-variant/20 flex items-center justify-center text-primary-container shrink-0">
                  <Icon name="help_center" className="text-headline-md" />
                </div>
                <div className="flex flex-col">
                  <span className="text-headline-sm text-white">Looking for fast answers?</span>
                  <p className="text-body-md text-inverse-on-surface/75 max-w-xl">
                    Explore our Nutrition Guide and Meal Planner for instant guidance on healthy eating, macro
                    balance, and customized workout plans.
                  </p>
                </div>
              </div>
              <Link
                className="w-full md:w-auto shrink-0 inline-flex items-center justify-center gap-space-xs bg-surface-container-lowest text-on-surface hover:bg-surface-container-low text-label-lg px-margin-lg py-3 rounded-full shadow-xs transition-all"
                to={paths.guide}
              >
                <span>Explore Nutrition Guide</span>
                <Icon name="arrow_forward" className="text-body-lg!" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
