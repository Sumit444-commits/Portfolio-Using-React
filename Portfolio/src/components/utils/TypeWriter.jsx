import { useEffect, useState } from "react";
import { nextTypewriterFrame } from "./typewriterState";

const Typewriter = ({ texts = [], speed = 90, darkMode = false }) => {
  const [frame, setFrame] = useState({ index: 0, count: 0, deleting: false });
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const role = texts[frame.index % (texts.length || 1)] || "";
  const count = Math.min(frame.count, role.length);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event) => setReducedMotion(event.matches);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion || !role || !texts.length) return undefined;
    const atEnd = !frame.deleting && count === role.length;
    const atStart = frame.deleting && count === 0;
    const delay = atEnd ? 1700 : atStart ? 260 : frame.deleting ? Math.max(35, speed * 0.5) : speed;
    const timer = window.setTimeout(() => {
      setFrame((previous) => nextTypewriterFrame(previous, texts));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [frame, count, role, texts, speed, reducedMotion]);

  const shownRole = reducedMotion ? texts[0] || "" : role;
  const article = /^[aeiou]/i.test(shownRole) ? "an" : "a";
  return (
    <p className={`text-xl md:text-2xl leading-8 mb-5 min-h-16 sm:min-h-8 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
      <span className="sr-only">{texts.join(", ")}</span>
      <span aria-hidden="true">
        I'm {article}{" "}
        <span className={`font-semibold ${darkMode ? "text-blue-400" : "text-blue-700"}`}>
          {reducedMotion ? shownRole : shownRole.slice(0, count)}
          {!reducedMotion && <span className="inline-block h-[1em] w-[2px] bg-current ml-1 align-[-0.14em] typewriter-caret" />}
        </span>
      </span>
    </p>
  );
};

export default Typewriter;
