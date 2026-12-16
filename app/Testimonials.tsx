export type Testimonial = { quote: string; name: string; business: string };

// Shows nothing until it gets reviews. Only pass real reviews from real customers, with their permission.
export default function Testimonials({ items }: { items: Testimonial[] }) {
  if (items.length === 0) return null;
  const half = Math.ceil(items.length / 2);
  const rows = [items.slice(0, half), items.slice(half)].filter((row) => row.length > 0);

  return (
    <section className="testimonials" id="testimonials">
      <div className="section-heading" data-reveal>
        <div>
          <h2>
            לקוחות
            <br />
            ממליצים.
          </h2>
        </div>
      </div>
      <div className="testimonials-float" data-reveal>
        {rows.map((row, rowIndex) => (
          <div className={`testimonials-row${rowIndex % 2 ? " is-reverse" : ""}`} key={rowIndex}>
            <div className="testimonials-track">
              {[...row, ...row].map((item, index) => (
                <figure
                  className="testimonial-card"
                  key={`${item.name}-${index}`}
                  aria-hidden={index >= row.length ? true : undefined}
                >
                  <div className="testimonial-stars" aria-label="5 כוכבים">★★★★★</div>
                  <blockquote>{item.quote}</blockquote>
                  <figcaption>
                    <strong>{item.name}</strong>
                    <span>{item.business}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
