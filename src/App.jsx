import { lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/HomePage";
import { legacyRedirects } from "./data/redirects";

// Pages other than home load on demand to keep the first load fast.
const SolutionsPage = lazy(() => import("./pages/SolutionsPage"));
const SolutionDetailPage = lazy(() => import("./pages/SolutionDetailPage"));
const PricingPage = lazy(() => import("./pages/PricingPage"));
const HowItWorksPage = lazy(() => import("./pages/HowItWorksPage"));
const WhoWeHelpPage = lazy(() => import("./pages/WhoWeHelpPage"));
const WorkPage = lazy(() => import("./pages/WorkPage"));
const ProjectDetailPage = lazy(() => import("./pages/ProjectDetailPage"));
const TechnologyLabPage = lazy(() => import("./pages/TechnologyLabPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const CareersPage = lazy(() => import("./pages/CareersPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const BookReviewPage = lazy(() => import("./pages/BookReviewPage"));
const LegalPage = lazy(() => import("./pages/LegalPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));


const App = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="solutions" element={<SolutionsPage />} />
        <Route path="solutions/:slug" element={<SolutionDetailPage />} />
        <Route path="pricing" element={<PricingPage />} />
        <Route path="how-it-works" element={<HowItWorksPage />} />
        <Route path="who-we-help" element={<WhoWeHelpPage />} />
        <Route path="work" element={<WorkPage />} />
        <Route path="projects/:slug" element={<ProjectDetailPage />} />
        <Route path="technology-lab" element={<TechnologyLabPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="careers" element={<CareersPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="book-business-systems-review" element={<BookReviewPage />} />
        <Route path="privacy" element={<LegalPage type="privacy" />} />
        <Route path="terms" element={<LegalPage type="terms" />} />
        <Route path="cookies" element={<LegalPage type="cookies" />} />
        {legacyRedirects.map(([from, to]) => (
          <Route key={from} path={from.slice(1)} element={<Navigate to={to} replace />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};

export default App;
