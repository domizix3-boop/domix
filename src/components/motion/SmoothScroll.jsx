import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { useReducedMotionPref } from '../../lib/useMedia.js';

// Scroll suave com Lenis. Com "reduzir movimento" nem inicia: fica o scroll nativo.
export default function SmoothScroll() {
  const reduce = useReducedMotionPref();

  useEffect(() => {
    if (reduce) return undefined;
    const navH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      anchors: { offset: -(navH + 16) },
    });
    return () => lenis.destroy();
  }, [reduce]);

  return null;
}
