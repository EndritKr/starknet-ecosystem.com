import { useEffect, useState } from "react";

const GLYPHS = "01|>#*+/<\\%$";
const SCRAMBLE_COLOR = "#8C52E0";

type DecryptTextProps = {
  text: string;
  duration?: number;
  delay?: number;
  // Bump this value to replay the effect (e.g. on hover).
  trigger?: number;
  // Do not play on mount, only when `trigger` changes.
  skipInitial?: boolean;
};

// Text that "decrypts": random violet glyphs lock into the real characters one by one.
// Renders the final text on the server so there is no layout shift or SEO impact.
function DecryptText({ text, duration = 1100, delay = 0, trigger = 0, skipInitial = false }: DecryptTextProps) {
  const [locked, setLocked] = useState(text.length);

  useEffect(() => {
    if (skipInitial && trigger === 0) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let frame = 0;
    const timeout = setTimeout(() => {
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        setLocked(Math.floor(progress * text.length));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      setLocked(0);
      frame = requestAnimationFrame(tick);
    }, delay);
    return () => {
      clearTimeout(timeout);
      cancelAnimationFrame(frame);
    };
  }, [text, duration, delay, trigger, skipInitial]);

  if (locked >= text.length) return <>{text}</>;

  return (
    <>
      {text.slice(0, locked)}
      {Array.from(text.slice(locked)).map((char, i) =>
        char === " " ? (
          " "
        ) : (
          // eslint-disable-next-line react/no-array-index-key
          <span key={i} style={{ color: SCRAMBLE_COLOR }}>
            {GLYPHS[Math.floor(Math.random() * GLYPHS.length)]}
          </span>
        )
      )}
    </>
  );
}

export default DecryptText;
