import { useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import Header from "./lama/components/Header";
import Footer from "./lama/components/Footer";
import Home from "./lama/pages/Home";
import About from "./lama/pages/About";
import Contact from "./lama/pages/Contact";
import HealthyFood from "./Healthyfood";

function App() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    let title = "Page not found";
    if (pathname === "/") title = "Home";
    if (pathname === "/about") title = "About us";
    if (pathname === "/contact") title = "Contact us";
    if (pathname === "/healthy-food") title = "Healthy food";
    document.title = `${title} | FitLife`;
    const section = hash ? document.getElementById(hash.slice(1)) : null;
    if (section) section.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);

  return (
    <div className="fitlife-site">
      <Header />
      <Routes>
        <Route
          path="/"
          element={
            <main id="main-content" className="lama-page">
              <Home />
            </main>
          }
        />
        <Route
          path="/about"
          element={
            <main id="main-content" className="lama-page">
              <About />
            </main>
          }
        />
        <Route
          path="/contact"
          element={
            <main id="main-content" className="lama-page">
              <Contact />
            </main>
          }
        />
        <Route
          path="/healthy-food"
          element={
            <div id="main-content">
              <HealthyFood />
            </div>
          }
        />
        <Route
          path="*"
          element={
            <main
              id="main-content"
              className="lama-page page-container py-24 text-center"
            >
              <h1>Page not found</h1>
              <Link className="btn mt-6" to="/">
                Back to home
              </Link>
            </main>
          }
        />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
