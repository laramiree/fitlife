import { useEffect } from 'react'
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/layout/Layout'
import ScrollToTop from './components/layout/ScrollToTop'
import { paths } from './components/layout/navigation'
import HealthyFood from './Healthyfood'
import Home from './lama/pages/Home'
import About from './lama/pages/About'
import Contact from './lama/pages/Contact'
import './lama/styles.css'

function PageTitle() {
  const { pathname } = useLocation()
  useEffect(() => {
    let title = 'FitLife'
    if (pathname === paths.home) title = 'Home | FitLife'
    if (pathname === paths.about) title = 'About Us | FitLife'
    if (pathname === paths.contact) title = 'Contact Us | FitLife'
    if (pathname === paths.food) title = 'Healthy Food | FitLife'
    document.title = title
  }, [pathname])
  return null
}

function Unavailable() {
  const { pathname } = useLocation()
  const training = pathname === paths.fitness || pathname === paths.plans
  const food =
    pathname === paths.recipes ||
    pathname === paths.planner ||
    pathname === paths.drinks ||
    pathname === paths.guide
  return (
    <div className="mx-auto max-w-7xl p-8 text-center">
      <h1 className="text-headline-md">
        {training || food ? 'This section is unavailable in this version of FitLife.' : 'Page not found'}
      </h1>
      <Link
        className="mt-6 inline-block font-bold text-primary"
        to={training ? '/#programs' : food ? '/#recipes' : paths.home}
      >
        {training ? 'Explore featured programs' : food ? 'Explore featured recipes' : 'Back to home'}
      </Link>
    </div>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageTitle />
      <Routes>
        <Route element={<Layout />}>
          <Route path={paths.home} element={<Home />} />
          <Route path={paths.about} element={<About />} />
          <Route path={paths.contact} element={<Contact />} />
          <Route path="/about" element={<Navigate to={paths.about} replace />} />
          <Route path="*" element={<Unavailable />} />
        </Route>
        <Route path={paths.food} element={<HealthyFood />} />
      </Routes>
    </BrowserRouter>
  )
}
