import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { whatsappHref } from '../lib/links.js';
import LanguageToggle from './LanguageToggle.jsx';

export default function Navbar() {
  const { t } = useLanguage();
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-[rgba(14,14,16,0.72)] backdrop-blur-md">
      <div className="wrap flex h-[var(--nav-h)] items-center justify-between gap-4">
        <a href="#topo" aria-label={t.a11y.home} className="flex shrink-0 items-center gap-3 rounded-md">
          <img src="/logo-mark.png" alt="" width="424" height="326" className="h-7 w-auto" />
          <span className="hidden text-[13px] font-semibold tracking-[0.32em] text-paper lg:inline">DOMIX</span>
        </a>

        <nav aria-label={t.a11y.mainNav} data-lang-fade className="hidden min-[680px]:block">
          <ul className="flex items-center lg:gap-1">
            {t.nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative inline-flex h-11 items-center whitespace-nowrap px-2 text-[14px] lg:px-3 font-medium text-stone transition-colors duration-200 hover:text-paper after:absolute after:inset-x-2 lg:after:inset-x-3 after:bottom-2.5 after:h-px after:origin-left after:scale-x-0 after:bg-paper after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageToggle />
          <a
            href={whatsappHref(t.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            data-lang-fade
            aria-label={`${t.nav.cta} — WhatsApp ${t.a11y.newTab}`}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-paper px-4 text-[14px] font-semibold text-ink transition-[background-color,transform] duration-200 ease-out hover:bg-stone active:scale-[0.97] sm:px-5"
          >
            <MessageCircle size={17} strokeWidth={2} aria-hidden="true" />
            <span className="max-[379px]:sr-only">{t.nav.cta}</span>
          </a>
        </div>
      </div>
    </header>
  );
}
