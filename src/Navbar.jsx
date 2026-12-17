import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./Navbar.css";

// Change menu names here. "id" must match the id of the page section.
const LINKS = [
  { id: "home", label: "Home" },
  { id: "events", label: "Events" },
  { id: "schedule", label: "Schedule" },
  { id: "testimonials", label: "Testimonials" },
  { id: "register", label: "Register" },
];

export default function Navbar({ ready = true }) {
  const [open, setOpen] = useState(false); // mobile menu open or closed
  const [active, setActive] = useState("home");
  const [hover, setHover] = useState(null);
  const [comet, setComet] = useState(0);
  const linkRefs = useRef({});

  // Move the comet under the hovered (or active) link on desktop
  useLayoutEffect(() => {
    const place = () => {
      const el = linkRefs.current[hover || active];
      if (el) setComet(el.offsetLeft + el.offsetWidth / 2);
    };
    place();
    document.fonts.ready.then(place);
    addEventListener("resize", place);
    return () => removeEventListener("resize", place);
  }, [hover, active, ready]);

  // Scroll spy: highlight the section currently in view
  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Close the phone menu with the Escape key
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  return (
    <nav className={`nav ${open ? "open" : ""} ${ready ? "nav-ready" : ""}`} aria-label="Main">
      <ul className="nav-menu" onMouseLeave={() => setHover(null)}>
        {LINKS.map((link, i) => (
          <li
            key={link.id}
            style={{ "--i": i }}
            ref={(el) => (linkRefs.current[link.id] = el)}
          >
            <a
              href={`#${link.id}`}
              className={`nav-link ${link.id === "register" ? "nav-register" : ""}`}
              aria-current={active === link.id ? "page" : undefined}
              onMouseEnter={() => setHover(link.id)}
              onClick={() => {
                setActive(link.id);
                setOpen(false);
              }}
            >
              {link.label}
            </a>
          </li>
        ))}
        <li className="nav-comet" style={{ left: comet }} aria-hidden="true" />
      </ul>

      {/* 3-dash hamburger menu button at top-right (mobile) */}
      <button
        type="button"
        className="nav-toggle"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}
