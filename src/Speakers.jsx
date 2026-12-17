import { SPEAKERS } from "../data";
import "./Speakers.css";

function getInitials(name) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

export default function Speakers() {
  return (
    <div className="speakers-wrap">
      <div className="speakers-head">
        <h3>Featured Speakers</h3>
        <p>Industry mentors, builders, and leaders joining the Inspiria 6.0 stage.</p>
      </div>

      <div className="speakers-grid">
        {SPEAKERS.map((speaker, idx) => (
          <article key={`${speaker.name}-${idx}`} className="speaker-card">
            <div className="speaker-avatar">
              {speaker.photo ? (
                <img src={speaker.photo} alt={speaker.name} loading="lazy" />
              ) : (
                <span className="speaker-monogram" aria-hidden="true">
                  {getInitials(speaker.name)}
                </span>
              )}
              {speaker.session && <span className="speaker-badge">{speaker.session}</span>}
            </div>

            <div className="speaker-info">
              <h4>{speaker.name}</h4>
              <p className="speaker-role">{speaker.role}</p>
              <div className="speaker-topic">
                <span>Topic</span>
                <p>{speaker.topic}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
