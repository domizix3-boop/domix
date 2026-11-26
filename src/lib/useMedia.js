import { useEffect, useState } from 'react';

export const FINE_POINTER = '(hover: hover) and (pointer: fine)';
export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

// Lê a media query já no primeiro render (sem piscar) e acompanha mudanças.
export function useMedia(query) {
  const [matches, setMatches] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

export const useReducedMotionPref = () => useMedia(REDUCED_MOTION);

// Mouse de verdade e movimento liberado: só aí montam cursor, ímã e tilt.
export function useRichPointer() {
  const fine = useMedia(FINE_POINTER);
  const reduce = useMedia(REDUCED_MOTION);
  return fine && !reduce;
}
