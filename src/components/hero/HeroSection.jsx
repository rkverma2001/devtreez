import { motion, useScroll, useTransform } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import HeroReel from "./HeroReel";
import { PRIMARY_CTA } from "../../data/siteContent";
import { track } from "../../lib/analytics";

const HeroSection = () => {
  const { scrollY } = useScroll();
  const contentY = useTransform(scrollY, [0, 700], [0, -60]);
  const fade = useTransform(scrollY, [0, 550], [1, 0]);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative min-h-[100svh] flex items-center overflow-hidden pt-28 pb-40 sm:pt-32 sm:pb-40 [@media(max-height:820px)]:pt-28 [@media(max-height:820px)]:pb-36"
    >
      <HeroReel />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/40 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60 pointer-events-none" />
      <div className="absolute inset-0 bg-grid pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-brand/20 blur-[140px] animate-blob pointer-events-none" />

      <motion.div style={{ y: contentY, opacity: fade }} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl">
          <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/15 bg-white/5 text-[11px] sm:text-xs font-semibold tracking-[0.18em] text-gray-200">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-brand" />
            MANAGED BUSINESS SYSTEMS FOR INDIAN SMEs
          </p>

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-[2.15rem] leading-[1.1] sm:text-5xl lg:text-[clamp(3rem,min(4.6vw,7.4vh),4.5rem)] font-bold tracking-tight"
          >
            One partner to set up, run and grow <span className="text-gradient">your business systems.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 max-w-3xl text-lg sm:text-xl text-gray-200 leading-relaxed"
          >
            From business-setup coordination and managed IT to CRM, digital growth, custom software and practical AI automation, Devtreez
            keeps the moving parts connected.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-9 [@media(max-height:820px)]:mt-7 flex flex-col sm:flex-row gap-3"
          >
            <Link
              to={PRIMARY_CTA.to}
              onClick={() => track("book_review_click", { location: "hero" })}
              className="group min-h-12 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand to-volt px-7 py-4 font-semibold text-black shadow-[0_0_30px_rgba(34,197,94,0.4)] transition-shadow hover:shadow-[0_0_45px_rgba(181,242,61,0.6)]"
            >
              {PRIMARY_CTA.label}
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
            <Link
              to="/pricing"
              className="min-h-12 inline-flex items-center justify-center rounded-full border border-white/25 bg-ink/40 px-7 py-4 font-semibold backdrop-blur-sm hover:border-brand/60 hover:text-brand transition-colors"
            >
              See plans &amp; pricing
            </Link>
          </motion.div>

          <p className="mt-6 max-w-2xl text-sm text-gray-300">
            For founders and growing SMEs. Clear scope. One accountable team. GST and third-party charges extra where applicable.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
