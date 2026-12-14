import { lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/HomePage";
import { legacyRedirects } from "./data/redirects";

// Pages other than home load on demand to keep the first load fast.
// Devtreez Global
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const ServiceDetailPage = lazy(() => import("./pages/ServiceDetailPage"));
const IndustriesPage = lazy(() => import("./pages/IndustriesPage"));
const IndustryDetailPage = lazy(() => import("./pages/IndustryDetailPage"));
const PricingPage = lazy(() => import("./pages/PricingPage"));
const WorkPage = lazy(() => import("./pages/WorkPage"));
const ProjectDetailPage = lazy(() => import("./pages/ProjectDetailPage"));
const TechnologyLabPage = lazy(() => import("./pages/TechnologyLabPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const BookConsultationPage = lazy(() => import("./pages/BookConsultationPage"));
const GuidesPage = lazy(() => import("./pages/GuidesPage"));
const GuidePage = lazy(() => import("./pages/GuidePage"));
// Devtreez India
const IndiaHomePage = lazy(() => import("./pages/IndiaHomePage"));
const IndiaPlansPage = lazy(() => import("./pages/IndiaPlansPage"));
const SolutionsPage = lazy(() => import("./pages/SolutionsPage"));
const SolutionDetailPage = lazy(() => import("./pages/SolutionDetailPage"));
const HowItWorksPage = lazy(() => import("./pages/HowItWorksPage"));
const WhoWeHelpPage = lazy(() => import("./pages/WhoWeHelpPage"));
const BookReviewPage = lazy(() => import("./pages/BookReviewPage"));
// Other
const CareersPage = lazy(() => import("./pages/CareersPage"));
const LegalPage = lazy(() => import("./pages/LegalPage"));
const AdminPage = lazy(() => import("./pages/AdminPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

const App = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="services/:slug" element={<ServiceDetailPage />} />
        <Route path="industries" element={<IndustriesPage />} />
        <Route path="industries/:slug" element={<IndustryDetailPage />} />
        <Route path="pricing" element={<PricingPage />} />
        <Route path="work" element={<WorkPage />} />
        <Route path="projects/:slug" element={<ProjectDetailPage />} />
        <Route path="technology-lab" element={<TechnologyLabPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="book-consultation" element={<BookConsultationPage />} />
        <Route path="guides" element={<GuidesPage />} />
        <Route path="guides/:slug" element={<GuidePage />} />

        <Route path="india" element={<IndiaHomePage />} />
        <Route path="india/plans" element={<IndiaPlansPage />} />
        <Route path="solutions" element={<SolutionsPage />} />
        <Route path="solutions/:slug" element={<SolutionDetailPage />} />
        <Route path="how-it-works" element={<HowItWorksPage />} />
        <Route path="who-we-help" element={<WhoWeHelpPage />} />
        <Route path="book-business-systems-review" element={<BookReviewPage />} />

        <Route path="careers" element={<CareersPage />} />
        <Route path="privacy" element={<LegalPage type="privacy" />} />
        <Route path="terms" element={<LegalPage type="terms" />} />
        <Route path="cookies" element={<LegalPage type="cookies" />} />
        <Route path="admin" element={<AdminPage />} />
        {legacyRedirects.map(([from, to]) => (
          <Route key={from} path={from.slice(1)} element={<Navigate to={to} replace />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};

export default App;
