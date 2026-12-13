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
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/40 light:via-ink/85 light:via-45% light:to-transparent max-md:light:bg-ink/60 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60 light:from-ink/95 light:via-15% light:to-transparent pointer-events-none" />

      <motion.div style={{ y: contentY, opacity: fade }} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-4xl">
          <p className="text-xs sm:text-sm font-semibold tracking-[0.14em] text-brand">TECHNOLOGY &amp; AI AUTOMATION PARTNER</p>

          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-[2.3rem] leading-[1.08] sm:text-6xl lg:text-[clamp(3.25rem,min(5vw,8vh),5rem)] font-bold tracking-tight"
          >
            Build Smarter. Automate Faster. <span className="text-brand">Scale Without Limits.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 max-w-2xl text-lg sm:text-xl text-gray-200 leading-relaxed"
          >
            We help ambitious businesses build digital products, automate operations with AI and scale through intelligent software solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-9 [@media(max-height:820px)]:mt-7 flex flex-col sm:flex-row gap-3"
          >
            <Link
              to={PRIMARY_CTA.to}
              onClick={() => track("book_consultation_click", { location: "hero" })}
              className="group min-h-12 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 font-semibold text-on-brand transition-colors hover:bg-volt"
            >
              {PRIMARY_CTA.label}
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
            <Link
              to="/services"
              onClick={() => track("cta_click", { cta: "explore_solutions", location: "hero" })}
              className="min-h-12 inline-flex items-center justify-center rounded-full border border-white/25 bg-ink/40 px-7 py-4 font-semibold backdrop-blur-sm hover:border-brand/60 hover:text-brand transition-colors"
            >
              Explore Our Solutions
            </Link>
          </motion.div>

          <p className="mt-6 max-w-2xl text-sm text-gray-300" data-testid="hero-trust">
            Remote-first technology partner | Serving businesses worldwide | Based in India.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
