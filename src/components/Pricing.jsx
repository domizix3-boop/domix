import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { whatsappHref } from '../lib/links.js';
import { inView, reveal, stagger } from '../lib/motion.js';
import Magnetic from './motion/Magnetic.jsx';
import RevealText from './motion/RevealText.jsx';
import Button from './ui/Button.jsx';

export default function Pricing() {
  const { t } = useLanguage();
  const p = t.pricing;
  return (
    <section id="precos" aria-labelledby="pricing-title" className="section">
      <motion.div {...inView} variants={stagger} className="wrap">
        <motion.div
          variants={reveal}
          className="relative grid overflow-hidden rounded-card border border-line bg-panel md:grid-cols-2"
        >
          <div className="flex flex-col justify-between gap-10 p-8 md:p-12">
            <RevealText key={p.eyebrow} as="h2" id="pricing-title" text={p.eyebrow} className="font-display text-h2 font-medium" />
            <div>
              <p className="font-display text-[clamp(28px,3.4vw,44px)] font-normal leading-[1.1] tracking-[-0.02em]">
                {p.price}
              </p>
              <p className="mt-4 text-[15px] text-stone">{p.note}</p>
            </div>
          </div>

          <div className="border-t border-line p-8 md:border-l md:border-t-0 md:p-12">
            <ul className="flex flex-col">
              {p.items.map((item) => (
                <li key={item} className="flex items-start gap-4 border-b border-line py-4 first:pt-0">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-paper text-ink">
                    <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <span className="text-[17px] leading-snug">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <Magnetic className="w-full" max={8}>
                <Button
                  href={whatsappHref(t.whatsappMessage)}
                  external
                  aria-label={`${p.cta} — WhatsApp ${t.a11y.newTab}`}
                  className="w-full"
                >
                  {p.cta}
                </Button>
              </Magnetic>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
