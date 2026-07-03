import { siteConfig } from "../data/siteConfig";

function BrandLogo({ brand }: { brand: string }) {
  const normalized = brand.toLowerCase();

  if (normalized.includes("bmw")) {
    return (
      <svg viewBox="0 0 180 80" role="img" aria-label="BMW logo">
        <circle cx="90" cy="40" r="28" />
        <path d="M90 12a28 28 0 0 1 28 28H90Z" />
        <path d="M90 68a28 28 0 0 1-28-28h28Z" />
        <text x="90" y="45">BMW</text>
      </svg>
    );
  }

  if (normalized.includes("mercedes")) {
    return (
      <svg viewBox="0 0 220 80" role="img" aria-label="Mercedes-Benz logo">
        <circle cx="50" cy="40" r="28" />
        <path d="M50 15v25M50 40 29 57M50 40l21 17" />
        <text x="92" y="47">Mercedes-Benz</text>
      </svg>
    );
  }

  if (normalized.includes("tesla")) {
    return (
      <svg viewBox="0 0 160 80" role="img" aria-label="Tesla logo">
        <path d="M44 23h72M80 24v36M58 24c8 7 36 7 44 0" />
        <text x="80" y="70">TESLA</text>
      </svg>
    );
  }

  if (normalized.includes("audi")) {
    return (
      <svg viewBox="0 0 180 80" role="img" aria-label="Audi logo">
        <circle cx="52" cy="40" r="20" />
        <circle cx="78" cy="40" r="20" />
        <circle cx="104" cy="40" r="20" />
        <circle cx="130" cy="40" r="20" />
      </svg>
    );
  }

  if (normalized.includes("lexus")) {
    return (
      <svg viewBox="0 0 170 80" role="img" aria-label="Lexus logo">
        <ellipse cx="62" cy="40" rx="38" ry="25" />
        <path d="M70 22 48 58h42" />
        <text x="118" y="47">LEXUS</text>
      </svg>
    );
  }

  if (normalized.includes("ferrari")) {
    return (
      <svg viewBox="0 0 170 80" role="img" aria-label="Ferrari logo">
        <path d="M36 13h44l-6 54H42Z" />
        <text x="58" y="52">F</text>
        <text x="112" y="47">Ferrari</text>
      </svg>
    );
  }

  if (normalized.includes("lamborghini")) {
    return (
      <svg viewBox="0 0 210 80" role="img" aria-label="Lamborghini logo">
        <path d="M48 12 82 26v28L48 68 14 54V26Z" />
        <text x="48" y="46">L</text>
        <text x="108" y="47">Lamborghini</text>
      </svg>
    );
  }

  if (normalized.includes("mclaren")) {
    return (
      <svg viewBox="0 0 200 80" role="img" aria-label="McLaren logo">
        <text x="54" y="48">McLaren</text>
        <path d="M126 27c22-4 38 2 48 12-16-4-31 1-48 14 8-10 8-18 0-26Z" />
      </svg>
    );
  }

  if (normalized.includes("maserati")) {
    return (
      <svg viewBox="0 0 190 80" role="img" aria-label="Maserati logo">
        <path d="M58 17v46M47 48c9-7 13-17 11-31M69 48c-9-7-13-17-11-31M43 48h30M50 60h16" />
        <text x="96" y="48">Maserati</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 190 80" role="img" aria-label={`${brand} logo`}>
      <text x="95" y="48">{brand}</text>
    </svg>
  );
}

export function BrandCarousel() {
  const brands = [...siteConfig.customerVehicleBrands, ...siteConfig.customerVehicleBrands];

  return (
    <section className="brand-carousel" aria-label="Luxury car brands the studio has worked on">
      <div className="brand-carousel-heading">
        <span />
        <p>Luxury vehicles serviced</p>
      </div>
      <div className="brand-carousel-window">
        <div className="brand-carousel-track">
          {brands.map((brand, index) => (
            <div className="brand-logo-card" key={`${brand}-${index}`} aria-hidden={index >= siteConfig.customerVehicleBrands.length}>
              <BrandLogo brand={brand} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
