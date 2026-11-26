import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext.jsx';

const LANGS = [
  { id: 'pt', label: 'PT', name: 'Português' },
  { id: 'es', label: 'ES', name: 'Español' },
];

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
            onClick={() => setLang(l.id)}
            className={`relative h-9 min-w-[40px] rounded-full px-3 text-[13px] font-semibold tracking-[0.06em] transition-colors duration-200 active:scale-[0.96] ${
              active ? 'text-ink' : 'text-stone hover:text-paper'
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
            <span className="relative">{l.label}</span>
          </button>
        );
      })}
    </div>
  );
}
