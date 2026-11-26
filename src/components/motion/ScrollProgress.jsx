import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

// Linha fina no topo: só scaleX (transform), ligada ao progresso do scroll.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const progress = useTransform(scrollYProgress, [0, 1], [0, 1], { clamp: true });
  const scaleX = useSpring(progress, { stiffness: 260, damping: 40, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-paper"
      style={{ scaleX }}
    />
  );
}
