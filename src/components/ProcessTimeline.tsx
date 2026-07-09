import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { siteConfig } from "../data/siteConfig";

export function ProcessTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["6%", "-24%"]);

  return (
    <div ref={ref} className="process-track-wrap">
      <motion.div className="process-track" style={{ x }}>
        {siteConfig.process.map((item, index) => (
          <article key={item.step} className="process-card">
            {item.image ? (
              <img
                className="process-visual process-photo"
                src={item.image}
                alt={`${item.title} detailing process`}
                loading="lazy"
                style={{ objectPosition: item.imagePosition ?? "center" }}
              />
            ) : (
              <div className={`process-visual generated-asset process-${index + 1}`} />
            )}
            <p>{item.step}</p>
            <h3>{item.title}</h3>
            <span>{item.copy}</span>
          </article>
        ))}
      </motion.div>
    </div>
  );
}
