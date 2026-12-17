import { useState } from "react";
import { GALLERY } from "../data";
import "./Gallery.css";

function normalizeItem(item, index) {
  if (typeof item === "string") {
    return {
      src: item,
      caption: `Inspiria Moment #${index + 1}`,
      tag: "Gallery",
    };
  }
  return {
    src: item?.src || "",
    caption: item?.caption || `Inspiria Moment #${index + 1}`,
    tag: item?.tag || "Gallery",
  };
}

export default function Gallery() {
  const [selected, setSelected] = useState(null);
  const items = GALLERY.map(normalizeItem);
  // Duplicate items once for seamless sideways floating loop
  const loopItems = [...items, ...items];

  return (
    <div className="gallery-wrap">
      <div className="gallery-marquee" aria-label="Event image gallery">
        <div className="gallery-track">
          {loopItems.map((item, idx) => (
            <figure
              key={`${item.caption}-${idx}`}
              className="gallery-item"
              aria-hidden={idx >= items.length}
            >
              {item.src ? (
                <button
                  type="button"
                  className="gallery-btn"
                  tabIndex={idx >= items.length ? -1 : 0}
                  onClick={() => setSelected(item)}
                  aria-label={`View ${item.caption}`}
                >
                  <img src={item.src} alt={item.caption} loading="lazy" />
                  <figcaption className="gallery-caption">
                    <span className="gallery-tag">{item.tag}</span>
                    <strong>{item.caption}</strong>
                  </figcaption>
                </button>
              ) : (
                <div className="gallery-placeholder">
                  <span className="gallery-star" aria-hidden="true">✦</span>
                  <span className="gallery-tag">{item.tag}</span>
                  <strong>{item.caption}</strong>
                  <small>Add photo in public/ &amp; data.js</small>
                </div>
              )}
            </figure>
          ))}
        </div>
      </div>

      {selected && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={selected.caption}
          onClick={() => setSelected(null)}
        >
          <div className="gallery-lightbox-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="gallery-close"
              aria-label="Close preview"
              onClick={() => setSelected(null)}
            >
              ✕
            </button>
            <img src={selected.src} alt={selected.caption} />
            <p>{selected.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
