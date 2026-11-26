import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { inView, reveal, stagger } from '../lib/motion.js';
import Card from './ui/Card.jsx';
import PlaceholderMedia from './ui/PlaceholderMedia.jsx';
import SectionHeading from './ui/SectionHeading.jsx';

export default function Portfolio() {
  const { t } = useLanguage();
  const p = t.portfolio;
  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="section">
      <motion.div {...inView} variants={stagger} className="wrap">
        <SectionHeading id="portfolio-title" title={p.title} subtitle={p.subtitle} />
        <motion.ul
          variants={stagger}
          className="mt-12 grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(220px,1fr))] md:mt-16"
        >
          {p.items.map((item, i) => {
            const isReal = item.url && item.url !== '#';
            const number = String(i + 1).padStart(2, '0');
            return (
              <motion.li key={i} variants={reveal}>
                <Card as="article" className="h-full p-3 hover:translate-y-0">
                  {item.image ? (
                    <div className="overflow-hidden rounded-[12px] border border-line bg-ink" style={{ aspectRatio: '16 / 10' }}>
                      <img
                        src={item.image}
                        alt={`${p.shotAlt} ${item.name}`}
                        width="1200"
                        height="750"
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.05]"
                      />
                    </div>
                  ) : (
                    <PlaceholderMedia label={t.a11y.placeholder} text={t.a11y.placeholderText} />
                  )}
                  <div className="flex items-end justify-between gap-4 px-3 pb-3 pt-5 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-1">
                    <div>
                      <p className="tnum text-[13px] font-medium text-stone">
                        {p.projectLabel} {number}
                      </p>
                      <h3 className="mt-1 text-[18px] font-semibold leading-snug">{item.name}</h3>
                    </div>
                    <a
                      href={isReal ? item.url : '#portfolio'}
                      {...(isReal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      aria-label={`${p.link}: ${p.projectLabel} ${number}${isReal ? ` ${t.a11y.newTab}` : ''}`}
                      className="group/link inline-flex h-11 shrink-0 items-center gap-1.5 text-[14px] font-semibold text-paper"
                    >
                      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 ease-out group-hover/link:bg-[length:100%_1px]">
                        {p.link}
                      </span>
                      <ArrowUpRight
                        size={16}
                        strokeWidth={2}
                        aria-hidden="true"
                        className="transition-transform duration-200 ease-out group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                      />
                    </a>
                  </div>
                </Card>
              </motion.li>
            );
          })}
        </motion.ul>
      </motion.div>
    </section>
  );
}
