import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import ScrollToTop from './components/layout/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import WhoWeHelp from './pages/WhoWeHelp';
import Training from './pages/Training';
import FAQs from './pages/FAQs';
import Contact from './pages/Contact';
import Insights from './pages/Insights';
import NotFound from './pages/NotFound';

// Loaded on demand: the post page carries the rich-text renderer, and the
// editor (Studio) is large and only used by the client.
const InsightPost = lazy(() => import('./pages/InsightPost'));
const StudioPage = lazy(() => import('./pages/Studio'));

function Site() {
  return (
    <>
      <ScrollToTop />
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Header />

      <main id="main" tabIndex={-1}>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/who-we-help" element={<WhoWeHelp />} />
            <Route path="/training" element={<Training />} />
            <Route path="/faqs" element={<FAQs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/insights/:slug" element={<InsightPost />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/studio/*"
          element={
            <Suspense fallback={<p style={{ padding: 24 }}>Loading the editor…</p>}>
              <StudioPage />
            </Suspense>
          }
        />
        <Route path="*" element={<Site />} />
      </Routes>
    </BrowserRouter>
  );
}
