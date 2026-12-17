import { useEffect, useRef, useState } from "react";
import { EVENT, SCHEDULE } from "../data";
import "./Schedule.css";

export default function Schedule() {
  const [visible, setVisible] = useState(() => {
    if (typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return Object.fromEntries(SCHEDULE.map((_, idx) => [idx, true]));
    }
    return {};
  });
  const itemRefs = useRef([]);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.index);
            setVisible((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.22, rootMargin: "0px 0px -40px 0px" }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="schedule" className="section schedule-section">
      <div className="section-inner">
        <div className="section-header">
          <h2 className="section-title">
            Event <span>Schedule</span>
          </h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            Scroll through the {EVENT} timeline as each session unfolds.
          </p>
        </div>

        <ol className="timeline">
          {SCHEDULE.map((item, idx) => (
            <li
              key={`${item.time}-${item.title}`}
              ref={(el) => (itemRefs.current[idx] = el)}
              data-index={idx}
              className={`timeline-item ${visible[idx] ? "is-visible" : ""}`}
            >
              <div className="timeline-node" aria-hidden="true">
                <span>✦</span>
              </div>
              <div className="timeline-card glass-card">
                <div className="timeline-meta">
                  <time className="timeline-time">{item.time}</time>
                  {item.tag && <span className="timeline-tag">{item.tag}</span>}
                  <span className="timeline-step">0{idx + 1}</span>
                </div>
                <h3>{item.title}</h3>
                {item.detail && <p>{item.detail}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
