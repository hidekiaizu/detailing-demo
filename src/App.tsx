import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { AnimatedCounter } from "./components/AnimatedCounter";
import { BeforeAfterSlider } from "./components/BeforeAfterSlider";
import { BookingForm } from "./components/BookingForm";
import { FAQAccordion } from "./components/FAQAccordion";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { PackageCard } from "./components/PackageCard";
import { ProcessTimeline } from "./components/ProcessTimeline";
import { ServiceCard } from "./components/ServiceCard";
import { TestimonialCard } from "./components/TestimonialCard";
import { siteConfig } from "./data/siteConfig";

function SectionIntro({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <motion.div
      className="section-intro"
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {copy ? <p>{copy}</p> : null}
    </motion.div>
  );
}

function CursorGlow() {
  const [position, setPosition] = useState({ x: -200, y: -200 });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || window.matchMedia("(max-width: 780px)").matches) return;
    const onMove = (event: MouseEvent) => setPosition({ x: event.clientX, y: event.clientY });
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [reducedMotion]);

  if (reducedMotion) return null;
  return <div className="cursor-glow" style={{ transform: `translate(${position.x}px, ${position.y}px)` }} />;
}

function Preloader() {
  return (
    <motion.div
      className="preloader"
      initial={{ y: 0 }}
      animate={{ y: "-100%" }}
      transition={{ duration: 0.85, delay: 0.75, ease: [0.76, 0, 0.24, 1] }}
      aria-hidden="true"
    >
      <motion.span initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
        {siteConfig.logoText}
      </motion.span>
      <motion.i initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.7, delay: 0.15 }} />
    </motion.div>
  );
}

export default function App() {
  return (
    <>
      <Preloader />
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />

        <section id="results" className="section results-section">
          <SectionIntro
            eyebrow="Visual proof"
            title="Transformations you can see before you book."
            copy="Compare the finish before and after correction, cleaning, and protection work."
          />
          <div className="compare-grid">
            {siteConfig.beforeAfter.map((item) => (
              <BeforeAfterSlider key={item.title} item={item} />
            ))}
          </div>
          <div className="stats-strip" aria-label="Studio statistics">
            <AnimatedCounter value={150} suffix="+" label="vehicles protected" />
            <AnimatedCounter value={4.9} label="average rating" decimals={1} />
            <AnimatedCounter value={3} suffix="-year" label="coating protection options" />
          </div>
        </section>

        <section className="section social-proof-section" aria-label="Short-form social proof">
          <SectionIntro
            eyebrow="Live proof"
            title="Recent shop clips and finish checks."
            copy="Watch short clips from the studio: gloss walkarounds, water behavior, technical checks, and customer handoffs."
          />
          <div className="social-proof-grid">
            {siteConfig.socialVideos.map((item) => (
              <a
                key={item.title}
                className="social-proof-card"
                href={item.link}
                target="_blank"
                rel="noreferrer"
                aria-label={`${item.platform}: ${item.title}`}
              >
                <div className="social-proof-media">
                  <img src={item.poster} alt="" loading="lazy" />
                  <span className="social-proof-platform">{item.platform}</span>
                  <span className="social-proof-duration">{item.duration}</span>
                </div>
                <div className="social-proof-copy">
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section id="services" className="section services-section">
          <SectionIntro
            eyebrow="Services"
            title="Bespoke care for exceptional machines."
            copy="Choose the service that matches your vehicle's condition, goals, and maintenance habits."
          />
          <div className="service-grid">
            {siteConfig.services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </section>

        <section id="packages" className="section package-section">
          <SectionIntro
            eyebrow="Packages"
            title="Clear starting points for every finish."
            copy="Packages give you a reliable baseline, then inspection confirms the right level of correction and protection."
          />
          <div className="package-grid">
            {siteConfig.packages.map((item) => (
              <PackageCard key={item.name} item={item} />
            ))}
          </div>
        </section>

        <section className="section process-section" aria-label="The transformation process">
          <SectionIntro
            eyebrow="The transformation process"
            title="A controlled studio sequence from inspection to maintenance."
          />
          <ProcessTimeline />
        </section>

        <section id="reviews" className="section trust-section">
          <div className="trust-layout">
            <div>
              <SectionIntro
                eyebrow="Trust"
                title={`${siteConfig.googleRating} stars from owners who care about the finish.`}
                copy={`${siteConfig.reviewCount} local reviews from drivers who expect careful communication, clean workmanship, and a finish that lasts.`}
              />
              <div className="badges">
                {["Insured", "Appointment-only", "Premium products", "Satisfaction-focused"].map((badge) => (
                  <span key={badge}>{badge}</span>
                ))}
              </div>
            </div>
            <div className="testimonial-stack">
              {siteConfig.testimonials.map((testimonial) => (
                <TestimonialCard key={testimonial.name} {...testimonial} />
              ))}
            </div>
          </div>
        </section>

        <section id="quote" className="section quote-section">
          <div className="quote-copy">
            <p className="eyebrow">Request a quote</p>
            <h2>Tell us what you drive. We’ll recommend the right path to a better finish.</h2>
            <p>
              Share the vehicle, condition, and goals. We’ll respond with the service path that fits the finish you want.
            </p>
            <a href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}>{siteConfig.phone}</a>
          </div>
          <BookingForm />
        </section>

        <section className="section faq-section">
          <SectionIntro eyebrow="FAQ" title="The questions customers ask before they book." />
          <FAQAccordion />
        </section>
      </main>
      <Footer />
    </>
  );
}
