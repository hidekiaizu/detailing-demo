import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";

type Props = {
  value: number;
  suffix?: string;
  label: string;
  decimals?: number;
};

export function AnimatedCounter({ value, suffix = "", label, decimals = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => latest.toFixed(decimals));

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, value, { duration: 1.4, ease: [0.22, 1, 0.36, 1] });
    return controls.stop;
  }, [count, inView, value]);

  return (
    <div ref={ref} className="stat">
      <motion.strong>{rounded}</motion.strong>
      <span className="stat-suffix">{suffix}</span>
      <p>{label}</p>
    </div>
  );
}
