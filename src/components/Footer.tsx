import { siteConfig } from "../data/siteConfig";

export function Footer() {
  return (
    <footer className="footer">
      <div>
        <a href="#top" className="footer-logo">
          {siteConfig.businessName}
        </a>
        <p>{siteConfig.serviceArea}</p>
        <p>{siteConfig.phone} · {siteConfig.email}</p>
        <p>{siteConfig.instagram}</p>
      </div>
      <nav aria-label="Footer navigation">
        {["About", "Services", "Results", "Packages", "Reviews", "Book"].map((link) => (
          <a key={link} href={link === "Book" ? "#quote" : `#${link.toLowerCase()}`}>
            {link}
          </a>
        ))}
      </nav>
      <small>Website demo designed for premium detailing businesses.</small>
    </footer>
  );
}
