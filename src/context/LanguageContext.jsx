import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { copy } from '../data/copy.js';

const LanguageContext = createContext(null);
const STORAGE_KEY = 'domix-lang';

function readStoredLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved && Object.hasOwn(copy, saved) ? saved : 'pt';
  } catch {
    return 'pt';
  }
}

// Cross-fade da troca de idioma (~200ms no total): some em 80ms, troca o texto, volta em 120ms.
// Só opacidade, via Web Animations API, nos blocos marcados com data-lang-fade.
const fadeTargets = () => Array.from(document.querySelectorAll('[data-lang-fade]'));

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readStoredLang);
  const fadeOut = useRef([]);

  const setLang = useCallback((next) => {
    const els = fadeTargets();
    if (!els.length || typeof els[0].animate !== 'function') {
      setLangState(next);
      return;
    }
    const anims = els.map((el) =>
      el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 80, easing: 'ease-out', fill: 'forwards' })
    );
    fadeOut.current.push(...anims);
    Promise.all(anims.map((a) => a.finished))
      .catch(() => {})
      .then(() => setLangState(next));
  }, []);

  useEffect(() => {
    const outs = fadeOut.current;
    if (!outs.length) return;
    fadeOut.current = [];
    fadeTargets().forEach((el) =>
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 120, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' })
    );
    outs.forEach((a) => a.cancel());
  }, [lang]);

  useEffect(() => {
    const { meta } = copy[lang];
    document.documentElement.lang = meta.htmlLang;
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* armazenamento indisponível: segue só em memória */
    }
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t: copy[lang] }), [lang, setLang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage precisa estar dentro de <LanguageProvider>');
  return ctx;
}
