
import { useEffect, useRef } from "react";
import Navbar from "./Navbar";


// ============================================
//  SETTINGS: change only these values
// ============================================
const SETTINGS = {
  // Logo text
  text: "Insperia 6.0",
  textColor: "#c9ab6b",
  font: "'Cormorant Garamond', Georgia, serif", // also change the @import line below for a new Google Font
  fontWeight: 600,

  // Logo size and position
  logoSize: 1.5,      // size in the corner (in rem): bigger number = bigger logo
  introScale: 3,      // how many times bigger it is while typing in the middle
  logoTop: 12,        // distance from the top (px)
  logoLeft: 20,       // distance from the left (px)

  // Background galaxy
  background: "#070c1a",
  dotColor: "#cfd9ff",
  goldDotColor: "#e0c27e",
  dotCount: 600,      // number of dots
  galaxySpeed: 1,     // 2 = twice as fast, 0.5 = half

  // Mouse trail and shooting star
  sparkColor: "#e0c27e",
  sparkSize: 2.5,
  sparksPerMove: 2,
  starGlow: "#e0c27e",

  // Timing in milliseconds (1000 = 1 second)
  starFlyTime: 1100,  // shooting star reaching the middle
  typeSpeed: 150,     // time for each letter
  logoMoveTime: 1200, // logo moving to the corner
};
const S = SETTINGS;

// Styling (uses the settings above)
const css = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600&display=swap');
html, body { margin: 0; padding: 0; background: ${S.background}; overflow: hidden; }
.sky { position: fixed; inset: 0; width: 100%; height: 100%; }
.logo { position: fixed; left: ${S.logoLeft}px; top: ${S.logoTop}px; margin: 0; white-space: nowrap; color: ${S.textColor};
  font: ${S.fontWeight} ${S.logoSize}rem/1.2 ${S.font}; transform-origin: 0 0; }
.star { position: fixed; left: 0; top: 0; width: 8px; height: 8px; border-radius: 50%; background: #fff;
  box-shadow: 0 0 16px 6px ${S.starGlow}; opacity: 0; pointer-events: none; }
.star::after { content: ''; position: absolute; right: 4px; top: 3px; width: 120px; height: 2px;
  background: linear-gradient(90deg, transparent, #fff); transform-origin: 100% 50%;
  transform: rotate(var(--tail, 0deg)); }
  /* Phone adaptivity */
html, body { touch-action: none; }

@media (max-width: 600px) {
  .logo { font-size: ${S.logoSize * 0.85}rem; left: 14px; }
  .star { width: 6px; height: 6px; }
  .star::after { width: 70px; top: 2px; }
}
`;

export default function App() {
  const skyRef = useRef(null);
  const logoRef = useRef(null);
  const starRef = useRef(null);

  // Galaxy background and mouse trail
  useEffect(() => {
    const c = skyRef.current;
    const x = c.getContext("2d");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sparks = [];
    let frame;

    const stars = Array.from({ length: S.dotCount }, (_, i) => {
      const d = Math.random() ** 0.7;
      const a = i < S.dotCount * 0.63 ? (i % 3) * 2.094 + d * 5 + (Math.random() - 0.5) * 0.7 : Math.random() * 6.283;
      return { d, a, s: Math.random() * 1.5 + 0.4, v: 0.00008 + (1 - d) * 0.0003, gold: Math.random() < 0.25 };
    });

    const dot = (px, py, r, color, alpha) => {
      x.globalAlpha = alpha;
      x.fillStyle = color;
      x.beginPath();
      x.arc(px, py, r, 0, 6.283);
      x.fill();
    };

    const draw = (t) => {
      x.clearRect(0, 0, c.width, c.height);
      const R = Math.hypot(c.width, c.height) / 2;
      for (const p of stars) {
        const a = p.a + t * p.v * S.galaxySpeed;
        dot(c.width / 2 + Math.cos(a) * p.d * R, c.height / 2 + Math.sin(a) * p.d * R * 0.65,
          p.s, p.gold ? S.goldDotColor : S.dotColor, 0.35 + 0.5 * (1 - p.d));
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.02;
        if (p.life <= 0) sparks.splice(i, 1);
        else dot(p.x, p.y, p.life * S.sparkSize, S.sparkColor, p.life);
      }
      if (!still) frame = requestAnimationFrame(draw);
    };

    const resize = () => {
      c.width = innerWidth;
      c.height = innerHeight;
      if (still) draw(0);
    };
    const move = (e) => {
      if (still) return;
      for (let i = 0; i < S.sparksPerMove; i++)
        sparks.push({ x: e.clientX, y: e.clientY, vx: Math.random() - 0.5, vy: Math.random() - 0.5, life: 1 });
    };

    addEventListener("resize", resize);
    addEventListener("pointermove", move);
    resize();
    if (!still) frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
      removeEventListener("pointermove", move);
    };
  }, []);

  // Shooting star types the name, then it moves to the corner
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const logo = logoRef.current;
    const star = starRef.current;
    const letters = [...logo.children];
    let cancelled = false;
    letters.forEach((s) => (s.style.visibility = "hidden"));

    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const at = (px, py) => `translate(${px}px, ${py}px)`;
    const fly = async (frames, options) => {
      if (cancelled) throw new Error("cancelled");
      await star.animate(frames, { fill: "forwards", ...options }).finished;
    };

    (async () => {
      await Promise.race([document.fonts.ready, wait(1500)]);
      if (cancelled) return;
      const w = logo.offsetWidth;
      const h = logo.offsetHeight;
      const k = Math.min(S.introScale, (innerWidth * 0.85) / w);
      const L = (innerWidth - w * k) / 2;
      const T = (innerHeight - h * k) / 2;
      const y = T + (h * k) / 2;
      const home = logo.getBoundingClientRect();
      const mid = `translate(${L - home.left}px, ${T - home.top}px) scale(${k})`;
      logo.style.transform = mid;

      star.style.setProperty("--tail", `${(Math.atan2(y + 40, L - innerWidth - 40) * 180) / Math.PI}deg`);
      await fly(
        [{ transform: at(innerWidth + 40, -40), opacity: 1 }, { transform: at(L, y), opacity: 1 }],
        { duration: S.starFlyTime, easing: "ease-in" }
      );
      star.style.setProperty("--tail", "0deg");

      for (const s of letters) {
        s.style.visibility = "visible";
        await fly([{ transform: at(s.getBoundingClientRect().right, y), opacity: 1 }], { duration: S.typeSpeed });
      }
      await fly([{ opacity: 0 }], { duration: 400 });
      await wait(100);
      if (cancelled) return;
      logo.style.transform = "none";
      logo.animate([{ transform: mid }, { transform: "none" }], {
        duration: S.logoMoveTime,
        easing: "cubic-bezier(.7,0,.2,1)",
      });
    })().catch(() => {}); // cancelled animations end up here

    return () => {
      cancelled = true;
      [...star.getAnimations(), ...logo.getAnimations()].forEach((a) => a.cancel());
      logo.style.transform = "";
      letters.forEach((s) => (s.style.visibility = ""));
    };
  }, []);

  return (
    <>
      <style>{css}</style>
      <canvas ref={skyRef} className="sky" aria-hidden="true" />
      <h1 ref={logoRef} className="logo" aria-label={S.text}>
        {[...S.text].map((ch, i) => (
          <span key={i} aria-hidden="true">{ch === " " ? "\u00a0" : ch}</span>
        ))}
      </h1>
      <div ref={starRef} className="star" aria-hidden="true" />
      <Navbar />
      
    </>
  );
}