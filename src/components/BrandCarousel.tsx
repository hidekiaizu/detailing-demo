import astonMartinLogo from "simple-icons/icons/astonmartin.svg?raw";
import audiLogo from "simple-icons/icons/audi.svg?raw";
import bentleyLogo from "simple-icons/icons/bentley.svg?raw";
import bmwLogo from "simple-icons/icons/bmw.svg?raw";
import bugattiLogo from "simple-icons/icons/bugatti.svg?raw";
import ferrariLogo from "simple-icons/icons/ferrari.svg?raw";
import lamborghiniLogo from "simple-icons/icons/lamborghini.svg?raw";
import maseratiLogo from "simple-icons/icons/maserati.svg?raw";
import mclarenLogo from "simple-icons/icons/mclaren.svg?raw";
import porscheLogo from "simple-icons/icons/porsche.svg?raw";
import rollsRoyceLogo from "simple-icons/icons/rollsroyce.svg?raw";
import teslaLogo from "simple-icons/icons/tesla.svg?raw";
import { siteConfig } from "../data/siteConfig";

const brandIcons = {
  "Aston Martin": astonMartinLogo,
  Audi: audiLogo,
  Bentley: bentleyLogo,
  BMW: bmwLogo,
  Bugatti: bugattiLogo,
  Ferrari: ferrariLogo,
  Lamborghini: lamborghiniLogo,
  Maserati: maseratiLogo,
  McLaren: mclarenLogo,
  Porsche: porscheLogo,
  "Rolls-Royce": rollsRoyceLogo,
  Tesla: teslaLogo,
};

type BrandName = keyof typeof brandIcons;

function BrandLogo({ brand }: { brand: string }) {
  const svg = brandIcons[brand as BrandName];

  if (!svg) return null;

  return (
    <span
      className="brand-logo-svg"
      role="img"
      aria-label={`${brand} logo`}
      dangerouslySetInnerHTML={{ __html: svg.replace("<svg ", '<svg aria-hidden="true" focusable="false" ') }}
    />
  );
}

export function BrandCarousel({ className = "" }: { className?: string }) {
  const brands = siteConfig.customerVehicleBrands.filter((brand) => brand in brandIcons);
  const loopingBrands = [...brands, ...brands];

  return (
    <section className={`brand-carousel ${className}`.trim()} aria-label="Luxury car brands the studio has worked on">
      <div className="brand-carousel-copy">
        <p className="brand-carousel-kicker">Trusted by owners of premium vehicles</p>
        <a href="#results">See results</a>
      </div>
      <div className="brand-carousel-window">
        <div className="brand-carousel-track">
          {loopingBrands.map((brand, index) => (
            <div className="brand-logo-card" key={`${brand}-${index}`} aria-hidden={index >= brands.length}>
              <BrandLogo brand={brand} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
