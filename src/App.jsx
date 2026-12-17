import { useEffect, useRef, useState } from "react";
import Events from "./Events";
import Footer from "./Footer";
import Hero from "./Hero";
import Navbar from "./Navbar";
import Register from "./Register";
import Schedule from "./Schedule";
import Testimonials from "./Testimonials";

// ============================================
//  SETTINGS: change only these values
// ============================================
const SETTINGS = {
  text: "Inspiria 6.0",
  textColor: "#c9ab6b",
  font: "'Cormorant Garamond', Georgia, serif",
  fontWeight: 600,
  logoSize: 1.45,
  introScale: 2.6,
  logoTop: 14,
  logoLeft: 18,
  background: "#070c1a",
  dotColor: "#cfd9ff",
  goldDotColor: "#e0c27e",
  dotCount: 520,
  galaxySpeed: 1,
  sparkColor: "#e0c27e",
  sparkSize: 2.4,
  sparksPerMove: 2,
  starGlow: "#e0c27e",
  starFlyTime: 850, // intro comet reaching the center
  typeSpeed: 95, // typing each letter in center
  logoMoveTime: 950, // logo gliding back to top-left corner
  cometIntervalMs: 5000, // background comet passes every 5 seconds
};
const S = SETTINGS;

const css = `
.sky {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
}
.logo {
  position: fixed;
  left: ${S.logoLeft}px;
  top: ${S.logoTop}px;
  z-index: 35;
  margin: 0;
  white-space: nowrap;
  color: ${S.textColor};
  font: ${S.fontWeight} ${S.logoSize}rem/1.2 ${S.font};
  font-variant-numeric: lining-nums;
  transform-origin: 0 0;
  cursor: pointer;
  text-shadow: 0 4px 18px rgba(7, 12, 26, 0.95);
}
.star {
  position: fixed;
  left: 0;
  top: 0;
  z-index: 36;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 0 16px 6px ${S.starGlow};
  opacity: 0;
  pointer-events: none;
}
.star::after {
  content: '';
  position: absolute;
  right: 4px;
  top: 3px;
  width: 120px;
  height: 2px;
  background: linear-gradient(90deg, transparent, #fff);
  transform-origin: 100% 50%;
  transform: rotate(var(--tail, 0deg));
}
.top-veil {
  position: fixed;
  inset: 0 0 auto;
  height: 66px;
  z-index: 25;
  pointer-events: none;
  background: linear-gradient(180deg, rgba(7, 12, 26, 0.94) 35%, transparent);
}
@media (max-width: 600px) {
  .logo { font-size: ${S.logoSize * 0.92}rem; left: 16px; top: 14px; }
  .star { width: 6px; height: 6px; }
  .star::after { width: 70px; top: 2px; }
}
`;

