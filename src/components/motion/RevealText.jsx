import { Fragment } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE } from '../../lib/motion.js';

// Cada palavra sobe de dentro de uma máscara (overflow hidden), como uma cortina.
const rise = {
  hidden: { y: '115%' },
  show: (i) => ({ y: '0%', transition: { duration: 0.85, ease: EASE, delay: 0.06 + i * 0.045 } }),
};

// A folga (padding + margem negativa) evita cortar acentos, descendentes e itálico.
export function Mask({ i = 0, children }) {
  return (
    <span className="-mx-[0.06em] -mb-[0.14em] -mt-[0.1em] inline-block overflow-hidden px-[0.06em] pb-[0.14em] pt-[0.1em] align-top">
      <motion.span className="inline-block" variants={rise} custom={i}>
        {children}
      </motion.span>
    </span>
  );
}

export const words = (text) => text.split(/\s+/).filter(Boolean);

export function RevealWords({ text, start = 0 }) {
  return words(text).map((w, i) => (
    <Fragment key={i}>
      {i > 0 && ' '}
      <Mask i={start + i}>{w}</Mask>
    </Fragment>
  ));
}

// Título com reveal. `onLoad` anima ao montar (hero); senão, ao entrar na tela, uma vez.
export default function RevealText({ as = 'h2', text, children, onLoad = false, className = '', ...props }) {
  const Tag = motion[as];
  // Com "reduzir movimento" o título já nasce no lugar (nada fica escondido esperando animação).
  const reduce = useReducedMotion();
  const trigger = onLoad ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, amount: 0.5 } };
  return (
    <Tag initial={reduce ? false : 'hidden'} {...(reduce ? {} : trigger)} className={className} {...props}>
      {children ?? <RevealWords text={text} />}
    </Tag>
  );
}
