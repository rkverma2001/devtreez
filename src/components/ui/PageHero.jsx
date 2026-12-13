import { motion } from "motion/react";
import Photo from "./Photo";
import AnimatedUnderline from "./AnimatedUnderline";
import BackgroundVideo from "./BackgroundVideo";
import AuroraBackdrop from "../art/AuroraBackdrop";

export default function PageHero({ eyebrow, title, highlight, description, image, imageAlt = "", video, children }) {
  return (
    <section className="relative pt-36 pb-16 sm:pt-44 sm:pb-20 lg:pt-52 lg:pb-28 overflow-hidden">
      {video && (
        <>
          <motion.div
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <BackgroundVideo name={video} className="w-full h-full object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/70 to-ink light:from-ink/60 light:via-ink/80 light:via-55% pointer-events-none" />
        </>
      )}
      {image && !video && (
        <>
          <motion.div
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <Photo name={image} alt={imageAlt} sizes="100vw" priority className="w-full h-full object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/75 to-ink light:from-ink/60 light:via-ink/80 light:via-55%" />
        </>
      )}


      {!image && !video && <AuroraBackdrop />}

      <div className="relative max-w-5xl mx-auto px-6 lg:px-8 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block text-brand text-xs sm:text-sm font-semibold uppercase tracking-[0.14em]"
        >
          {eyebrow}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-display text-[2.4rem] sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight"
        >
          {title}
          {highlight && (
            <>
              {" "}
              <AnimatedUnderline animateOnMount>{highlight}</AnimatedUnderline>
            </>
          )}
        </motion.h1>

        {description && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed"
          >
            {description}
          </motion.p>
        )}

        {children && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-10"
          >
            {children}
          </motion.div>
        )}
      </div>
    </section>
  );
}
