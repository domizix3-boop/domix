// Caixa tracejada reservando espaço para imagem ou vídeo futuro.
export default function PlaceholderMedia({ label, text = '[Imagem/Vídeo]', className = '', ratio = '16 / 10' }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={
        'flex w-full items-center justify-center rounded-[12px] text-[12px] font-semibold uppercase tracking-[0.14em] text-stone ' +
        className
      }
      style={{ aspectRatio: ratio, border: '1.5px dashed rgba(154, 148, 138, 0.55)', background: 'rgba(245, 243, 239, 0.025)' }}
    >
      <span aria-hidden="true">{text}</span>
    </div>
  );
}
