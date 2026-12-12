import { useId } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext.jsx';

// Bandeiras em SVG (emoji de bandeira vira "BR"/"ES" em texto no Windows).
const FLAGS = {
  pt: (
    <>
      <rect width="20" height="20" fill="#009C3B" />
      <path d="M1.5 10 10 3.6 18.5 10 10 16.4Z" fill="#FFDF00" />
      <circle cx="10" cy="10" r="4.1" fill="#002776" />
      <path d="M6 9.3c2.7-.7 5.4-.4 8 .9" fill="none" stroke="#fff" strokeWidth=".8" />
    </>
  ),
  es: (
    <>
      <rect width="20" height="20" fill="#AA151B" />
      <rect y="5" width="20" height="10" fill="#F1BF00" />
    </>
  ),
  en: (
    <>
      <rect width="20" height="20" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={(i * 20) / 13} width="20" height={20 / 13} fill="#B22234" />
      ))}
      <rect width="10" height={(7 * 20) / 13} fill="#3C3B6E" />
      {[
        [2.5, 2.4], [5, 2.4], [7.5, 2.4],
        [3.75, 4.6], [6.25, 4.6],
        [2.5, 6.9], [5, 6.9], [7.5, 6.9],
        [3.75, 9.1], [6.25, 9.1],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r=".55" fill="#fff" />
      ))}
    </>
  ),
};

const LANGS = [
  { id: 'pt', name: 'Português (Brasil)' },
  { id: 'es', name: 'Español (España)' },
  { id: 'en', name: 'English (US)' },
];

function Flag({ id }) {
  const clip = useId();
  return (
    <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" className="block">
      <clipPath id={clip}>
        <circle cx="10" cy="10" r="10" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>{FLAGS[id]}</g>
      <circle cx="10" cy="10" r="9.6" fill="none" stroke="currentColor" strokeOpacity=".18" strokeWidth=".8" />
    </svg>
  );
}

export default function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();
  return (
    <div role="group" aria-label={t.a11y.language} className="flex items-center rounded-full border border-line p-1">
      {LANGS.map((l) => {
        const active = lang === l.id;
        return (
          <button
            key={l.id}
            type="button"
            lang={l.id}
            aria-pressed={active}
            aria-label={l.name}
            title={l.name}
            onClick={() => setLang(l.id)}
            className={`group relative grid h-9 w-10 place-items-center rounded-full transition-transform duration-200 active:scale-[0.94] ${
              active ? 'text-ink' : 'text-paper'
            }`}
          >
            {active && (
              <motion.span
                layoutId="lang-pill"
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-paper"
                transition={{ type: 'spring', duration: 0.4, bounce: 0.15 }}
              />
            )}
            <span
              className={`relative transition-[opacity,filter,transform] duration-200 ${
                active
                  ? 'opacity-100'
                  : 'opacity-80 saturate-[.75] group-hover:scale-110 group-hover:opacity-100 group-hover:saturate-100'
              }`}
            >
              <Flag id={l.id} />
            </span>
          </button>
        );
      })}
    </div>
  );
}
