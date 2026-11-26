import { useLanguage } from '../context/LanguageContext.jsx';

// Faixa decorativa só em CSS (keyframes em transform). Pausa no hover; parada com movimento reduzido.
function Group({ text }) {
  return (
    <div className="marquee-group">
      {Array.from({ length: 4 }, (_, i) => (
        <span key={i} className="marquee-item">
          <span>{text}</span>
          <span className="marquee-dot" />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  const { t } = useLanguage();
  return (
    <div className="marquee border-y border-line" aria-hidden="true">
      <div className="marquee-track">
        <Group text={t.marquee} />
        <Group text={t.marquee} />
      </div>
    </div>
  );
}
