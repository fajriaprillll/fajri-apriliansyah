import type { ComponentPropsWithoutRef, PointerEvent } from 'react';

type SpotlightProps = ComponentPropsWithoutRef<'div'> & { as?: 'article' | 'div' };

function moveSpotlight(event: PointerEvent<HTMLElement>) {
  if (event.pointerType === 'touch') return;
  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  card.style.setProperty('--spotlight-x', `${event.clientX - bounds.left}px`);
  card.style.setProperty('--spotlight-y', `${event.clientY - bounds.top}px`);
}

export default function SpotlightCard({ as: Element = 'div', className, ...props }: SpotlightProps) {
  return <Element {...props} onPointerMove={moveSpotlight} className={`spotlight-card ${className ?? ''}`} />;
}
