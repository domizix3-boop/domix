import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { inView, reveal, stagger } from '../lib/motion.js';
import SectionHeading from './ui/SectionHeading.jsx';

export default function FAQ() {
  const { t } = useLanguage();
  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <motion.div {...inView} variants={stagger} className="wrap grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading id="faq-title" title={t.faq.title} />
        </div>
        <motion.div variants={reveal} className="border-t border-line lg:col-span-8">
          {t.faq.items.map((item, i) => (
            <details key={i} className="faq-item group/faq border-b border-line">
              <summary className="flex min-h-[64px] cursor-pointer items-center justify-between gap-6 py-5 text-[17px] font-medium leading-snug transition-colors duration-200 hover:text-stone md:text-[19px]">
                <h3 className="font-medium">{item.q}</h3>
                <span className="faq-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-paper transition-colors group-hover/faq:border-[var(--line-strong)]">
                  <Plus size={16} strokeWidth={1.8} aria-hidden="true" />
                </span>
              </summary>
              <p className="max-w-[62ch] pb-6 pr-14 text-[16px] leading-relaxed text-stone md:text-[17px]">{item.a}</p>
            </details>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
