import { useState } from "react";
import { ABOUT, EVENT, ORGANIZER, TPC_POINTS } from "../data";
import Gallery from "./Gallery";
import Speakers from "./Speakers";
import "./Events.css";

const TABS = [EVENT, "Speakers", "Image Gallery", `About ${ORGANIZER}`];

export default function Events() {
  const [tab, setTab] = useState(0);

  const stepTab = (dir) => {
    setTab((prev) => (prev + dir + TABS.length) % TABS.length);
  };

  return (
    <section id="events" className="section events-section">
      <div className="events-grid-bg" aria-hidden="true" />
      <div className="section-inner">
        <div className="section-header">
          <h2 className="section-title">
            Explore <span>{EVENT}</span>
          </h2>
          <div className="section-divider" />
        </div>

        {/* Comfortable rotating-orbit switcher */}
        <div className="orbit-bar">
          <button
            type="button"
            className="orbit-arrow"
            aria-label="Previous section"
            onClick={() => stepTab(-1)}
          >
            ‹
          </button>

          <div className="tabs" role="tablist" aria-label={`Explore ${EVENT}`}>
            {TABS.map((name, i) => (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={tab === i}
                aria-pressed={tab === i}
                onClick={() => setTab(i)}
              >
                <span className="orbit-orb" aria-hidden="true">
                  <span className="orbit-ring" />
                  <i />
                </span>
                <span className="orbit-label">{name}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            className="orbit-arrow"
            aria-label="Next section"
            onClick={() => stepTab(1)}
          >
            ›
          </button>
        </div>

        <div className="panel glass-card fade" key={tab} role="tabpanel">
          {tab === 0 && (
            <div className="compact-about">
              <p>{ABOUT}</p>
            </div>
          )}

          {tab === 1 && <Speakers />}

          {tab === 2 && <Gallery />}

          {tab === 3 && (
            <div className="tpc-panel">
              <p className="tpc-summary">
                {ORGANIZER} empowers PCE students to transition from classrooms into real-world
                careers through mentorship, corporate connect, and {EVENT}.
              </p>
              <ul className="stars">
                {TPC_POINTS.map((point, i) => (
                  <li key={point} style={{ "--i": i }}>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
