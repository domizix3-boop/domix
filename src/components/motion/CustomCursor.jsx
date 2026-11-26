import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useRichPointer } from '../../lib/useMedia.js';

const INTERACTIVE = 'a, button, summary, label, [role="button"], [data-cursor]';

function Cursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  // O anel segue com atraso (mola); o ponto acompanha o mouse direto.
  const ringX = useSpring(x, { stiffness: 420, damping: 34, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 420, damping: 34, mass: 0.6 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const visibleRef = useRef(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('has-cursor');
    let frame = 0;
    let px = 0;
    let py = 0;

    const flush = () => {
      frame = 0;
      x.set(px);
      y.set(py);
    };
    const onMove = (e) => {
      px = e.clientX;
      py = e.clientY;
      if (!frame) frame = requestAnimationFrame(flush);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
    };
    const onOver = (e) => setHovering(Boolean(e.target.closest?.(INTERACTIVE)));
    const onOut = (e) => {
      if (!e.relatedTarget) {
        visibleRef.current = false;
        setVisible(false);
      }
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('mouseout', onOut, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      root.classList.remove('has-cursor');
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('mouseout', onOut);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, [x, y]);

  const spring = { type: 'spring', duration: 0.35, bounce: 0.1 };
  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[80] mix-blend-difference will-change-transform"
        style={{ x: ringX, y: ringY }}
      >
        <motion.div
          className="-ml-[18px] -mt-[18px] h-9 w-9 rounded-full border border-paper"
          initial={false}
          animate={{
            scale: pressed ? 0.85 : hovering ? 1.75 : 1,
            opacity: visible ? (hovering ? 0.9 : 0.45) : 0,
          }}
          transition={spring}
        />
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[80] mix-blend-difference will-change-transform"
        style={{ x, y }}
      >
        <motion.div
          className="-ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-paper"
          initial={false}
          animate={{ opacity: visible ? 1 : 0 }}
          transition={{ duration: 0.15 }}
        />
      </motion.div>
    </>
  );
}

// Só monta em desktop com mouse e sem "reduzir movimento": zero custo no celular.
export default function CustomCursor() {
  const rich = useRichPointer();
  return rich ? <Cursor /> : null;
}
