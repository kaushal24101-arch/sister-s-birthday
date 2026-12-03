import { useEffect, useRef, useState } from "react";

// true once the element has scrolled into view (re-arms if `resetKey` changes)
export function useInView(resetKey = 0, threshold = 0.35) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    setSeen(false);
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [resetKey, threshold]);
  return [ref, seen];
}

export const pick = (arr, not) => {
  let v; let guard = 0;
  do { v = arr[(Math.random() * arr.length) | 0]; } while (v === not && arr.length > 1 && guard++ < 10);
  return v;
};
