import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./Navbar.css";

// Change menu names here. "id" must match the id of the page section.
const LINKS = [
  { id: "home", label: "Home" },
  { id: "events", label: "Events" },
  { id: "schedule", label: "Schedule" },
  { id: "testimonials", label: "Testimonials" },
  { id: "register", label: "Register" }, // styled as a button
];

export default function Navbar() {
  const [open, setOpen] = useState(false); // phone menu open or closed
  const [active, setActive] = useState("home"); // clicked link
  const [hover, setHover] = useState(null); // link under the mouse
  const [comet, setComet] = useState(0); // comet position on desktop
  const linkRefs = useRef({});

  // Move the comet under the hovered (or active) link
  useLayoutEffect(() => {
    const place = () => {
      const el = linkRefs.current[hover || active];
      if (el) setComet(el.offsetLeft + el.offsetWidth / 2);
    };
    place();
    document.fonts.ready.then(place);
    addEventListener("resize", place);
    return () => removeEventListener("resize", place);
  }, [hover, active]);

  // Close the phone menu with the Escape key
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  return (
    <nav className={open ? "nav open" : "nav"} aria-label="Main">
      <ul className="nav-menu" onMouseLeave={() => setHover(null)}>
        {LINKS.map((link, i) => (
          <li key={link.id} style={{ "--i": i }} ref={(el) => (linkRefs.current[link.id] = el)}>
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

      {/* Planet button: phone only */}
      <button
        type="button"
        className="nav-planet"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
      >
        <span />
      </button>
    </nav>
  );
}