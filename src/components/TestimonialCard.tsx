type Props = {
  quote: string;
  name: string;
  vehicle: string;
};

export function TestimonialCard({ quote, name, vehicle }: Props) {
  return (
    <article className="testimonial-card">
      <div className="stars" aria-label="5 star review">
        ★★★★★
      </div>
      <blockquote>“{quote}”</blockquote>
      <p>
        {name} <span>{vehicle}</span>
      </p>
    </article>
  );
}
