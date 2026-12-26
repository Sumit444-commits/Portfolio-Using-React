// Pure transition logic, kept separate so the complete typing cycle can be tested.
export const nextTypewriterFrame = (frame, texts) => {
  if (!texts.length) return frame;
  const role = texts[frame.index % texts.length] || "";
  const count = Math.min(frame.count, role.length);
  if (!frame.deleting && count === role.length) return { ...frame, deleting: true };
  if (frame.deleting && count === 0) return { index: (frame.index + 1) % texts.length, count: 0, deleting: false };
  return { ...frame, count: count + (frame.deleting ? -1 : 1) };
};
