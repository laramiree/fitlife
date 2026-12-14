import { Outlet, useLocation } from 'react-router-dom'
import Footer from './Footer'
import Navbar from './Navbar'

/** Shared shell: dark fixed header, the routed page, then the footer. */
function Layout() {
  const location = useLocation()
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar key={location.key} />
      <main className="flex-1 w-full pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
