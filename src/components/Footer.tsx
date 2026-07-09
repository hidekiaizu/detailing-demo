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
        {["Home", "Services", "Results", "Packages", "Reviews", "Book"].map((link) => (
          <a key={link} href={link === "Book" ? "#quote" : link === "Home" ? "#top" : `#${link.toLowerCase()}`}>
            {link}
          </a>
        ))}
      </nav>
      <small>Premium detailing, paint correction, and ceramic protection by appointment.</small>
    </footer>
  );
}
