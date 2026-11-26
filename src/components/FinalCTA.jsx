import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext.jsx';
import { whatsappHref } from '../lib/links.js';
import { inView, reveal, stagger } from '../lib/motion.js';
import Magnetic from './motion/Magnetic.jsx';
import RevealText from './motion/RevealText.jsx';
import Button from './ui/Button.jsx';

export default function FinalCTA() {
  const { t } = useLanguage();
  return (
    <section
      aria-labelledby="final-title"
      className="relative mt-8 border-t border-line bg-panel pb-24 pt-28 md:pb-32 md:pt-40"
      style={{ borderTopLeftRadius: '50% clamp(48px, 9vw, 120px)', borderTopRightRadius: '50% clamp(48px, 9vw, 120px)' }}
    >
      <motion.div {...inView} variants={stagger} className="wrap flex flex-col items-center text-center">
        <motion.img
          variants={reveal}
          src="/logo-mark.png"
          alt=""
          width="424"
          height="326"
          loading="lazy"
          className="h-10 w-auto opacity-90"
        />
        <RevealText
          key={t.finalCta.title}
          as="h2"
          id="final-title"
          text={t.finalCta.title}
          className="mt-10 max-w-[18ch] font-display text-[clamp(32px,5vw,58px)] font-normal leading-[1.08] tracking-[-0.025em]"
        />
        <motion.div variants={reveal} className="mt-10">
          <Magnetic>
            <Button href={whatsappHref(t.whatsappMessage)} external aria-label={`${t.finalCta.cta} — WhatsApp ${t.a11y.newTab}`}>
              {t.finalCta.cta}
            </Button>
          </Magnetic>
        </motion.div>
      </motion.div>
    </section>
  );
}
