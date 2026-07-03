import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { AnimatedCounter } from "./components/AnimatedCounter";
import { BeforeAfterSlider } from "./components/BeforeAfterSlider";
import { BookingForm } from "./components/BookingForm";
import { FAQAccordion } from "./components/FAQAccordion";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { MagneticButton } from "./components/MagneticButton";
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

        <section id="about" className="section problem-section">
          <div className="problem-grid">
            <SectionIntro
              eyebrow="The business case"
              title="Your detailing work already looks premium. Your website should make customers feel that before they ever call."
              copy="This demo is built to help a studio show trust, pricing clarity, proof, and a frictionless path to a quote without losing the artistic feel that makes premium work memorable."
            />
            <div className="pain-panel">
              {siteConfig.painPoints.map((point, index) => (
                <motion.div
                  key={point}
                  className="pain-item"
                  initial={false}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: index * 0.12 }}
                >
                  <span>0{index + 1}</span>
                  <p>{point}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className="section services-section">
          <SectionIntro
            eyebrow="Services"
            title="Bespoke care for exceptional machines."
            copy="Every core service is packaged so visitors can quickly understand the value, ideal fit, and starting investment."
          />
          <div className="service-grid">
            {siteConfig.services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </section>

        <section id="results" className="section results-section">
          <SectionIntro
            eyebrow="Visual proof"
            title="Transformations visitors can understand instantly."
            copy="Visual proof sells faster than paragraphs. Let customers see the transformation instantly."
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

        <section id="packages" className="section package-section">
          <SectionIntro
            eyebrow="Packages"
            title="Clear choices make better leads."
            copy="Package framing helps visitors choose a starting point while still leaving room for inspection-based recommendations."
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
                copy={`${siteConfig.reviewCount} local reviews represented in a clean, Google-style summary with testimonials, vehicle names, and trust badges.`}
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
          <div className="brand-strip" aria-label="Customer vehicle brands">
            {siteConfig.customerVehicleBrands.map((brand) => (
              <span key={brand}>{brand}</span>
            ))}
          </div>
        </section>

        <section className="section roi-section">
          <div className="roi-panel">
            <SectionIntro
              eyebrow="Website ROI"
              title="Built to turn attention into appointments."
              copy="A strong detailing website should not only look beautiful. It should answer objections, prove quality, and make booking feel effortless."
            />
            <div className="roi-grid">
              {[
                ["Premium first impression", "Cinematic visuals and elevated typography help the business feel worth premium pricing."],
                ["Clear service packaging", "Visitors can compare services, packages, and best-fit recommendations without guessing."],
                ["More quote requests", "Repeated CTAs, trust proof, and a short form reduce friction when buyers are ready."],
              ].map(([title, copy]) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
            <MagneticButton href="#quote">Start With a Quote</MagneticButton>
          </div>
        </section>

        <section id="quote" className="section quote-section">
          <div className="quote-copy">
            <p className="eyebrow">Request a quote</p>
            <h2>Tell us what you drive. We’ll recommend the right path to a better finish.</h2>
            <p>
              For a real client, this can connect to a booking calendar, CRM, SMS workflow, or simple email notification.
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
