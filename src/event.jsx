import { useState } from "react";
import { EVENT, ABOUT, TPC_POINTS } from "../data";
import Speakers from "./Speakers";
import Gallery from "./Gallery";
import "./Events.css";

const TABS = [EVENT, "Speakers", "Image Gallery", "About TPC-PCE"];

export default function Events() {
  const [tab, setTab] = useState(0);
  return (
    <section id="events">
      <h2>Explore {EVENT}</h2>
      <div className="tabs">
        {TABS.map((name, i) => (
          <button key={name} aria-pressed={tab === i} onClick={() => setTab(i)}>
            <i />{name}
          </button>
        ))}
      </div>
      <div className="panel fade" key={tab}>
        {tab === 0 && <p>{ABOUT}</p>}
        {tab === 1 && <Speakers />}
        {tab === 2 && <Gallery />}
        {tab === 3 && (
          <ul className="stars">
            {TPC_POINTS.map((p, i) => <li key={p} style={{ "--i": i }}>{p}</li>)}
          </ul>
        )}
      </div>
    </section>
  );
}
