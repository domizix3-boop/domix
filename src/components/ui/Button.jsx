const base =
  'group/btn inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-full px-7 py-3.5 text-[15px] font-semibold leading-none ' +
  'transition-[background-color,border-color,color,transform] duration-200 ease-out active:scale-[0.97] select-none';

const variants = {
  primary: 'bg-paper text-ink hover:bg-stone',
  ghost: 'border border-line text-paper hover:border-paper',
};

export default function Button({
  variant = 'primary',
  href,
  external = false,
  icon,
  iconAfter,
  className = '',
  children,
  ...props
}) {
  const classes = `${base} ${variants[variant]} ${className}`;
  const content = (
    <>
      {icon}
      <span>{children}</span>
      {iconAfter && (
        <span className="transition-transform duration-200 ease-out group-hover/btn:translate-x-0.5">
          {iconAfter}
        </span>
      )}
    </>
  );

  if (href) {
    const ext = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
      <a href={href} className={classes} {...ext} {...props}>
        {content}
      </a>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
