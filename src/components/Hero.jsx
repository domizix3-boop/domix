import { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowRight, MessageCircle, Smartphone, Zap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { whatsappHref } from '../lib/links.js';
import { EASE } from '../lib/motion.js';
import { useRichPointer } from '../lib/useMedia.js';
import Magnetic from './motion/Magnetic.jsx';
import RevealText, { Mask, RevealWords, words } from './motion/RevealText.jsx';
import Button from './ui/Button.jsx';

const BADGE_ICONS = [Smartphone, Zap, MessageCircle];

// Entrada no carregamento: rápida, sem esperar scroll.
const enter = (i) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: EASE, delay: 0.04 + i * 0.06 },
});

// Moldura do logo: no desktop inclina poucos graus seguindo o mouse (mola);
// no toque flutua alguns px em loop (CSS); com movimento reduzido fica parada.
const TILT = { stiffness: 150, damping: 18, mass: 0.6 };
const MAX_TILT = 6;

function TiltFrame({ children }) {
  const rich = useRichPointer();
  const reduce = useReducedMotion();
  const area = useRef(null);
  const rotateX = useSpring(0, TILT);
  const rotateY = useSpring(0, TILT);

  useEffect(() => {
    const el = area.current;
    if (!rich || !el) return undefined;
    let frame = 0;
    let px = 0;
    let py = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const nx = (px - r.left) / r.width - 0.5;
      const ny = (py - r.top) / r.height - 0.5;
      rotateY.set(nx * 2 * MAX_TILT);
      rotateX.set(-ny * 2 * MAX_TILT);
    };
    const onMove = (e) => {
      px = e.clientX;
      py = e.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      rotateX.set(0);
      rotateY.set(0);
    };
    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave, { passive: true });
    return () => {
      onLeave();
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [rich, rotateX, rotateY]);

  return (
    <div ref={area} className={!rich && !reduce ? 'hero-float' : undefined}>
      <motion.div style={rich ? { rotateX, rotateY, transformPerspective: 900 } : undefined}>{children}</motion.div>
    </div>
  );
}

// Palavras do início, depois o destaque em itálico colado na pontuação final (sem quebrar antes do ponto).
function HeroTitle({ h, reduce }) {
  const startCount = words(h.titleStart).length;
  const hlCount = words(h.titleHighlight).length;
  const [glued, ...rest] = h.titleEnd.split(' ');
  return (
    <RevealText as="h1" onLoad id="hero-title" className="mt-6 font-display text-h1 font-normal">
      <RevealWords text={h.titleStart} />{' '}
      <span className="whitespace-nowrap">
        <em className="relative inline-block font-display font-medium italic">
          <RevealWords text={h.titleHighlight} start={startCount} />
          <motion.span
            aria-hidden="true"
            className="absolute -bottom-1 left-0 right-0 h-[2px] origin-left bg-paper"
            initial={{ scaleX: reduce ? 1 : 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.75 }}
          />
        </em>
        {glued && <Mask i={startCount + hlCount}>{glued}</Mask>}
      </span>
      {rest.length > 0 && (
        <>
          {' '}
          <RevealWords text={rest.join(' ')} start={startCount + hlCount + 1} />
        </>
      )}
    </RevealText>
  );
}

export default function Hero() {
  const { t } = useLanguage();
  const reduce = useReducedMotion();
  const h = t.hero;

  return (
    <section
      id="topo"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center pb-16 pt-[calc(var(--nav-h)+48px)] lg:pb-20"
    >
      <div className="wrap grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <motion.p {...enter(0)} className="flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.18em] text-stone">
            <span aria-hidden="true" className="h-px w-8 bg-stone" />
            {h.eyebrow}
          </motion.p>

          <HeroTitle key={h.titleStart + h.titleHighlight} h={h} reduce={reduce} />

          <motion.p {...enter(2)} className="mt-6 max-w-[46ch] text-[18px] leading-relaxed text-stone md:text-[19px]">
            {h.subtitle}
          </motion.p>

          <motion.div {...enter(3)} className="mt-10 flex flex-col gap-3 min-[460px]:flex-row min-[460px]:flex-wrap">
            <Magnetic>
              <Button href={whatsappHref(t.whatsappMessage)} external aria-label={`${h.ctaPrimary} — WhatsApp ${t.a11y.newTab}`}>
                {h.ctaPrimary}
              </Button>
            </Magnetic>
            <Button variant="ghost" href="#portfolio" iconAfter={<ArrowRight size={16} strokeWidth={2} aria-hidden="true" />}>
              {h.ctaSecondary}
            </Button>
          </motion.div>

          <motion.ul {...enter(4)} className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-[14px] text-stone">
            {h.badges.map((badge, i) => {
              const Icon = BADGE_ICONS[i];
              return (
                <li key={badge} className="flex items-center gap-2">
                  <Icon size={16} strokeWidth={1.6} aria-hidden="true" className="text-paper" />
                  {badge}
                </li>
              );
            })}
          </motion.ul>
        </div>

        {/* Logo Domix em moldura fina — o momento de entrada da página */}
        <div className="lg:col-span-5">
          <TiltFrame>
          <motion.div
            className="relative mx-auto aspect-[6/5] w-full max-w-[320px] sm:max-w-[400px] lg:max-w-[460px] lg:ml-auto lg:mr-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 border border-line"
              initial={{ clipPath: reduce ? 'inset(0 0 0 0)' : 'inset(0 100% 100% 0)' }}
              animate={{ clipPath: 'inset(0 0 0 0)' }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.1 }}
            />
            <span aria-hidden="true" className="crosshair -left-[7px] -top-[7px]" />
            <span aria-hidden="true" className="crosshair -right-[7px] -top-[7px]" />
            <span aria-hidden="true" className="crosshair -bottom-[7px] -left-[7px]" />
            <span aria-hidden="true" className="crosshair -bottom-[7px] -right-[7px]" />

            <div className="absolute inset-0 flex items-center justify-center">
              <motion.img
                src="/logo-domix.png"
                alt="Domix — Landing Pages"
                width="686"
                height="587"
                fetchpriority="high"
                className="w-[58%] select-none"
                draggable="false"
                initial={reduce ? false : { clipPath: 'inset(0 100% 0 0)', filter: 'blur(6px)' }}
                animate={{ clipPath: 'inset(0 0% 0 0)', filter: 'blur(0px)' }}
                transition={{ duration: 1.2, ease: EASE, delay: 0.25 }}
              />
            </div>
          </motion.div>
          </TiltFrame>
        </div>
      </div>
    </section>
  );
}
