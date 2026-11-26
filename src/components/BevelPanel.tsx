import { useEffect, useRef, type HTMLAttributes, type PointerEvent } from 'react';

type BevelPanelProps = HTMLAttributes<HTMLElement> & {
  as?: 'div' | 'article' | 'li';
};

export default function BevelPanel({ as: Element = 'div', className = '', ...props }: BevelPanelProps) {
  const panel = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = panel.current;
    if (!node || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight) return;
    node.dataset.reveal = 'pending';
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      node.dataset.reveal = 'visible';
      observer.disconnect();
    }, { threshold: 0.08 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function moveLight(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === 'touch') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--edge-x', `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty('--edge-y', `${event.clientY - bounds.top}px`);
  }

  return <Element {...props} ref={(node: HTMLElement | null) => { panel.current = node; }} onPointerMove={moveLight} className={`bevel-panel ${className}`} />;
}
