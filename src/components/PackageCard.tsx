import { siteConfig } from "../data/siteConfig";

type Package = (typeof siteConfig.packages)[number];

export function PackageCard({ item }: { item: Package }) {
  return (
    <article className={`package-card ${item.featured ? "featured" : ""}`}>
      <p className="mini-label">{item.bestFor}</p>
      <h3>{item.name}</h3>
      <strong>{item.price}</strong>
      <span>{item.time}</span>
      <ul>
        {item.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
      <a href="#quote" className="package-button">
        Request This Package
      </a>
    </article>
  );
}
