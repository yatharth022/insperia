import { TESTIMONIALS } from "../data";
import "./Testimonials.css";

function normalizeTestimonial(item, index) {
  if (typeof item === "string") {
    return {
      quote: item,
      name: `Student Attendee ${index + 1}`,
      branch: "PCE",
    };
  }
  return {
    quote: item?.quote || "",
    name: item?.name || `Student Attendee ${index + 1}`,
    branch: item?.branch || "PCE",
  };
}

export default function Testimonials() {
  const entries = TESTIMONIALS.map(normalizeTestimonial);
  // Duplicate once for continuous seamless sideways floating marquee
  const loopEntries = [...entries, ...entries];

  return (
    <section id="testimonials" className="section testimonials-section">
      <div className="section-inner">
        <div className="section-header">
          <h2 className="section-title">
            <span>Testimonials</span>
          </h2>
          <div className="section-divider" />
        </div>
      </div>

      <div className="testimonials-marquee" aria-label="Student testimonials">
        <div className="testimonials-track">
          {loopEntries.map((entry, idx) => (
            <article
              key={`${entry.name}-${idx}`}
              className="testimonial-card glass-card"
              aria-hidden={idx >= entries.length}
            >
              <span className="quote-mark quote-open" aria-hidden="true">“</span>
              <p className="testimonial-quote">{entry.quote}</p>
              <span className="quote-mark quote-close" aria-hidden="true">”</span>

              <div className="testimonial-author">
                <strong>{entry.name}</strong>
                <span>{entry.branch}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
