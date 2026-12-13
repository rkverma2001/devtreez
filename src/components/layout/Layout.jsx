import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { MotionConfig } from "motion/react";
import Navbar from "../navbar/Navbar";
import Footer from "../footer/Footer";
import Seo from "../../seo/Seo";
import ChatWidget from "../chat/ChatWidget";
import ConsentBanner from "../consent/ConsentBanner";
import ErrorBoundary from "../ui/ErrorBoundary";
import { useSiteConfig } from "../../lib/siteConfig";

// Links pass the section to scroll to in navigation state (<Link state={{ scrollTo: "id" }}>),
// so URLs stay clean (/services instead of /services#cloud-devops).
function ScrollManager() {
  const { pathname, search, hash, state, key } = useLocation();
  const target = state?.scrollTo ?? (hash ? decodeURIComponent(hash.slice(1)) : null);

  useEffect(() => {
    if (!target) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    // Old #hash links still work; drop the hash from the address bar.
    if (window.location.hash) {
      window.history.replaceState(window.history.state, "", pathname + search);
    }
    // Pages load lazily, so keep looking for the section for a moment.
    let tries = 0;
    let frame;
    const find = () => {
      const el = document.getElementById(target);
      if (el) el.scrollIntoView({ behavior: "smooth" });
      else if (tries++ < 90) frame = requestAnimationFrame(find);
    };
    find();
    return () => cancelAnimationFrame(frame);
  }, [pathname, search, target, key]);

  return null;
}

export default function Layout() {
  const location = useLocation();
  // The chat widget is always shown; it uses the AI assistant when the API has it configured.
  const siteConfig = useSiteConfig();

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-5 focus:py-3 focus:font-semibold focus:text-on-brand"
      >
        Skip to main content
      </a>
      <ScrollManager />
      <Seo />

      <Navbar />

      {/* overflow-x-clip (not hidden) keeps sticky sections working */}
      <main id="main" tabIndex={-1} className="overflow-x-clip focus:outline-none">
        <ErrorBoundary resetKey={location.pathname}>
          <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
            <Outlet />
          </Suspense>
        </ErrorBoundary>
      </main>

      <Footer />
      <ChatWidget aiEnabled={Boolean(siteConfig?.chat)} />
      <ConsentBanner />
    </MotionConfig>
  );
}
