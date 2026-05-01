import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';
import Home from './pages/Home';
const About = lazy(() => import('./pages/About'));
const Temples = lazy(() => import('./pages/Temples'));
const Calendar = lazy(() => import('./pages/Calendar'));
const Contact = lazy(() => import('./pages/Contact'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Legal = lazy(() => import('./pages/Legal'));
import './i18n';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function SEO({ title, description }: { title?: string; description?: string }) {
  useEffect(() => {
    if (title) {
      document.title = `${title} | 發一天元圓通美國道務中心 Temple of United Piety`;
    } else {
      document.title = '發一天元圓通美國道務中心 Temple of United Piety';
    }
    if (description) {
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', description);
      }
    }
  }, [title, description]);
  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen">
        <a href="#main-content" className="skip-link focus:translate-y-0">
          Skip to main content
        </a>

        <Header />

        <main id="main-content" className="flex-grow">
          <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
            <Routes>
              <Route
                path="/"
                element={
                  <>
                    <SEO
                      title="Home"
                      description="Temple of United Piety (發一天元圓通美國道務中心) — the umbrella organization for affiliated Tao temples across the United States."
                    />
                    <Home />
                  </>
                }
              />
              <Route
                path="/about"
                element={
                  <>
                    <SEO
                      title="About"
                      description="Learn about Temple of United Piety, our mission, and the Purpose of Tao."
                    />
                    <About />
                  </>
                }
              />
              <Route
                path="/temples"
                element={
                  <>
                    <SEO
                      title="Temples"
                      description="Browse the network of affiliated Tao temples across the United States, including locations in New York, Florida, Tennessee, Texas, Nevada, Arizona, California, and Washington."
                    />
                    <Temples />
                  </>
                }
              />
              <Route
                path="/calendar"
                element={
                  <>
                    <SEO
                      title="Calendar"
                      description="Upcoming ceremonies, study sessions, and events across our affiliated temples."
                    />
                    <Calendar />
                  </>
                }
              />
              <Route
                path="/contact"
                element={
                  <>
                    <SEO
                      title="Contact"
                      description="Contact Temple of United Piety for general inquiries or to be connected with an affiliated temple."
                    />
                    <Contact />
                  </>
                }
              />
              <Route
                path="/privacy"
                element={
                  <>
                    <SEO title="Privacy Policy" description="Privacy policy for upt1.org" />
                    <Privacy />
                  </>
                }
              />
              <Route
                path="/legal"
                element={
                  <>
                    <SEO title="Legal Information" description="Legal information and terms of use for upt1.org" />
                    <Legal />
                  </>
                }
              />
            </Routes>
          </Suspense>
        </main>

        <Footer />
        <CookieConsent />
      </div>
    </Router>
  );
}

export default App;
