import { useEffect, useRef } from 'react';
import { motion, useSpring } from 'framer-motion';
import { useRichPointer } from '../../lib/useMedia.js';

const SPRING = { stiffness: 260, damping: 24, mass: 0.5 };
const clamp = (v, max) => Math.max(-max, Math.min(max, v));

// Puxa o botão alguns px na direção do mouse quando ele chega a ~60px da borda.
// No celular (ou com movimento reduzido) devolve o filho sem wrapper nenhum.
export default function Magnetic({ children, className = '', radius = 60, strength = 0.28, max = 12 }) {
  const rich = useRichPointer();
  const ref = useRef(null);
  const x = useSpring(0, SPRING);
  const y = useSpring(0, SPRING);

  useEffect(() => {
    if (!rich) return undefined;
    let frame = 0;
    let px = -1e4;
    let py = -1e4;

    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      // Centro "em repouso", descontando o deslocamento atual do próprio ímã.
      const cx = r.left + r.width / 2 - x.get();
      const cy = r.top + r.height / 2 - y.get();
      const dx = px - cx;
      const dy = py - cy;
      const near = Math.abs(dx) < r.width / 2 + radius && Math.abs(dy) < r.height / 2 + radius;
      x.set(near ? clamp(dx * strength, max) : 0);
      y.set(near ? clamp(dy * strength, max * 0.7) : 0);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onMove = (e) => {
      px = e.clientX;
      py = e.clientY;
      schedule();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', schedule);
      x.set(0);
      y.set(0);
    };
  }, [rich, radius, strength, max, x, y]);

  if (!rich) return children;
  return (
    <motion.span ref={ref} style={{ x, y }} className={`inline-flex ${className}`}>
      {children}
    </motion.span>
  );
}
