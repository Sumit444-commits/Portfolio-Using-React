import { useEffect, useRef } from "react";

// Cropped, decorative engineering-style cogs: ambient rotation plus scroll response.
// They are not a calibrated or meshing mechanical assembly.
const gears = [
  { position: "gear-left-upper", size: 214, teeth: 34, speed: 420, duration: 68, phase: 12 },
  { position: "gear-left-middle", size: 110, teeth: 20, speed: -710, duration: 42, phase: 4 },
  { position: "gear-left-lower", size: 270, teeth: 40, speed: 350, duration: 84, phase: 19 },
  { position: "gear-right-upper", size: 308, teeth: 44, speed: -315, duration: 91, phase: 6 },
  { position: "gear-right-middle", size: 136, teeth: 24, speed: 600, duration: 50, phase: 31 },
  { position: "gear-right-lower", size: 192, teeth: 32, speed: -460, duration: 63, phase: 23 },
];

function gearPolygon(teeth) {
  const points = [];
  for (let i = 0; i < teeth; i++) {
    for (const [fraction, radius] of [[0, 45], [.22, 49.6], [.66, 49.6], [.88, 45]]) {
      const a = ((i + fraction) / teeth) * Math.PI * 2;
      points.push(`${(50 + Math.cos(a) * radius).toFixed(2)}% ${(50 + Math.sin(a) * radius).toFixed(2)}%`);
    }
  }
  return `polygon(${points.join(",")})`;
}

export default function DynamicBackground({ darkMode }) {
  const ref = useRef(null);
  useEffect(() => {
    const layer = ref.current;
    if (!layer) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const total = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const progress = Math.max(0, Math.min(1, window.scrollY / total));
        layer.style.setProperty("--scroll-progress", progress);
      });
    };
    const resize = new ResizeObserver(update);
    resize.observe(document.body);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={ref} className={`edge-mechanics ${darkMode ? "edge-mechanics-dark" : ""}`} aria-hidden="true">
      {gears.map(gear => (
        <div className={`gear-position ${gear.position}`} key={gear.position}
          style={{
            "--gear-size": `${gear.size}px`,
            "--gear-speed": `${gear.speed}deg`,
            "--gear-phase": `${gear.phase}deg`,
            "--gear-duration": `${gear.duration}s`,
            "--gear-outline": gearPolygon(gear.teeth),
            "--gear-direction": gear.speed < 0 ? "reverse" : "normal"
          }}>
          <div className="gear-calibration"/>
          <div className="edge-gear">
            <div className="gear-rotor">
              <div className="gear-teeth"/>
              <div className="gear-rim"/>
              <div className="gear-spokes"/>
              <div className="gear-inner-rim"/>
              <div className="gear-hub"/>
            </div>
          </div>
        </div>
      ))}
      <div className="engineering-rail engineering-rail-left"/>
      <div className="engineering-rail engineering-rail-right"/>
    </div>
  );
}