export default function App() {
  const skyRef = useRef(null);
  const logoRef = useRef(null);
  const starRef = useRef(null);
  const [ready, setReady] = useState(
    () => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  // Galaxy background, 5-second background comets, and mouse trail
  useEffect(() => {
    const c = skyRef.current;
    const x = c.getContext("2d");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sparks = [];
    const comets = [];
    let frame;
    let lastCometAt = performance.now() - 1000;

    const stars = Array.from({ length: S.dotCount }, (_, i) => {
      const d = Math.random() ** 0.7;
      const a =
        i < S.dotCount * 0.63
          ? (i % 3) * 2.094 + d * 5 + (Math.random() - 0.5) * 0.7
          : Math.random() * 6.283;
      return {
        d,
        a,
        s: Math.random() * 1.5 + 0.4,
        v: 0.00008 + (1 - d) * 0.0003,
        gold: Math.random() < 0.25,
      };
    });

    const spawnComet = () => {
      const fromLeft = Math.random() < 0.55;
      const speed = Math.max(c.width, c.height) * 0.011 + 6;
      const angle = fromLeft
        ? 0.35 + Math.random() * 0.25
        : Math.PI - (0.35 + Math.random() * 0.25);
      comets.push({
        x: fromLeft ? -60 : c.width + 60,
        y: Math.random() * c.height * 0.48 + 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: Math.min(180, c.width * 0.28) + 60,
        gold: Math.random() < 0.7,
      });
    };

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
        dot(
          c.width / 2 + Math.cos(a) * p.d * R,
          c.height / 2 + Math.sin(a) * p.d * R * 0.65,
          p.s,
          p.gold ? S.goldDotColor : S.dotColor,
          0.35 + 0.5 * (1 - p.d)
        );
      }

      if (!still && t - lastCometAt >= S.cometIntervalMs) {
        spawnComet();
        lastCometAt = t;
      }

      for (let i = comets.length - 1; i >= 0; i--) {
        const cm = comets[i];
        cm.x += cm.vx;
        cm.y += cm.vy;
        const mag = Math.hypot(cm.vx, cm.vy) || 1;
        const tx = cm.x - (cm.vx / mag) * cm.len;
        const ty = cm.y - (cm.vy / mag) * cm.len;

        const grad = x.createLinearGradient(tx, ty, cm.x, cm.y);
        grad.addColorStop(0, "rgba(224, 194, 126, 0)");
        grad.addColorStop(
          0.65,
          cm.gold ? "rgba(224, 194, 126, 0.45)" : "rgba(207, 217, 255, 0.45)"
        );
        grad.addColorStop(1, "#ffffff");

        x.save();
        x.globalAlpha = 0.92;
        x.strokeStyle = grad;
        x.lineWidth = 2.2;
        x.lineCap = "round";
        x.beginPath();
        x.moveTo(tx, ty);
        x.lineTo(cm.x, cm.y);
        x.stroke();

        x.shadowColor = cm.gold ? S.goldDotColor : S.dotColor;
        x.shadowBlur = 14;
        x.fillStyle = "#ffffff";
        x.beginPath();
        x.arc(cm.x, cm.y, 2.4, 0, 6.283);
        x.fill();
        x.restore();

        if (cm.x < -300 || cm.x > c.width + 300 || cm.y > c.height + 300) {
          comets.splice(i, 1);
        }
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
      for (let i = 0; i < S.sparksPerMove; i++) {
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.random() - 0.5,
          vy: Math.random() - 0.5,
          life: 1,
        });
      }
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

  // Reveal immediately if user scrolls during the intro
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 20) setReady(true);
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  // Simple once-on-load intro: comet passes -> Insperia 6.0 appears in center -> moves to top-left corner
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
      await Promise.race([document.fonts.ready, wait(1200)]);
      if (cancelled) return;
      const w = logo.offsetWidth;
      const h = logo.offsetHeight;
      const k = Math.min(S.introScale, (innerWidth * 0.8) / w);
      const L = (innerWidth - w * k) / 2;
      const T = (innerHeight - h * k) / 2;
      const y = T + (h * k) / 2;
      const home = logo.getBoundingClientRect();
      const mid = `translate(${L - home.left}px, ${T - home.top}px) scale(${k})`;
      logo.style.transform = mid;

      star.style.setProperty(
        "--tail",
        `${(Math.atan2(y + 40, L - innerWidth - 40) * 180) / Math.PI}deg`
      );
      await fly(
        [
          { transform: at(innerWidth + 40, -40), opacity: 1 },
          { transform: at(L, y), opacity: 1 },
        ],
        { duration: S.starFlyTime, easing: "ease-in" }
      );
      star.style.setProperty("--tail", "0deg");

      for (const s of letters) {
        s.style.visibility = "visible";
        await fly([{ transform: at(s.getBoundingClientRect().right, y), opacity: 1 }], {
          duration: S.typeSpeed,
        });
      }
      await fly([{ opacity: 0 }], { duration: 320 });
      await wait(80);
      if (cancelled) return;
      logo.style.transform = "none";
      logo.animate([{ transform: mid }, { transform: "none" }], {
        duration: S.logoMoveTime,
        easing: "cubic-bezier(.7,0,.2,1)",
      });
      await wait(450);
      if (!cancelled) setReady(true);
    })().catch(() => {});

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
      <h1
        ref={logoRef}
        className="logo"
        aria-label={S.text}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        {[...S.text].map((ch, i) => (
          <span key={i} aria-hidden="true">
            {ch === " " ? "\u00a0" : ch}
          </span>
        ))}
      </h1>
      <div ref={starRef} className="star" aria-hidden="true" />
      <div className="top-veil" aria-hidden="true" />
      <Navbar ready={ready} />
      <main className="site-content">
        <Hero ready={ready} />
        <Events />
        <Schedule />
        <Testimonials />
        <Register />
      </main>
      <Footer />
    </>
  );
}
