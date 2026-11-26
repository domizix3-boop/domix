import { forwardRef } from 'react';

// Card base: fundo panel, borda sutil, radius 18px. Ao passar o mouse a borda clareia e sobe 2px.
const Card = forwardRef(function Card({ as: Tag = 'div', className = '', children, ...props }, ref) {
  return (
    <Tag
      ref={ref}
      className={
        'group relative rounded-card border border-line bg-panel ' +
        'transition-[border-color,transform] duration-300 ease-out hover:-translate-y-0.5 hover:border-[var(--line-strong)] ' +
        className
      }
      {...props}
    >
      {children}
    </Tag>
  );
});

export default Card;
