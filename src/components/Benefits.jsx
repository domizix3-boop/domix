import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext.jsx';
import { inView, reveal, stagger } from '../lib/motion.js';
import Card from './ui/Card.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

export default function Benefits() {
  const { t } = useLanguage();
  return (
    <section aria-labelledby="benefits-title" className="section">
      <motion.div {...inView} variants={stagger} className="wrap">
        <SectionHeading id="benefits-title" title={t.benefits.title} />
        <motion.ul
          variants={stagger}
          className="mt-12 grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(240px,1fr))] md:mt-16"
        >
          {t.benefits.items.map((item, i) => (
            <motion.li key={i} variants={reveal}>
              <Card className="flex h-full flex-col p-7">
                <span aria-hidden="true" className="numeral-outline tnum font-display text-[64px] font-medium leading-none">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-8 text-[20px] md:mt-12 font-semibold leading-snug tracking-[-0.01em]">{item.title}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-stone">{item.text}</p>
              </Card>
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  );
}
