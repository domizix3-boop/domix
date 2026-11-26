import { motion } from 'framer-motion';
import { reveal } from '../../lib/motion.js';
import RevealText from '../motion/RevealText.jsx';

// h2 de seção (reveal em máscara, por conta própria) + subtítulo opcional (herda o stagger do container).
export default function SectionHeading({ id, title, subtitle, className = '', align = 'left' }) {
  const centered = align === 'center';
  return (
    <div className={`${centered ? 'mx-auto text-center' : ''} max-w-[640px] ${className}`}>
      <RevealText key={title} as="h2" id={id} text={title} className="font-display text-h2 font-medium" />
      {subtitle && (
        <motion.p
          variants={reveal}
          className={`mt-4 text-[17px] text-stone md:text-[18px] ${centered ? 'mx-auto' : ''} max-w-[52ch]`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
