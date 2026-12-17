import { useEffect, useState } from "react";
import { EVENT, EVENT_DATE, REGISTER_URL } from "../data";
import "./Hero.css";

function getTimeLeft(targetIso) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    mins: Math.floor((totalSeconds % 3600) / 60),
    secs: totalSeconds % 60,
  };
}

function pad(n) {
  return String(n).padStart(2, "0");
}

export default function Hero({ ready = true }) {
  const [time, setTime] = useState(() => getTimeLeft(EVENT_DATE));
  const titleText = EVENT.toUpperCase();

  useEffect(() => {
    const id = setInterval(() => {
      setTime(getTimeLeft(EVENT_DATE));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: "Days", value: pad(time.days) },
    { label: "Hours", value: pad(time.hours) },
    { label: "Mins", value: pad(time.mins) },
    { label: "Secs", value: pad(time.secs) },
  ];

  return (
    <section id="home" className={`hero ${ready ? "hero-ready" : ""}`}>
      <div className="hero-inner">
        <div className="countdown" aria-label={`Countdown to ${EVENT}`}>
          {units.map((unit) => (
            <div key={unit.label} className="countdown-box">
              <strong>{unit.value}</strong>
              <span>{unit.label}</span>
            </div>
          ))}
        </div>

        <div className="hero-logo-stage">
          <h2 className="hero-title" data-text={titleText} aria-label={EVENT}>
            {titleText}
          </h2>
        </div>

        <div className="hero-actions">
          {REGISTER_URL ? (
            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-gold hero-glow-btn"
            >
              Register Now
            </a>
          ) : (
            <a href="#register" className="btn-gold hero-glow-btn">
              Register Now
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
