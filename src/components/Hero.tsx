import { motion, useScroll, useTransform } from "framer-motion";
import { siteConfig } from "../data/siteConfig";
import { BrandCarousel } from "./BrandCarousel";
import { MagneticButton } from "./MagneticButton";

export function Hero() {
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 700], [0, 120]);

  return (
    <section id="top" className="hero">
      <motion.div className="hero-image" style={{ y: imageY }}>
        <img src={siteConfig.heroImage} alt="Glossy black detailed sports car in a luxury studio" />
      </motion.div>
      <div className="hero-scrim" />
      <div className="hero-content">
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.05 }}
        >
          Detail is everything
        </motion.p>
        <h1 aria-label={siteConfig.heroTagline}>
          {siteConfig.heroTagline.split(" ").map((word, index) => (
            <motion.span
              key={`${word}-${index}`}
              initial={{ opacity: 0, y: 64, clipPath: "inset(100% 0 0 0)" }}
              animate={{ opacity: 1, y: 0, clipPath: "inset(0 0 0 0)" }}
              transition={{ duration: 0.8, delay: 1.15 + index * 0.045, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}{" "}
            </motion.span>
          ))}
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.35 }}
        >
          <BrandCarousel className="brand-carousel--hero" />
        </motion.div>
        <motion.p
          className="hero-copy"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.45 }}
        >
          {siteConfig.heroSubheadline}
        </motion.p>
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.6 }}
        >
          <MagneticButton href={siteConfig.bookingLink}>Get a Free Quote</MagneticButton>
          <MagneticButton href="#results" variant="ghost">
            View Transformations
          </MagneticButton>
        </motion.div>
        <motion.ul
          className="trust-row"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          {siteConfig.trustIndicators.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </motion.ul>
      </div>
      <div className="scroll-cue">
        <span />
        Scroll to discover
      </div>
    </section>
  );
}
