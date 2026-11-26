import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext.jsx';
import { EASE, inView, reveal, stagger } from '../lib/motion.js';
import SectionHeading from './ui/SectionHeading.jsx';

const line = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 0.9, ease: EASE } },
};

export default function Process() {
  const { t } = useLanguage();
  return (
    <section id="processo" aria-labelledby="process-title" className="section">
      <motion.div {...inView} variants={stagger} className="wrap">
        <SectionHeading id="process-title" title={t.process.title} />
        <motion.ol
          variants={stagger}
          className="mt-14 grid gap-x-8 gap-y-12 [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))] md:mt-20"
        >
          {t.process.steps.map((step, i) => (
            <motion.li key={i} variants={reveal} className="relative pt-9">
              <motion.span
                aria-hidden="true"
                variants={line}
                className="absolute left-0 right-0 top-0 h-px origin-left bg-[var(--line-strong)]"
              />
              <span aria-hidden="true" className="absolute -top-[4px] left-0 h-[9px] w-[9px] rounded-full bg-paper" />
              <span className="tnum font-display text-[17px] italic text-stone">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 text-[21px] font-semibold leading-snug tracking-[-0.01em]">{step.title}</h3>
              <p className="mt-3 max-w-[34ch] text-[16px] leading-relaxed text-stone">{step.text}</p>
            </motion.li>
          ))}
        </motion.ol>
      </motion.div>
    </section>
  );
}
