import { motion } from 'framer-motion';
import { Megaphone, Search, TrendingUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { inView, reveal, stagger } from '../lib/motion.js';
import Card from './ui/Card.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

const ICONS = [Megaphone, TrendingUp, Search];

export default function Problem() {
  const { t } = useLanguage();
  return (
    <section id="por-que" aria-labelledby="problem-title" className="section">
      <motion.div {...inView} variants={stagger} className="wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <SectionHeading id="problem-title" title={t.problem.title} subtitle={t.problem.subtitle} />
        </div>
        <motion.ul variants={stagger} className="flex flex-col gap-4 lg:col-span-6 lg:col-start-7">
          {t.problem.cards.map((text, i) => {
            const Icon = ICONS[i];
            return (
              <motion.li key={i} variants={reveal}>
                <Card className="flex gap-5 p-6 md:p-8">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-paper">
                    <Icon size={19} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <p className="pt-1.5 text-[17px] leading-relaxed text-paper md:text-[18px]">{text}</p>
                </Card>
              </motion.li>
            );
          })}
        </motion.ul>
      </motion.div>
    </section>
  );
}
