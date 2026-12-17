import { FOOTER_DATA, ORGANIZER } from "../data";
import "./Footer.css";

function renderLink(item) {
  return (
    <a
      key={item.label}
      href={item.href}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noreferrer" : undefined}
    >
      {item.label}
    </a>
  );
}

export default function Footer() {
  const { links, team, otherServices, phones, email, socials } = FOOTER_DATA;

  return (
    <footer id="footer" className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-emblem" aria-hidden="true">
            <svg viewBox="0 0 48 48" fill="none">
              <path
                d="M24 4L44 24L24 44L4 24L24 4Z"
                stroke="currentColor"
                strokeWidth="2.5"
              />
              <path
                d="M24 12L36 24L24 36L12 24L24 12Z"
                fill="currentColor"
                fillOpacity="0.22"
                stroke="currentColor"
                strokeWidth="1.8"
              />
            </svg>
          </div>
          <h3>{ORGANIZER}</h3>
        </div>

        <div className="footer-col">
          <h4>Links</h4>
          {links.map(renderLink)}
        </div>

        <div className="footer-col">
          <h4>Team</h4>
          {team.map(renderLink)}
        </div>

        <div className="footer-col">
          <h4>Other services</h4>
          {otherServices.map(renderLink)}
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          {phones.map((num) => (
            <a key={num} href={`tel:${num.replace(/[^+\d]/g, "")}`}>
              {num}
            </a>
          ))}
          <a href={`mailto:${email}`}>{email}</a>

          <div className="footer-socials" aria-label="Social Media">
            <a
              href={socials.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="social-btn"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href={socials.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="social-btn"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M14.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.6V3.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V10H8.5v3h2.8v8h3.2z" />
              </svg>
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="social-btn"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="M8 10v7M8 7.5v.1M12 17v-4.2c0-1.6 1-2.6 2.3-2.6 1.3 0 2.2.9 2.2 2.6V17" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
