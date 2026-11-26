// Fade + slide-up sutil, disparado uma vez quando a seção entra na tela.
export const EASE = [0.23, 1, 0.32, 1];

export const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

export const inView = { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.2 } };
