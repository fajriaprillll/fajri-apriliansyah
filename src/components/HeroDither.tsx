import { useEffect, useRef } from 'react';

const width = 224;
const height = 128;
const frameInterval = 1000 / 30;
const responseDuration = 900;

const bayerMatrix = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

type Ripple = {
  x: number;
  y: number;
  strength: number;
};

function smoothstep(start: number, end: number, value: number) {
  const progress = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return progress * progress * (3 - 2 * progress);
}

const columns = Array.from({ length: width }, (_, x) => {
  const u = x / (width - 1);
  return {
    u,
    center: 0.82 - 0.47 * u + 0.16 * Math.sin(Math.PI * (2 * u - 0.6)),
    spread: 0.07 + 0.10 * u,
    edgeFade: smoothstep(0.1, 0.67, u) * (1 - smoothstep(0.91, 1, u)),
  };
});

const rows = Array.from({ length: height }, (_, y) => {
  const v = y / (height - 1);
  return { v, edgeFade: smoothstep(0.07, 0.19, v) * (1 - smoothstep(0.84, 1, v)) };
});

function paintDither(context: CanvasRenderingContext2D, image: ImageData, ripple?: Ripple) {
  for (let x = 0; x < width; x++) {
    const { u, center, spread, edgeFade } = columns[x];
    const distanceX = ripple ? (u - ripple.x) / 0.23 : 0;
    const localBend = ripple ? Math.exp(-(distanceX ** 2)) * ripple.strength : 0;
    const bend = ripple ? (ripple.y - center) * 0.42 * localBend : 0;

    for (let y = 0; y < height; y++) {
      const row = rows[y];
      const distance = (row.v - center - bend) / spread;
      const crest = 0.78 * Math.exp(-(((distance + 0.38) / 0.53) ** 2));
      const body = 0.26 * Math.exp(-((distance / 1.4) ** 2));
      const fold = 0.49 * Math.exp(-(((distance - 1.28) / 0.62) ** 2));
      const echo = 0.21 * Math.exp(-(((distance + 1.75) / 0.58) ** 2));
      const glow = ripple ? 0.36 * localBend * Math.exp(-(((row.v - ripple.y) / 0.17) ** 2)) : 0;
      const density = Math.min(1, ((crest + body + fold + echo) * edgeFade + glow) * row.edgeFade);
      const threshold = (bayerMatrix[y % 4][x % 4] + 0.5) / 16;
      const offset = (y * width + x) * 4;
      image.data[offset + 3] = density > threshold ? Math.round(42 + 144 * density) : 0;
    }
  }

  context.putImageData(image, 0, 0);
}

export default function HeroDither() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas?.closest('.portfolio-hero');
    const context = canvas?.getContext('2d');
    if (!canvas || !hero || !context) return;

    const image = context.createImageData(width, height);
    for (let offset = 0; offset < image.data.length; offset += 4) {
      image.data[offset] = 142;
      image.data[offset + 1] = 245;
      image.data[offset + 2] = 202;
    }
    paintDither(context, image);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = true;
    let frame = 0;
    let lastDraw = -Infinity;
    let lastInput = -Infinity;
    let point = { x: 0.7, y: 0.5 };
    let disturbed = false;

    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      lastDraw = -Infinity;
      lastInput = -Infinity;
      if (disturbed) paintDither(context, image);
      disturbed = false;
    };

    const animate = (now: number) => {
      frame = 0;
      const remaining = 1 - Math.max(0, now - lastInput) / responseDuration;
      if (remaining <= 0) {
        reset();
        return;
      }

      if (now - lastDraw >= frameInterval) {
        paintDither(context, image, { ...point, strength: remaining ** 2 });
        lastDraw = now;
        disturbed = true;
      }
      frame = requestAnimationFrame(animate);
    };

    const respond = (clientX: number, clientY: number) => {
      if (!visible || document.hidden || reducedMotion.matches) return;
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      point = { x: (clientX - bounds.left) / bounds.width, y: (clientY - bounds.top) / bounds.height };
      lastInput = performance.now();
      if (!frame) frame = requestAnimationFrame(animate);
    };

    const onPointerMove = (event: Event) => {
      const { clientX, clientY, pointerType } = event as PointerEvent;
      if (pointerType !== 'touch') respond(clientX, clientY);
    };

    const onTouch = (event: Event) => {
      const touch = (event as TouchEvent).touches[0];
      if (touch) respond(touch.clientX, touch.clientY);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) reset();
    });
    observer.observe(canvas);
    hero.addEventListener('pointermove', onPointerMove, { passive: true });
    // Touch events keep updating through native vertical scroll after pointercancel.
    hero.addEventListener('touchstart', onTouch, { passive: true });
    hero.addEventListener('touchmove', onTouch, { passive: true });
    document.addEventListener('visibilitychange', reset);
    reducedMotion.addEventListener('change', reset);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      hero.removeEventListener('pointermove', onPointerMove);
      hero.removeEventListener('touchstart', onTouch);
      hero.removeEventListener('touchmove', onTouch);
      document.removeEventListener('visibilitychange', reset);
      reducedMotion.removeEventListener('change', reset);
    };
  }, []);

  return (
    <div aria-hidden="true" className="hero-dither">
      <canvas ref={canvasRef} width={width} height={height} />
    </div>
  );
}
