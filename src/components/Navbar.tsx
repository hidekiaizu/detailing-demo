import { motion, useScroll, useTransform } from "framer-motion";
import { siteConfig } from "../data/siteConfig";

const links = ["About", "Services", "Results", "Packages", "Reviews"];

export function Navbar() {
  const { scrollY } = useScroll();
  const navOpacity = useTransform(scrollY, [0, 120], [0.1, 0.88]);

  return (
    <motion.header className="nav" style={{ backgroundColor: `rgba(5, 5, 5, ${navOpacity})` }}>
      <a href="#top" className="logo" aria-label={`${siteConfig.businessName} home`}>
        <span>{siteConfig.logoText}</span>
        <small>Detailing Studio</small>
      </a>
      <nav aria-label="Primary navigation">
        {links.map((link) => (
          <a key={link} href={`#${link.toLowerCase()}`}>
            {link}
          </a>
        ))}
      </nav>
      <a className="nav-cta" href={siteConfig.bookingLink}>
        Book Now
      </a>
    </motion.header>
  );
}
