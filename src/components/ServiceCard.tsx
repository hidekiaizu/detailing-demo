import { motion } from "framer-motion";

type Props = {
  service: {
    title: string;
    description: string;
    ideal: string;
    price: string;
    image?: string;
    imagePosition?: string;
    imageClass?: string;
  };
};

export function ServiceCard({ service }: Props) {
  return (
    <motion.article className="service-card" whileHover={{ y: -8 }} transition={{ duration: 0.35 }}>
      {service.image ? (
        <img
          className="service-media service-photo"
          src={service.image}
          alt={`${service.title} vehicle detailing result`}
          loading="lazy"
          style={{ objectPosition: service.imagePosition ?? "center" }}
        />
      ) : (
        <div className={`service-media generated-asset ${service.imageClass ?? ""}`} />
      )}
      <div className="service-body">
        <p className="mini-label">{service.price}</p>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
        <small>Ideal for: {service.ideal}</small>
        <a href="#quote" aria-label={`Get a quote for ${service.title}`}>
          Learn More <span aria-hidden="true">→</span>
        </a>
      </div>
    </motion.article>
  );
}
