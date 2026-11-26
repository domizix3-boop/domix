import { Instagram, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext.jsx';
import { instagramHref, whatsappHref } from '../lib/links.js';

export default function Footer() {
  const { t } = useLanguage();
  const linkClass =
    'inline-flex h-11 items-center gap-2 text-[14px] font-medium text-stone transition-colors duration-200 hover:text-paper';
  return (
    <footer className="bg-panel">
      <div data-lang-fade className="wrap flex flex-col gap-6 border-t border-line py-8 md:flex-row md:items-center md:justify-between">
        <p className="text-[14px] font-semibold tracking-[0.32em] text-paper">DOMIX</p>
        <ul className="flex items-center gap-6">
          <li>
            <a href={instagramHref} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <Instagram size={17} strokeWidth={1.7} aria-hidden="true" />
              Instagram
            </a>
          </li>
          <li>
            <a href={whatsappHref(t.whatsappMessage)} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <MessageCircle size={17} strokeWidth={1.7} aria-hidden="true" />
              WhatsApp
            </a>
          </li>
        </ul>
        <p className="text-[13px] text-stone">{t.footer.rights}</p>
      </div>
    </footer>
  );
}
